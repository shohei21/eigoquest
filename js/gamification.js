// EigoQuest - gamification.js
// XP / レベル / ストリーク / バッジ判定。状態は localStorage(eigoquest_state_v1)に保存。
// window.Game = { ... }

(function () {
  'use strict';

  var STORAGE_KEY = 'eigoquest_state_v1';
  var TOTAL_DAYS = 30;

  var LEVEL_TITLES = [
    { level: 1, title: '見習い旅人' },
    { level: 3, title: '駆け出しトラベラー' },
    { level: 5, title: '街の人気者' },
    { level: 7, title: '会話チャレンジャー' },
    { level: 10, title: '会話マスター' },
    { level: 13, title: 'グローバルスピーカー' },
    { level: 16, title: '英語の達人' },
    { level: 20, title: 'イングリッシュレジェンド' }
  ];

  function todayStr() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function dateFromStr(str) {
    var parts = str.split('-').map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function daysBetween(fromStr, toStr) {
    var a = dateFromStr(fromStr);
    var b = dateFromStr(toStr);
    var msPerDay = 24 * 60 * 60 * 1000;
    return Math.round((b - a) / msPerDay);
  }

  function getDefaultState() {
    return {
      xp: 0,
      level: 1,
      streak: 0,
      lastStudyDate: null,
      currentDay: 1,
      completedDays: [],
      dayProgress: null,
      badges: [],
      stats: {
        totalCorrect: 0,
        totalQuestions: 0,
        perfectListening: 0,
        perfectSpeaking: 0
      },
      settings: {
        rate: 0.85,
        recognitionEnabled: true
      }
    };
  }

  var state = null;

  function load() {
    var raw = null;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      raw = null;
    }
    var loaded = getDefaultState();
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        loaded = Object.assign(getDefaultState(), parsed);
        loaded.stats = Object.assign(getDefaultState().stats, parsed.stats || {});
        loaded.settings = Object.assign(getDefaultState().settings, parsed.settings || {});
      } catch (e) {
        loaded = getDefaultState();
      }
    }
    state = loaded;
    return state;
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) { /* noop: storage full or unavailable */ }
  }

  // ---- レベル計算 ----
  // 各レベルLをクリアして次に進むのに必要なXP = round(100 * L^1.3)
  function xpToNextLevel(level) {
    return Math.round(100 * Math.pow(level, 1.3));
  }

  function computeLevelFromXp(xp) {
    var level = 1;
    var remaining = xp;
    while (remaining >= xpToNextLevel(level)) {
      remaining -= xpToNextLevel(level);
      level += 1;
      if (level > 999) break; // safety
    }
    return { level: level, xpIntoLevel: remaining, xpForNext: xpToNextLevel(level) };
  }

  function getLevelTitle(level) {
    var title = LEVEL_TITLES[0].title;
    for (var i = 0; i < LEVEL_TITLES.length; i++) {
      if (level >= LEVEL_TITLES[i].level) title = LEVEL_TITLES[i].title;
    }
    return title;
  }

  // ---- XP付与 ----
  function xpForCombo(combo) {
    var bonus = Math.min((combo - 1) * 2, 10);
    return 10 + bonus;
  }

  function addXp(amount) {
    if (!amount) return;
    state.xp += amount;
    var info = computeLevelFromXp(state.xp);
    state.level = info.level;
    save();
  }

  // ---- ストリーク ----
  // アプリ起動時に呼ぶ: 日付が変わっていた場合の処理。
  // 昨日学習していれば継続(streak値はそのまま)、それ以外(2日以上空いた)は0にリセット
  // (0の状態から今日学習を完了すると1になる)。今日すでに学習済みなら何もしない。
  function refreshStreakForToday() {
    var today = todayStr();
    if (!state.lastStudyDate) return; // まだ一度も学習していない
    if (state.lastStudyDate === today) return; // 今日はもう学習済み、維持

    var diff = daysBetween(state.lastStudyDate, today);
    if (diff === 1) {
      // 昨日学習した -> 継続中。streakはそのまま(今日の学習完了時に+1される)
      return;
    }
    if (diff > 1) {
      // 2日以上あいた -> リセット
      state.streak = 0;
    }
    // diff <= 0 (未来日付など異常値)は何もしない
  }

  // 1日分のレッスンを完了した際に呼ぶ。ストリークとlastStudyDateを更新。
  function markStudiedToday() {
    var today = todayStr();
    if (state.lastStudyDate === today) return; // 同日内の重複を防ぐ
    state.streak += 1;
    state.lastStudyDate = today;
    save();
  }

  // ---- ゲーム結果の記録 ----
  function recordGameResult(gameKey, result) {
    result = result || {};
    var correct = result.correct || 0;
    var total = result.total || 0;

    state.stats.totalCorrect += correct;
    state.stats.totalQuestions += total;

    if (gameKey === 'listening' && total > 0 && correct === total) {
      state.stats.perfectListening += 1;
    }
    if (gameKey === 'speaking' && total > 0 && correct === total) {
      state.stats.perfectSpeaking += 1;
    }

    if (result.xpEarned) addXp(result.xpEarned);
    save();
  }

  // 1日分のレッスンを完全にクリアしたときに呼ぶ。
  // 完了ボーナスXP付与・currentDay更新・streak更新・バッジ判定を行う。
  // 戻り値: { newBadges, bonusXp }
  function completeDay(day) {
    var bonusXp = 50;
    if (state.completedDays.indexOf(day) === -1) {
      state.completedDays.push(day);
      state.completedDays.sort(function (a, b) { return a - b; });
      addXp(bonusXp);
    } else {
      bonusXp = 0;
    }

    if (day === state.currentDay && state.currentDay < TOTAL_DAYS) {
      state.currentDay = state.currentDay + 1;
    } else if (day === state.currentDay && state.currentDay === TOTAL_DAYS) {
      // 最終日クリア。currentDayはTOTAL_DAYSのまま据え置く。
    }

    markStudiedToday();
    state.dayProgress = null;
    save();

    var newBadges = checkBadges();
    save();
    return { newBadges: newBadges, bonusXp: bonusXp };
  }

  // ---- 中断復帰 ----
  function setDayProgress(day, gamesCleared) {
    state.dayProgress = { day: day, gamesCleared: gamesCleared.slice() };
    save();
  }

  function clearDayProgress() {
    state.dayProgress = null;
    save();
  }

  // ---- バッジ判定 ----
  function hasAllDaysInRange(from, to) {
    for (var d = from; d <= to; d++) {
      if (state.completedDays.indexOf(d) === -1) return false;
    }
    return true;
  }

  var BADGE_CONDITIONS = {
    first_lesson: function () { return state.completedDays.length >= 1; },
    streak_3: function () { return state.streak >= 3; },
    streak_7: function () { return state.streak >= 7; },
    streak_14: function () { return state.streak >= 14; },
    streak_30: function () { return state.streak >= 30; },
    perfect_listening: function () { return state.stats.perfectListening >= 1; },
    perfect_speaking: function () { return state.stats.perfectSpeaking >= 1; },
    week1_clear: function () { return hasAllDaysInRange(1, 7); },
    week2_clear: function () { return hasAllDaysInRange(8, 14); },
    week3_clear: function () { return hasAllDaysInRange(15, 21); },
    week4_clear: function () { return hasAllDaysInRange(22, 30); },
    level_5: function () { return state.level >= 5; },
    level_10: function () { return state.level >= 10; },
    all_clear: function () { return state.completedDays.length >= TOTAL_DAYS; }
  };

  function checkBadges() {
    var newlyAwarded = [];
    var allBadges = window.BADGES || [];
    allBadges.forEach(function (badge) {
      if (state.badges.indexOf(badge.id) !== -1) return; // 既に獲得済み
      var conditionFn = BADGE_CONDITIONS[badge.id];
      if (typeof conditionFn === 'function' && conditionFn()) {
        state.badges.push(badge.id);
        newlyAwarded.push(badge);
      }
    });
    if (newlyAwarded.length) save();
    return newlyAwarded;
  }

  // ---- 設定 ----
  function updateSettings(patch) {
    state.settings = Object.assign({}, state.settings, patch);
    save();
  }

  // ---- リセット ----
  function resetData() {
    state = getDefaultState();
    save();
  }

  window.Game = {
    STORAGE_KEY: STORAGE_KEY,
    TOTAL_DAYS: TOTAL_DAYS,

    init: function () {
      load();
      refreshStreakForToday();
      save();
      return state;
    },
    getState: function () { return state; },
    save: save,

    xpForCombo: xpForCombo,
    addXp: addXp,
    computeLevelFromXp: computeLevelFromXp,
    xpToNextLevel: xpToNextLevel,
    getLevelTitle: getLevelTitle,

    recordGameResult: recordGameResult,
    completeDay: completeDay,

    setDayProgress: setDayProgress,
    clearDayProgress: clearDayProgress,

    checkBadges: checkBadges,
    updateSettings: updateSettings,
    resetData: resetData,

    todayStr: todayStr,
    daysBetween: daysBetween
  };
})();

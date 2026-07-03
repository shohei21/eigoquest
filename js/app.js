// EigoQuest - app.js
// 画面ルーティング・レッスンフロー制御・中断復帰・ストリーク表示のとりまとめ。

(function () {
  'use strict';

  var GAME_SEQUENCE = ['vocab', 'listening', 'speaking', 'dialogue'];
  var GAME_META = {
    vocab: { icon: '🔤', name: '単語クイックマッチ' },
    listening: { icon: '🎧', name: 'リスニングチャレンジ' },
    speaking: { icon: '⚡', name: '瞬間英作文バトル' },
    dialogue: { icon: '💬', name: '会話ロールプレイ' }
  };

  function gameModule(key) {
    if (key === 'vocab') return window.VocabGame;
    if (key === 'listening') return window.ListeningGame;
    if (key === 'speaking') return window.SpeakingGame;
    if (key === 'dialogue') return window.DialogueGame;
    return null;
  }

  var currentLessonDay = null;
  var currentGameIndex = 0;
  var sessionResults = []; // このレッスンセッション中に得た各ゲームの結果

  function $(sel) { return document.querySelector(sel); }
  function $all(sel) { return document.querySelectorAll(sel); }

  function findDayData(day) {
    var list = window.CURRICULUM || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].day === day) return list[i];
    }
    return null;
  }

  // ==========================================================================
  // 画面切り替え
  // ==========================================================================

  function showScreen(name) {
    $all('.screen').forEach(function (s) { s.classList.remove('active'); });
    var target = document.getElementById('screen-' + name);
    if (target) target.classList.add('active');

    $all('#bottom-nav button').forEach(function (b) {
      b.classList.toggle('active', b.dataset.screen === name);
    });
    var showNav = (name === 'home' || name === 'badges' || name === 'settings');
    document.getElementById('bottom-nav').style.display = showNav ? 'flex' : 'none';

    window.scrollTo(0, 0);
  }

  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  function setCombo(n) {
    var el = document.getElementById('combo-display');
    if (!el) return;
    el.textContent = n > 1 ? '🔥×' + n : (n === 1 ? '🔥' : '');
    el.classList.remove('pulse');
    void el.offsetWidth; // reflow でアニメーション再トリガー
    if (n > 0) el.classList.add('pulse');
  }

  // ==========================================================================
  // ホーム画面
  // ==========================================================================

  function renderHome() {
    var state = window.Game.getState();
    var levelInfo = window.Game.computeLevelFromXp(state.xp);
    var title = window.Game.getLevelTitle(state.level);
    var pct = levelInfo.xpForNext > 0 ? Math.min(100, Math.round((levelInfo.xpIntoLevel / levelInfo.xpForNext) * 100)) : 0;

    $('#home-streak-num').textContent = state.streak;
    $('#home-level-num').textContent = 'Lv.' + state.level;
    $('#home-level-title').textContent = title;
    $('#home-xp-fill').style.width = pct + '%';
    $('#home-xp-caption').textContent = levelInfo.xpIntoLevel + ' / ' + levelInfo.xpForNext + ' XP';

    var ctaBtn = $('#cta-lesson-btn');
    var ctaDayEl = $('#cta-day-label');
    var ctaMainEl = $('#cta-main-label');
    var resumingDay = state.dayProgress && state.dayProgress.day;

    ctaBtn.disabled = false;
    if (resumingDay) {
      var clearedCount = state.dayProgress.gamesCleared.length;
      ctaDayEl.textContent = 'Day ' + resumingDay + ' 学習中 (' + clearedCount + '/4 ゲーム完了)';
      ctaMainEl.textContent = '続きから再開する ▶';
    } else if (state.currentDay > window.Game.TOTAL_DAYS) {
      ctaDayEl.textContent = '全30日 完走！';
      ctaMainEl.textContent = 'お疲れさまでした 🎉';
      ctaBtn.disabled = true;
    } else {
      var dayData = findDayData(state.currentDay);
      ctaDayEl.textContent = 'Day ' + state.currentDay + (dayData && dayData.review ? '（復習）' : '');
      ctaMainEl.textContent = '今日のレッスンを始める ▶';
    }

    renderCalendar(state);

    $('#stat-total-correct').textContent = state.stats.totalCorrect;
    var acc = state.stats.totalQuestions > 0 ? Math.round((state.stats.totalCorrect / state.stats.totalQuestions) * 100) : 0;
    $('#stat-accuracy').textContent = acc + '%';
    $('#stat-badges').textContent = state.badges.length + '/' + (window.BADGES || []).length;
  }

  function renderCalendar(state) {
    var grid = $('#calendar-grid');
    grid.innerHTML = '';
    for (var d = 1; d <= window.Game.TOTAL_DAYS; d++) {
      var cell = document.createElement('div');
      cell.className = 'calendar-cell';
      var dayData = findDayData(d);
      var isDone = state.completedDays.indexOf(d) !== -1;
      var isToday = d === state.currentDay && !isDone;
      var isLocked = d > state.currentDay;

      if (isDone) cell.classList.add('done');
      if (isToday) cell.classList.add('today');
      if (isLocked) cell.classList.add('locked');
      if (dayData && dayData.review) cell.classList.add('review');

      var emoji = isDone ? '⭐' : (isLocked ? '🔒' : '📖');
      cell.innerHTML = '<div class="cell-emoji">' + emoji + '</div><div>' + d + '</div>';
      grid.appendChild(cell);
    }
  }

  // ==========================================================================
  // レッスンフロー
  // ==========================================================================

  function startOrResumeLesson() {
    var state = window.Game.getState();
    var day = (state.dayProgress && state.dayProgress.day) || state.currentDay;
    if (day > window.Game.TOTAL_DAYS) return;
    if (!findDayData(day)) {
      toast('本日分のカリキュラムデータが見つかりませんでした');
      return;
    }
    beginLesson(day);
  }

  function beginLesson(day) {
    currentLessonDay = day;
    sessionResults = [];
    var state = window.Game.getState();
    var gamesCleared;
    if (state.dayProgress && state.dayProgress.day === day) {
      gamesCleared = state.dayProgress.gamesCleared.slice();
    } else {
      gamesCleared = [];
      window.Game.setDayProgress(day, gamesCleared);
    }

    var nextIndex = GAME_SEQUENCE.findIndex(function (g) { return gamesCleared.indexOf(g) === -1; });
    if (nextIndex === -1) {
      finalizeDay();
      return;
    }

    showScreen('lesson');
    launchGame(nextIndex, gamesCleared);
  }

  function renderLessonDots(index, gamesCleared) {
    var wrap = $('#lesson-progress-dots');
    wrap.innerHTML = '';
    GAME_SEQUENCE.forEach(function (g, i) {
      var dot = document.createElement('div');
      dot.className = 'progress-dot';
      if (gamesCleared.indexOf(g) !== -1) dot.classList.add('done');
      if (i === index) dot.classList.add('current');
      wrap.appendChild(dot);
    });
  }

  function launchGame(index, gamesCleared) {
    currentGameIndex = index;
    var gameKey = GAME_SEQUENCE[index];
    var meta = GAME_META[gameKey];
    renderLessonDots(index, gamesCleared || []);
    setCombo(0);

    var container = $('#game-container');
    container.innerHTML = '';

    var dayData = findDayData(currentLessonDay);
    var module = gameModule(gameKey);
    if (!module || typeof module.start !== 'function') {
      toast('ゲームモジュールの読み込みに失敗しました: ' + meta.name);
      return;
    }

    module.start(dayData, container, function (result) {
      onGameComplete(gameKey, result);
    });
  }

  function onGameComplete(gameKey, result) {
    window.Game.recordGameResult(gameKey, result);
    sessionResults.push({ gameKey: gameKey, result: result });

    var state = window.Game.getState();
    var gamesCleared = (state.dayProgress && state.dayProgress.gamesCleared) || [];
    if (gamesCleared.indexOf(gameKey) === -1) gamesCleared = gamesCleared.concat([gameKey]);
    window.Game.setDayProgress(currentLessonDay, gamesCleared);

    showGameResult(gameKey, result);
  }

  function showGameResult(gameKey, result) {
    var meta = GAME_META[gameKey];
    $('#game-result-icon').textContent = meta.icon;
    $('#game-result-title').textContent = meta.name + ' クリア！';
    $('#game-result-correct').textContent = result.correct + ' / ' + result.total;
    $('#game-result-xp').textContent = '+' + result.xpEarned;
    showScreen('game-result');

    var isLast = GAME_SEQUENCE.indexOf(gameKey) === GAME_SEQUENCE.length - 1;
    var nextBtn = $('#game-result-next-btn');
    nextBtn.textContent = isLast ? '結果を見る →' : '次のゲームへ →';
    nextBtn.onclick = function () {
      if (isLast) {
        finalizeDay();
      } else {
        var state = window.Game.getState();
        var gamesCleared = (state.dayProgress && state.dayProgress.gamesCleared) || [];
        showScreen('lesson');
        launchGame(GAME_SEQUENCE.indexOf(gameKey) + 1, gamesCleared);
      }
    };
  }

  function finalizeDay() {
    var completion = window.Game.completeDay(currentLessonDay);
    var sessionXp = sessionResults.reduce(function (sum, r) { return sum + r.result.xpEarned; }, 0) + completion.bonusXp;
    showCelebration(currentLessonDay, sessionXp, completion.newBadges);
  }

  var CONFETTI_COLORS = ['#FF8C42', '#4CAF7D', '#FFC94A', '#E85D5D', '#5AA9E6'];

  function spawnConfetti() {
    var wrap = $('#confetti-wrap');
    wrap.innerHTML = '';
    var count = 60;
    for (var i = 0; i < count; i++) {
      var piece = document.createElement('div');
      piece.className = 'confetti-piece';
      var color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      piece.style.left = Math.random() * 100 + '%';
      piece.style.background = color;
      piece.style.animationDuration = (2.4 + Math.random() * 2.2) + 's';
      piece.style.animationDelay = (Math.random() * 1.6) + 's';
      piece.style.transform = 'rotate(' + Math.floor(Math.random() * 360) + 'deg)';
      if (Math.random() > 0.5) {
        piece.style.borderRadius = '50%';
      }
      wrap.appendChild(piece);
    }
  }

  function showCelebration(day, xpTotal, newBadges) {
    spawnConfetti();
    var state = window.Game.getState();
    var dayData = findDayData(day);
    $('#celebrate-title').textContent = 'Day ' + day + ' クリア！ 🎉';
    $('#celebrate-sub').textContent = (dayData ? dayData.title : '') + (state.currentDay > window.Game.TOTAL_DAYS ? ' ― 全30日 完走おめでとう！' : '');
    $('#celebrate-xp').textContent = '+' + xpTotal + ' XP';

    var badgesRow = $('#new-badges-row');
    if (newBadges && newBadges.length) {
      badgesRow.innerHTML = newBadges.map(function (b) {
        return '<div class="new-badge-item"><div class="emoji">' + b.emoji + '</div><div class="name">' + b.name + '</div></div>';
      }).join('');
      $('#new-badges-heading').classList.remove('hidden');
    } else {
      badgesRow.innerHTML = '';
      $('#new-badges-heading').classList.add('hidden');
    }

    showScreen('day-complete');
  }

  // ==========================================================================
  // バッジ画面
  // ==========================================================================

  function renderBadges() {
    var state = window.Game.getState();
    var grid = $('#badges-grid');
    var all = window.BADGES || [];
    if (!all.length) {
      grid.innerHTML = '<div class="empty-state"><div class="emoji">🏅</div>バッジデータがまだありません</div>';
      return;
    }
    grid.innerHTML = all.map(function (b) {
      var unlocked = state.badges.indexOf(b.id) !== -1;
      return '<div class="badge-item' + (unlocked ? '' : ' locked') + '">' +
        '<div class="emoji">' + b.emoji + '</div>' +
        '<div class="name">' + b.name + '</div>' +
        '<div class="desc">' + (b.desc || '') + '</div>' +
        '</div>';
    }).join('');
  }

  // ==========================================================================
  // 設定画面
  // ==========================================================================

  function renderSettings() {
    var state = window.Game.getState();
    var rate = state.settings.rate;

    $all('.rate-option-btn').forEach(function (btn) {
      btn.classList.toggle('active', parseFloat(btn.dataset.rate) === rate);
    });

    var recognitionAvailable = window.Speech.isRecognitionAvailable();
    var toggle = $('#recognition-toggle');
    toggle.classList.toggle('on', !!state.settings.recognitionEnabled && recognitionAvailable);
    if (!recognitionAvailable) {
      toggle.classList.add('hidden');
      $('#recognition-unavailable-note').classList.remove('hidden');
      $('#recognition-row-label').textContent = '音声認識(非対応ブラウザ)';
    } else {
      toggle.classList.remove('hidden');
      $('#recognition-unavailable-note').classList.add('hidden');
      $('#recognition-row-label').textContent = '音声認識を使う';
    }
  }

  function wireSettings() {
    $all('.rate-option-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var rate = parseFloat(btn.dataset.rate);
        window.Game.updateSettings({ rate: rate });
        renderSettings();
        window.Speech.speak('This is how it sounds.', rate);
      });
    });

    $('#recognition-toggle').addEventListener('click', function () {
      var state = window.Game.getState();
      window.Game.updateSettings({ recognitionEnabled: !state.settings.recognitionEnabled });
      renderSettings();
    });

    $('#reset-data-btn').addEventListener('click', function () {
      var ok = window.confirm('本当にすべてのデータをリセットしますか？\nXP・レベル・ストリーク・バッジ・学習履歴がすべて消去され、元に戻せません。');
      if (!ok) return;
      window.Game.resetData();
      window.Game.init();
      renderHome();
      renderBadges();
      renderSettings();
      showScreen('home');
      toast('データをリセットしました');
    });
  }

  // ==========================================================================
  // ナビゲーション配線
  // ==========================================================================

  function wireNav() {
    $all('#bottom-nav button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var screen = btn.dataset.screen;
        if (screen === 'home') renderHome();
        if (screen === 'badges') renderBadges();
        if (screen === 'settings') renderSettings();
        showScreen(screen);
      });
    });
  }

  function wireHome() {
    $('#cta-lesson-btn').addEventListener('click', startOrResumeLesson);

    $('#lesson-exit-btn').addEventListener('click', function () {
      var ok = window.confirm('レッスンを中断してホームに戻りますか？現在のゲームの進捗のみ失われます（クリア済みゲームは保存されています）。');
      if (!ok) return;
      renderHome();
      showScreen('home');
    });

    $('#day-complete-home-btn').addEventListener('click', function () {
      renderHome();
      renderBadges();
      showScreen('home');
    });
  }

  // ==========================================================================
  // 初期化
  // ==========================================================================

  function init() {
    window.Game.init();
    wireNav();
    wireHome();
    wireSettings();

    renderHome();
    renderBadges();
    renderSettings();
    showScreen('home');

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(function () {
        // オフライン対応は必須ではないため失敗しても無視
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.App = {
    setCombo: setCombo,
    toast: toast,
    showScreen: showScreen
  };
})();

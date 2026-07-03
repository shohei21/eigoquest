// EigoQuest - games/speaking.js
// ゲーム3: 瞬間英作文バトル。6問、制限時間8秒。音声認識 or 自己採点モード。
// window.SpeakingGame = { start(dayData, container, onComplete) }

(function () {
  'use strict';

  var TIME_LIMIT = 8;

  function setCombo(n) {
    if (window.App && typeof window.App.setCombo === 'function') {
      window.App.setCombo(n);
    }
  }

  function getRate() {
    var st = window.Game.getState();
    return (st.settings && st.settings.rate) || 0.85;
  }

  function normalizeWords(text) {
    return (text || '')
      .toLowerCase()
      .replace(/[^\w\s']/g, ' ')
      .split(/\s+/)
      .filter(Boolean);
  }

  // 認識結果(transcript)と模範解答(modelAnswer)を単語単位で照合。
  // 模範解答の単語のうち60%以上が認識結果に含まれれば true。
  function matchTranscript(transcript, modelAnswer) {
    var modelWords = normalizeWords(modelAnswer);
    if (modelWords.length === 0) return false;
    var saidWords = normalizeWords(transcript);
    var saidSet = {};
    saidWords.forEach(function (w) { saidSet[w] = true; });
    var hits = 0;
    modelWords.forEach(function (w) { if (saidSet[w]) hits += 1; });
    return (hits / modelWords.length) >= 0.6;
  }

  function start(dayData, container, onComplete) {
    var questions = (dayData.speaking || []).slice(0, 6);
    var idx = 0;
    var combo = 0;
    var totalXp = 0;
    var totalCorrect = 0;

    setCombo(0);

    var st = window.Game.getState();
    var recognitionMode = window.Speech.isRecognitionAvailable() && st.settings.recognitionEnabled;

    function next() {
      idx += 1;
      if (idx >= questions.length) {
        onComplete({ correct: totalCorrect, total: questions.length, xpEarned: totalXp });
      } else {
        renderQuestion();
      }
    }

    function awardCorrect(timeLeft) {
      combo += 1;
      var xp = window.Game.xpForCombo(combo);
      var bonus = Math.max(0, Math.round(timeLeft / 2) - 1);
      xp += bonus;
      totalXp += xp;
      totalCorrect += 1;
      setCombo(combo);
      if (window.Speech) window.Speech.beepCorrect();
      return xp;
    }

    function awardWrong() {
      combo = 0;
      setCombo(0);
      if (window.Speech) window.Speech.beepWrong();
    }

    function renderQuestion() {
      var q = questions[idx];
      container.innerHTML =
        '<div class="game-header">' +
          '<div class="game-icon">⚡</div>' +
          '<h2>瞬間英作文バトル' + (dayData.review ? '<span class="review-tag">復習</span>' : '') + '</h2>' +
          '<div class="game-sub">日本語を見たらすぐ英語で言ってみよう</div>' +
        '</div>' +
        '<div class="question-counter">問題 ' + (idx + 1) + ' / ' + questions.length + '</div>' +
        '<div class="speak-timer-ring" id="timer-ring">' + TIME_LIMIT + '</div>' +
        '<div class="speak-ja">' + q.ja + '</div>' +
        '<div id="speak-body"></div>' +
        '<div class="listen-feedback" id="speak-feedback"></div>' +
        '<div class="game-footer" id="speak-footer"></div>';

      var ring = container.querySelector('#timer-ring');
      var body = container.querySelector('#speak-body');
      var feedbackEl = container.querySelector('#speak-feedback');
      var footerEl = container.querySelector('#speak-footer');

      var timeLeft = TIME_LIMIT;
      var settled = false;
      var recog = null;

      var timerId = setInterval(function () {
        timeLeft -= 1;
        ring.textContent = String(Math.max(timeLeft, 0));
        if (timeLeft <= 3) ring.classList.add('danger');
        if (timeLeft <= 0) {
          clearInterval(timerId);
          onTimeUp();
        }
      }, 1000);

      function stopTimer() {
        clearInterval(timerId);
      }

      if (recognitionMode) {
        body.innerHTML = '<div class="mic-pulse">🎙️</div><div class="speak-mic-status listening">聞き取り中…英語で話してみよう</div>';
        recog = window.Speech.listen({
          onResult: function (transcript) {
            if (settled) return;
            settled = true;
            stopTimer();
            if (recog) recog.abort();
            var correct = matchTranscript(transcript, q.en);
            handleAnswer(correct, timeLeft, transcript);
          },
          onError: function () {
            // 認識エラー(無音・権限拒否等) -> タイムアップ扱いで自然に流す
          },
          onEnd: function () {
            // 何も検出されないまま終了した場合はタイムアップ待ち
          }
        });
      } else {
        body.innerHTML =
          '<div class="speak-mic-status">🤔 声に出して言ってみよう(自己採点モード)</div>';
      }

      function onTimeUp() {
        if (settled) return;
        settled = true;
        if (recog) recog.abort();
        if (recognitionMode) {
          handleAnswer(false, 0, null);
        } else {
          selfGradePrompt();
        }
      }

      function selfGradePrompt() {
        body.innerHTML =
          '<div class="speak-answer-reveal">' +
            '<div class="en">' + q.en + '</div>' +
            '<div class="ja">' + q.ja + '</div>' +
          '</div>' +
          '<div class="speak-self-grade">' +
            '<button class="btn btn-secondary" id="grade-no">😅 言えなかった</button>' +
            '<button class="btn btn-green" id="grade-yes">😊 言えた！</button>' +
          '</div>';
        window.Speech.speak(q.en, getRate());
        container.querySelector('#grade-yes').addEventListener('click', function () {
          handleAnswer(true, 0, null, true);
        });
        container.querySelector('#grade-no').addEventListener('click', function () {
          handleAnswer(false, 0, null, true);
        });
      }

      function handleAnswer(correct, timeLeftAtAnswer, transcript, skipReveal) {
        stopTimer();
        ring.classList.remove('danger');

        if (correct) {
          var xp = awardCorrect(timeLeftAtAnswer);
          feedbackEl.textContent = '○ ナイススピーキング！ +' + xp + 'XP';
          feedbackEl.className = 'listen-feedback ok';
        } else {
          awardWrong();
          feedbackEl.textContent = '× 時間切れ / 惜しい！';
          feedbackEl.className = 'listen-feedback ng';
        }

        if (!skipReveal) {
          body.innerHTML =
            '<div class="speak-result-tag ' + (correct ? 'ok' : 'ng') + '">' +
              (correct ? (transcript ? '聞き取れた内容: "' + transcript + '"' : '正解！') : '模範解答をチェックしよう') +
            '</div>' +
            '<div class="speak-answer-reveal">' +
              '<div class="en">' + q.en + '</div>' +
              '<div class="ja">' + q.ja + '</div>' +
            '</div>';
          window.Speech.speak(q.en, getRate());
        }

        if (correct) {
          footerEl.innerHTML =
            '<div class="shadow-step">' +
              '<p>🔁 もう一度まねして発音してみよう(シャドーイング)</p>' +
              '<button class="btn btn-secondary btn-block mb-8" id="shadow-play">🔊 もう一度聞く</button>' +
              '<button class="btn btn-primary btn-block" id="shadow-done">言えた！ つぎへ →</button>' +
            '</div>';
          container.querySelector('#shadow-play').addEventListener('click', function () {
            window.Speech.speak(q.en, getRate());
          });
          container.querySelector('#shadow-done').addEventListener('click', next);
        } else {
          footerEl.innerHTML = '<button class="btn btn-primary btn-block" id="next-btn">つぎへ →</button>';
          container.querySelector('#next-btn').addEventListener('click', next);
        }
      }
    }

    if (questions.length === 0) {
      onComplete({ correct: 0, total: 0, xpEarned: 0 });
      return;
    }
    renderQuestion();
  }

  window.SpeakingGame = { start: start, matchTranscript: matchTranscript };
})();

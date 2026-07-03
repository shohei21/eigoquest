// EigoQuest - games/listening.js
// ゲーム2: リスニングチャレンジ。6問、type: choice / fill / order。
// window.ListeningGame = { start(dayData, container, onComplete) }

(function () {
  'use strict';

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function shuffleNotEqual(arr) {
    if (arr.length <= 1) return arr.slice();
    var attempt = shuffle(arr);
    var tries = 0;
    while (attempt.every(function (v, i) { return v === arr[i]; }) && tries < 20) {
      attempt = shuffle(arr);
      tries += 1;
    }
    return attempt;
  }

  function setCombo(n) {
    if (window.App && typeof window.App.setCombo === 'function') {
      window.App.setCombo(n);
    }
  }

  function getRate() {
    var st = window.Game.getState();
    return (st.settings && st.settings.rate) || 0.85;
  }

  var LETTERS = ['A', 'B', 'C', 'D'];

  function start(dayData, container, onComplete) {
    var questions = (dayData.listening || []).slice(0, 6);
    var idx = 0;
    var combo = 0;
    var totalXp = 0;
    var totalCorrect = 0;

    setCombo(0);

    function next() {
      idx += 1;
      if (idx >= questions.length) {
        onComplete({ correct: totalCorrect, total: questions.length, xpEarned: totalXp });
      } else {
        renderQuestion();
      }
    }

    function awardCorrect(playCount) {
      combo += 1;
      var xp = window.Game.xpForCombo(combo);
      var penalty = Math.max(0, playCount - 1) * 3;
      xp = Math.max(3, xp - penalty);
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

    function renderShell(q, bodyHtml) {
      container.innerHTML =
        '<div class="game-header">' +
          '<div class="game-icon">🎧</div>' +
          '<h2>リスニングチャレンジ' + (dayData.review ? '<span class="review-tag">復習</span>' : '') + '</h2>' +
          '<div class="game-sub">音声をよく聞いて答えよう</div>' +
        '</div>' +
        '<div class="question-counter">問題 ' + (idx + 1) + ' / ' + questions.length + '</div>' +
        '<div class="listen-play-area">' +
          '<button class="play-btn" id="play-btn">▶️</button>' +
          '<div class="play-count" id="play-count">タップして再生</div>' +
        '</div>' +
        '<div id="listen-body">' + bodyHtml + '</div>' +
        '<div class="listen-feedback" id="listen-feedback"></div>' +
        '<div class="game-footer" id="listen-footer"></div>';

      var playBtn = container.querySelector('#play-btn');
      var playCountEl = container.querySelector('#play-count');
      var playCount = 0;

      function doPlay() {
        playCount += 1;
        window.Speech.speak(q.audio, getRate());
        if (playCount === 1) {
          playCountEl.textContent = '再生回数: ' + playCount + '回';
        } else {
          playCountEl.textContent = '再生回数: ' + playCount + '回(2回目以降は獲得XPが少し減ります)';
        }
      }

      playBtn.addEventListener('click', doPlay);
      // 最初の再生は自動で1回行う
      setTimeout(doPlay, 250);

      return {
        getPlayCount: function () { return playCount; },
        setFeedback: function (text, cls) {
          var el = container.querySelector('#listen-feedback');
          el.textContent = text;
          el.className = 'listen-feedback' + (cls ? ' ' + cls : '');
        },
        setFooter: function (html) {
          container.querySelector('#listen-footer').innerHTML = html;
        },
        disablePlay: function () {
          playBtn.disabled = true;
        }
      };
    }

    function renderQuestion() {
      var q = questions[idx];
      if (q.type === 'choice') renderChoice(q);
      else if (q.type === 'fill') renderFill(q);
      else if (q.type === 'order') renderOrder(q);
      else renderChoice(q); // フォールバック
    }

    // ---- choice: 聞いた文の意味として正しい日本語を4択 ----
    function renderChoice(q) {
      var body =
        '<div class="choices-list" id="choices-list">' +
        q.choices.map(function (c, i) {
          return '<button class="choice-btn" data-i="' + i + '">' +
            '<span class="choice-letter">' + LETTERS[i] + '</span><span>' + c + '</span></button>';
        }).join('') +
        '</div>';

      var ui = renderShell(q, body);
      var buttons = container.querySelectorAll('.choice-btn');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          buttons.forEach(function (b) { b.disabled = true; });
          var chosen = parseInt(btn.dataset.i, 10);
          var correct = chosen === q.answer;
          handleResult(correct, ui, function () {
            buttons[q.answer].classList.add('correct');
            if (!correct) btn.classList.add('wrong');
          });
        });
      });
    }

    // ---- fill: 空所(1語)を4択で埋める ----
    function renderFill(q) {
      var sentenceHtml = q.sentence.replace('___', '<span class="fill-blank" id="fill-blank">___</span>');
      var body =
        '<div class="fill-sentence">' + sentenceHtml + '</div>' +
        '<div class="choices-list" id="choices-list">' +
        q.choices.map(function (c, i) {
          return '<button class="choice-btn" data-i="' + i + '">' +
            '<span class="choice-letter">' + LETTERS[i] + '</span><span>' + c + '</span></button>';
        }).join('') +
        '</div>';

      var ui = renderShell(q, body);
      var buttons = container.querySelectorAll('.choice-btn');
      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          buttons.forEach(function (b) { b.disabled = true; });
          var chosen = parseInt(btn.dataset.i, 10);
          var correct = chosen === q.answer;
          var blank = container.querySelector('#fill-blank');
          blank.textContent = q.choices[q.answer];
          handleResult(correct, ui, function () {
            buttons[q.answer].classList.add('correct');
            if (!correct) btn.classList.add('wrong');
          });
        });
      });
    }

    // ---- order: シャッフルされた単語チップをタップして語順どおり並べる ----
    function renderOrder(q) {
      var words = q.words.slice();
      var shuffled = shuffleNotEqual(words);

      var body =
        '<div class="order-chip-answer" id="answer-area"></div>' +
        '<div class="order-chip-pool" id="pool-area"></div>' +
        '<div class="game-footer"><button class="btn btn-primary btn-block" id="order-submit" disabled>けってい</button></div>';

      var ui = renderShell(q, body);
      var answerArea = container.querySelector('#answer-area');
      var poolArea = container.querySelector('#pool-area');
      var submitBtn = container.querySelector('#order-submit');

      var placed = []; // { word, chipEl }
      var poolChips = shuffled.map(function (w, i) {
        var chip = document.createElement('button');
        chip.className = 'word-chip';
        chip.textContent = w;
        chip.dataset.used = 'false';
        chip.addEventListener('click', function () {
          if (chip.dataset.used === 'true') return;
          chip.dataset.used = 'true';
          chip.classList.add('placed');
          poolArea.removeChild(chip);
          var answerChip = document.createElement('button');
          answerChip.className = 'word-chip placed';
          answerChip.textContent = w;
          answerChip.addEventListener('click', function () {
            answerArea.removeChild(answerChip);
            placed = placed.filter(function (p) { return p.chipEl !== answerChip; });
            chip.dataset.used = 'false';
            chip.classList.remove('placed');
            poolArea.appendChild(chip);
            updateSubmitState();
          });
          answerArea.appendChild(answerChip);
          placed.push({ word: w, chipEl: answerChip });
          updateSubmitState();
        });
        poolArea.appendChild(chip);
        return chip;
      });

      function updateSubmitState() {
        submitBtn.disabled = placed.length !== words.length;
      }

      submitBtn.addEventListener('click', function () {
        submitBtn.disabled = true;
        poolChips.forEach(function (c) { c.disabled = true; });
        var builtOrder = placed.map(function (p) { return p.word; });
        var correct = builtOrder.join(' ') === words.join(' ');
        handleResult(correct, ui, function () {
          if (!correct) {
            answerArea.innerHTML = '';
            words.forEach(function (w) {
              var chip = document.createElement('span');
              chip.className = 'word-chip placed';
              answerArea.appendChild(chip);
              chip.textContent = w;
            });
          }
        });
      });
    }

    function handleResult(correct, ui, revealFn) {
      ui.disablePlay();
      var playCount = ui.getPlayCount();
      if (correct) {
        var xp = awardCorrect(playCount);
        ui.setFeedback('○ せいかい！ +' + xp + 'XP', 'ok');
        if (revealFn) revealFn();
        ui.setFooter('<button class="btn btn-primary btn-block" id="next-btn">つぎへ →</button>');
        container.querySelector('#next-btn').addEventListener('click', next);
      } else {
        awardWrong();
        ui.setFeedback('× ざんねん…もう一度聞いてみよう', 'ng');
        if (revealFn) revealFn();
        ui.setFooter(
          '<button class="btn btn-secondary btn-block mb-8" id="replay-btn">🔊 もう一度聞く</button>' +
          '<button class="btn btn-primary btn-block" id="next-btn">つぎへ →</button>'
        );
        container.querySelector('#replay-btn').addEventListener('click', function () {
          window.Speech.speak(questions[idx].audio, getRate());
        });
        container.querySelector('#next-btn').addEventListener('click', next);
      }
    }

    if (questions.length === 0) {
      onComplete({ correct: 0, total: 0, xpEarned: 0 });
      return;
    }
    renderQuestion();
  }

  window.ListeningGame = { start: start };
})();

// EigoQuest - games/dialogue.js
// ゲーム4: 会話ロールプレイ。partner/userのターンが交互に続く6〜8ターンの会話。
// window.DialogueGame = { start(dayData, container, onComplete) }

(function () {
  'use strict';

  function setCombo(n) {
    if (window.App && typeof window.App.setCombo === 'function') {
      window.App.setCombo(n);
    }
  }

  function getRate() {
    var st = window.Game.getState();
    return (st.settings && st.settings.rate) || 0.85;
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function start(dayData, container, onComplete) {
    var dialogue = dayData.dialogue || { title: '', partner: '', partnerEmoji: '🙂', turns: [] };
    var turns = dialogue.turns || [];
    var combo = 0;
    var totalXp = 0;
    var totalCorrect = 0; // best選択数
    var totalUserTurns = turns.filter(function (t) { return t.speaker === 'user'; }).length;
    var affection = 0;

    setCombo(0);

    container.innerHTML =
      '<div class="game-header">' +
        '<div class="game-icon">💬</div>' +
        '<h2>会話ロールプレイ' + (dayData.review ? '<span class="review-tag">復習</span>' : '') + '</h2>' +
        '<div class="game-sub">' + escapeHtml(dialogue.title || '') + '</div>' +
      '</div>' +
      '<div class="dialogue-scene">' +
        '<div class="dialogue-partner-emoji">' + (dialogue.partnerEmoji || '🙂') + '</div>' +
        '<div class="text-sub">' + escapeHtml(dialogue.partner || '') + '</div>' +
      '</div>' +
      '<div class="affection-meter" id="affection-meter"></div>' +
      '<div class="chat-log" id="chat-log"></div>' +
      '<div id="dialogue-choices-wrap"></div>';

    var chatLog = container.querySelector('#chat-log');
    var choicesWrap = container.querySelector('#dialogue-choices-wrap');
    var meterEl = container.querySelector('#affection-meter');

    renderMeter();

    function renderMeter() {
      var max = Math.max(totalUserTurns, 1);
      var filled = Math.round((affection / max) * 5);
      var hearts = '';
      for (var i = 0; i < 5; i++) {
        hearts += i < filled ? '❤️' : '🤍';
      }
      meterEl.innerHTML = hearts;
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    }

    function appendPartnerBubble(turn) {
      var row = document.createElement('div');
      row.className = 'chat-bubble-row partner';
      row.innerHTML =
        '<div class="chat-avatar">' + (dialogue.partnerEmoji || '🙂') + '</div>' +
        '<div class="chat-bubble">' +
          '<div class="en">' + escapeHtml(turn.en) + '</div>' +
          '<div class="ja-toggle" data-shown="false">日本語を見る 👁</div>' +
        '</div>';
      var toggle = row.querySelector('.ja-toggle');
      toggle.addEventListener('click', function () {
        var shown = toggle.dataset.shown === 'true';
        if (shown) {
          toggle.textContent = '日本語を見る 👁';
          toggle.dataset.shown = 'false';
        } else {
          toggle.textContent = escapeHtml(turn.ja);
          toggle.dataset.shown = 'true';
        }
      });
      chatLog.appendChild(row);
      chatLog.scrollTop = chatLog.scrollHeight;
      window.Speech.speak(turn.en, getRate());
    }

    function appendUserBubble(text) {
      var row = document.createElement('div');
      row.className = 'chat-bubble-row user';
      row.innerHTML =
        '<div class="chat-avatar">🧑</div>' +
        '<div class="chat-bubble"><div class="en">' + escapeHtml(text) + '</div></div>';
      chatLog.appendChild(row);
      chatLog.scrollTop = chatLog.scrollHeight;
    }

    function processTurn(index) {
      if (index >= turns.length) {
        finish();
        return;
      }
      var turn = turns[index];
      if (turn.speaker === 'partner') {
        appendPartnerBubble(turn);
        setTimeout(function () { processTurn(index + 1); }, 900);
      } else {
        renderUserChoices(turn, index);
      }
    }

    function renderUserChoices(turn, index) {
      var choices = turn.choices || [];
      var shuffled = shuffle(choices.map(function (c, i) { return Object.assign({ _origIndex: i }, c); }));

      choicesWrap.innerHTML =
        '<div class="dialogue-choices" id="choices-now">' +
        shuffled.map(function (c, i) {
          return '<button class="dialogue-choice-btn" data-i="' + i + '">' +
            '<span class="en">' + escapeHtml(c.en) + '</span>' +
            '<span class="ja">' + escapeHtml(c.ja) + '</span>' +
            '</button>';
        }).join('') +
        '</div>';

      var buttons = choicesWrap.querySelectorAll('.dialogue-choice-btn');
      buttons.forEach(function (btn, i) {
        btn.addEventListener('click', function () {
          buttons.forEach(function (b) { b.disabled = true; });
          var chosen = shuffled[i];
          appendUserBubble(chosen.en);
          window.Speech.speak(chosen.en, getRate());

          if (chosen.best) {
            btn.classList.add('picked-best');
            combo += 1;
            var xp = window.Game.xpForCombo(combo);
            totalXp += xp;
            totalCorrect += 1;
            affection += 1;
            setCombo(combo);
            if (window.Speech) window.Speech.beepCorrect();
          } else {
            btn.classList.add('picked-bad');
            combo = 0;
            setCombo(0);
            if (window.Speech) window.Speech.beepWrong();
          }
          renderMeter();

          setTimeout(function () {
            choicesWrap.innerHTML = '';
            processTurn(index + 1);
          }, 700);
        });
      });
    }

    function finish() {
      var ratio = totalUserTurns > 0 ? (totalCorrect / totalUserTurns) : 1;
      var stars = ratio >= 0.99 ? 3 : (ratio >= 0.6 ? 2 : 1);
      var starDisplay = '';
      for (var i = 0; i < 3; i++) starDisplay += i < stars ? '⭐' : '☆';

      choicesWrap.innerHTML =
        '<div class="card center-text mt-16">' +
          '<div class="dialogue-stars">' + starDisplay + '</div>' +
          '<p class="text-sub mb-16">会話が終わりました！ ' + totalCorrect + ' / ' + totalUserTurns + ' 回、ベストな返答ができました</p>' +
          '<button class="btn btn-primary btn-block" id="dialogue-finish-btn">結果を見る →</button>' +
        '</div>';

      container.querySelector('#dialogue-finish-btn').addEventListener('click', function () {
        onComplete({ correct: totalCorrect, total: totalUserTurns, xpEarned: totalXp });
      });
    }

    if (turns.length === 0) {
      onComplete({ correct: 0, total: 0, xpEarned: 0 });
      return;
    }
    processTurn(0);
  }

  window.DialogueGame = { start: start };
})();

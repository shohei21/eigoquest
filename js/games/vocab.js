// EigoQuest - games/vocab.js
// ゲーム1: 単語クイックマッチ。英語カードと日本語カードをタップでマッチング(4ペア×2ラウンド)。
// window.VocabGame = { start(dayData, container, onComplete) }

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

  function setCombo(n) {
    if (window.App && typeof window.App.setCombo === 'function') {
      window.App.setCombo(n);
    }
  }

  function start(dayData, container, onComplete) {
    var vocabAll = (dayData.vocab || []).slice(0, 8);
    // 8個未満でも動くように安全策
    while (vocabAll.length < 8 && vocabAll.length > 0) {
      vocabAll = vocabAll.concat(dayData.vocab);
      vocabAll = vocabAll.slice(0, 8);
    }
    var rounds = [vocabAll.slice(0, 4), vocabAll.slice(4, 8)].filter(function (r) { return r.length > 0; });

    var combo = 0;
    var totalXp = 0;
    var totalCorrect = 0;
    var totalPairs = vocabAll.length;
    var roundIndex = 0;
    var timerId = null;

    setCombo(0);

    function endGame() {
      if (timerId) clearInterval(timerId);
      onComplete({ correct: totalCorrect, total: totalPairs, xpEarned: totalXp });
    }

    function playRound(pairs) {
      var timeLeft = 60;
      var matchedCount = 0;
      var selectedEn = null;
      var selectedJa = null;
      var locked = false;

      var enItems = pairs.map(function (v, idx) { return { id: 'en' + idx, en: v.en, ja: v.ja }; });
      var jaItems = pairs.map(function (v, idx) { return { id: 'ja' + idx, en: v.en, ja: v.ja }; });
      var enShuffled = shuffle(enItems);
      var jaShuffled = shuffle(jaItems);

      container.innerHTML =
        '<div class="game-header">' +
          '<div class="game-icon">🔤</div>' +
          '<h2>単語クイックマッチ' + (dayData.review ? '<span class="review-tag">復習</span>' : '') + '</h2>' +
          '<div class="game-sub">英語と日本語のペアをタップして揃えよう</div>' +
        '</div>' +
        '<div class="vocab-round-label">ラウンド ' + (roundIndex + 1) + ' / ' + rounds.length + '</div>' +
        '<div class="vocab-timer" id="vocab-timer">⏱ ' + timeLeft + '</div>' +
        '<div class="vocab-board" id="vocab-board"></div>';

      var board = container.querySelector('#vocab-board');
      var timerEl = container.querySelector('#vocab-timer');

      function renderCard(item, side) {
        var card = document.createElement('button');
        card.className = 'vocab-card';
        card.dataset.id = item.id;
        card.dataset.side = side;
        card.textContent = side === 'en' ? item.en : item.ja;
        card.addEventListener('click', function () { onCardTap(item, side, card); });
        return card;
      }

      // 交互に配置(左列EN/右列JA的にCSS gridで2列)
      for (var i = 0; i < Math.max(enShuffled.length, jaShuffled.length); i++) {
        if (enShuffled[i]) board.appendChild(renderCard(enShuffled[i], 'en'));
        if (jaShuffled[i]) board.appendChild(renderCard(jaShuffled[i], 'ja'));
      }

      timerId = setInterval(function () {
        timeLeft -= 1;
        timerEl.textContent = '⏱ ' + timeLeft;
        if (timeLeft <= 10) {
          timerEl.classList.add('urgent');
        }
        if (timeLeft <= 0) {
          clearInterval(timerId);
          finishRound();
        }
      }, 1000);

      function onCardTap(item, side, cardEl) {
        if (locked || cardEl.classList.contains('matched')) return;

        if (side === 'en') {
          if (selectedEn) selectedEn.el.classList.remove('selected');
          selectedEn = { item: item, el: cardEl };
          cardEl.classList.add('selected');
        } else {
          if (selectedJa) selectedJa.el.classList.remove('selected');
          selectedJa = { item: item, el: cardEl };
          cardEl.classList.add('selected');
        }

        if (selectedEn && selectedJa) {
          locked = true;
          var isMatch = selectedEn.item.id.slice(2) === selectedJa.item.id.slice(2);
          if (isMatch) {
            combo += 1;
            var xp = window.Game.xpForCombo(combo);
            totalXp += xp;
            totalCorrect += 1;
            setCombo(combo);
            if (window.Speech) window.Speech.beepCorrect();
            if (window.Speech) window.Speech.speak(selectedEn.item.en, (window.Game.getState().settings || {}).rate);
            selectedEn.el.classList.remove('selected');
            selectedJa.el.classList.remove('selected');
            selectedEn.el.classList.add('matched');
            selectedJa.el.classList.add('matched');
            matchedCount += 1;
            selectedEn = null;
            selectedJa = null;
            locked = false;
            if (matchedCount >= pairs.length) {
              clearInterval(timerId);
              var speedBonus = Math.round(timeLeft / 2);
              if (speedBonus > 0) {
                totalXp += speedBonus;
                showSpeedBonusToast(speedBonus);
              }
              setTimeout(finishRound, 350);
            }
          } else {
            combo = 0;
            setCombo(0);
            if (window.Speech) window.Speech.beepWrong();
            selectedEn.el.classList.add('wrong');
            selectedJa.el.classList.add('wrong');
            setTimeout(function () {
              if (selectedEn) selectedEn.el.classList.remove('selected', 'wrong');
              if (selectedJa) selectedJa.el.classList.remove('selected', 'wrong');
              selectedEn = null;
              selectedJa = null;
              locked = false;
            }, 450);
          }
        }
      }

      function showSpeedBonusToast(bonus) {
        if (window.App && typeof window.App.toast === 'function') {
          window.App.toast('スピードボーナス +' + bonus + 'XP！');
        }
      }

      function finishRound() {
        roundIndex += 1;
        if (roundIndex < rounds.length) {
          playRound(rounds[roundIndex]);
        } else {
          endGame();
        }
      }
    }

    if (rounds.length === 0) {
      endGame();
      return;
    }
    playRound(rounds[0]);
  }

  window.VocabGame = { start: start };
})();

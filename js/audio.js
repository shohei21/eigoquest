// EigoQuest - audio.js
// TTS(speechSynthesis)と音声認識(SpeechRecognition)のラッパー、及び効果音(WebAudio)。
// window.Speech = { speak, listen, isRecognitionAvailable, beepCorrect, beepWrong }

(function () {
  'use strict';

  var cachedVoices = null;
  var voicesReady = false;

  function loadVoices() {
    if (!('speechSynthesis' in window)) return [];
    var voices = window.speechSynthesis.getVoices() || [];
    if (voices.length) {
      cachedVoices = voices;
      voicesReady = true;
    }
    return voices;
  }

  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = function () {
      loadVoices();
    };
  }

  function pickEnglishVoice() {
    var voices = cachedVoices || loadVoices();
    if (!voices || !voices.length) return null;

    // en-US を優先。次に en- で始まるもの。
    var exact = voices.filter(function (v) { return v.lang === 'en-US'; });
    if (exact.length) {
      var female = exact.find(function (v) {
        return /female|samantha|zira|susan|karen/i.test(v.name);
      });
      return female || exact[0];
    }
    var enAny = voices.filter(function (v) { return /^en[-_]/i.test(v.lang); });
    if (enAny.length) return enAny[0];
    return voices[0] || null;
  }

  var AudioCtx = window.AudioContext || window.webkitAudioContext;
  var sharedCtx = null;

  function getAudioCtx() {
    if (!AudioCtx) return null;
    if (!sharedCtx) {
      try {
        sharedCtx = new AudioCtx();
      } catch (e) {
        sharedCtx = null;
      }
    }
    if (sharedCtx && sharedCtx.state === 'suspended') {
      sharedCtx.resume().catch(function () {});
    }
    return sharedCtx;
  }

  function playTone(ctx, freq, startTime, duration, type, gainPeak) {
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(gainPeak || 0.25, startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  function beepCorrect() {
    var ctx = getAudioCtx();
    if (!ctx) return;
    var now = ctx.currentTime;
    // 「ピンポン」上昇2音
    playTone(ctx, 880, now, 0.14, 'sine', 0.22);
    playTone(ctx, 1318.5, now + 0.12, 0.2, 'sine', 0.22);
  }

  function beepWrong() {
    var ctx = getAudioCtx();
    if (!ctx) return;
    var now = ctx.currentTime;
    // 「ブブー」下降の濁った音
    playTone(ctx, 220, now, 0.22, 'sawtooth', 0.15);
    playTone(ctx, 160, now + 0.14, 0.28, 'sawtooth', 0.15);
  }

  function speak(text, rate) {
    if (!('speechSynthesis' in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
    } catch (e) { /* noop */ }

    var utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rate || 0.85;
    utter.pitch = 1;
    utter.volume = 1;
    var voice = pickEnglishVoice();
    if (voice) utter.voice = voice;

    try {
      window.speechSynthesis.speak(utter);
    } catch (e) { /* noop */ }

    return utter;
  }

  function isRecognitionAvailable() {
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  // listen(callbacks): callbacks = { onResult(transcript), onError(err), onEnd() }
  // 戻り値: { stop() } で途中終了可能
  function listen(callbacks) {
    callbacks = callbacks || {};
    var Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      if (typeof callbacks.onError === 'function') {
        callbacks.onError('unsupported');
      }
      return { stop: function () {} };
    }

    var recognition = new Recognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.continuous = false;

    var ended = false;

    recognition.onresult = function (event) {
      try {
        var transcript = event.results[0][0].transcript;
        if (typeof callbacks.onResult === 'function') {
          callbacks.onResult(transcript);
        }
      } catch (e) {
        if (typeof callbacks.onError === 'function') callbacks.onError(e);
      }
    };

    recognition.onerror = function (event) {
      if (typeof callbacks.onError === 'function') {
        callbacks.onError(event.error || 'error');
      }
    };

    recognition.onend = function () {
      if (ended) return;
      ended = true;
      if (typeof callbacks.onEnd === 'function') callbacks.onEnd();
    };

    try {
      recognition.start();
    } catch (e) {
      if (typeof callbacks.onError === 'function') callbacks.onError(e);
    }

    return {
      stop: function () {
        try {
          recognition.stop();
        } catch (e) { /* noop */ }
      },
      abort: function () {
        try {
          recognition.abort();
        } catch (e) { /* noop */ }
      }
    };
  }

  window.Speech = {
    speak: speak,
    listen: listen,
    isRecognitionAvailable: isRecognitionAvailable,
    beepCorrect: beepCorrect,
    beepWrong: beepWrong
  };
})();

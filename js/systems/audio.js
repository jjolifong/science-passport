/* 효과음 — Web Audio로 짧은 소리를 만든다 (파일 없음). 설정에서 소리를 끄면 아무 소리도 안 난다. */
(function (SP) {
  'use strict';

  var ctx = null;

  function enabled() {
    var r = SP.state && SP.state.root && SP.state.root();
    return !(r && r.settings && r.settings.sound === false);
  }

  function getCtx() {
    if (ctx) return ctx;
    var C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    try { ctx = new C(); } catch (e) { ctx = null; }
    return ctx;
  }

  // notes: [[주파수, 시작(초), 길이(초)], …]
  function tones(notes, type, vol) {
    var c = getCtx();
    if (!c) return;
    try {
      if (c.state === 'suspended') c.resume();
      notes.forEach(function (n) {
        var o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + n[1];
        o.type = type || 'sine';
        o.frequency.value = n[0];
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(vol || 0.15, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + n[2]);
        o.connect(g); g.connect(c.destination);
        o.start(t0); o.stop(t0 + n[2] + 0.05);
      });
    } catch (e) { /* 소리가 안 나도 게임은 계속 */ }
  }

  var SOUNDS = {
    correct: function () { tones([[660, 0, 0.12], [880, 0.1, 0.2]], 'triangle'); },
    wrong:   function () { tones([[220, 0, 0.2], [165, 0.15, 0.3]], 'sawtooth', 0.08); },
    coin:    function () { tones([[988, 0, 0.08], [1319, 0.07, 0.18]], 'square', 0.06); },
    stamp:   function () { tones([[110, 0, 0.18], [82, 0.05, 0.25]], 'square', 0.18); },
    click:   function () { tones([[520, 0, 0.05]], 'sine', 0.08); }
  };

  SP.audio = {
    play: function (name) {
      if (!enabled() || !SOUNDS[name]) return;
      SOUNDS[name]();
    }
  };
})(window.SP);

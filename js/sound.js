/* 효과음 — 파일 없이 Web Audio 로 직접 합성. 기본은 꺼짐 */
(function (RD) {
  var ctx = null, on = false, KEY = 'rd-sound';

  function audio() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  /* 짧고 둥근 클릭 */
  function click() {
    if (!on) return;
    var a = audio(); if (!a) return;
    var t = a.currentTime, o = a.createOscillator(), g = a.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(1400, t);
    o.frequency.exponentialRampToValueAtTime(620, t + 0.04);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.09, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    o.connect(g).connect(a.destination);
    o.start(t); o.stop(t + 0.06);
  }

  /* 카메라 셔터: 걸쇠 소리 두 번 */
  function shutter() {
    if (!on) return;
    var a = audio(); if (!a) return;
    var len = Math.floor(a.sampleRate * 0.03);
    var buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    [0, 0.075].forEach(function (delay, k) {
      var s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
      s.buffer = buf;
      f.type = 'bandpass'; f.frequency.value = k ? 2600 : 1800; f.Q.value = 0.9;
      g.gain.value = k ? 0.22 : 0.3;
      s.connect(f).connect(g).connect(a.destination);
      s.start(a.currentTime + delay);
    });
  }

  function set(btn, value) {
    on = value;
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? '효과음 끄기' : '효과음 켜기');
    btn.querySelector('.sound__label').textContent = on ? '소리 켜짐' : '소리 꺼짐';
    try { localStorage.setItem(KEY, on ? '1' : '0'); } catch (e) { /* 저장 불가 환경 */ }
  }

  function initSound(btn) {
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { /* noop */ }
    set(btn, saved === '1');
    btn.addEventListener('click', function () {
      set(btn, !on);
      if (on) click();
    });
    /* 링크·버튼에 클릭음 */
    document.addEventListener('click', function (e) {
      if (e.target.closest('#sound-toggle')) return;
      if (e.target.closest('a, button')) click();
    });
  }

  RD.sound = { init: initSound, click: click, shutter: shutter };
})(window.RD = window.RD || {});

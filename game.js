(function () {
  'use strict';

  const stage = document.getElementById('stage');
  const flash = document.getElementById('flash');
  const titleEl = document.getElementById('scene-title');
  const textEl = document.getElementById('scene-text');
  const restartRow = document.getElementById('restart-row');
  const restartBtn = document.getElementById('restart-btn');
  const muteBtn = document.getElementById('mute-btn');
  const startOverlay = document.getElementById('start-overlay');
  const startBtn = document.getElementById('start-btn');

  const ZOOM_IN_MS = 900;
  const ZOOM_OUT_MS = 950;

  let current = null;
  let visited = {};
  let flavorCounts = {};
  let busy = false;
  let muted = false;
  let audioCtx = null;

  // -------------------------------------------------------------- audio ---
  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  }

  function playSound(type) {
    if (muted || !audioCtx) return;
    const t0 = audioCtx.currentTime;
    if (type === 'whoosh') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(900, t0);
      osc.frequency.exponentialRampToValueAtTime(80, t0 + 0.85);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(0.22, t0 + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.85);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.9);
    } else if (type === 'pop') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, t0);
      osc.frequency.exponentialRampToValueAtTime(300, t0 + 0.12);
      gain.gain.setValueAtTime(0.18, t0);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.14);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.15);
    } else if (type === 'chime') {
      [523, 659, 784, 1046].forEach((f, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, t0 + i * 0.12);
        gain.gain.setValueAtTime(0.0001, t0 + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.16, t0 + i * 0.12 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.12 + 0.6);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(t0 + i * 0.12);
        osc.stop(t0 + i * 0.12 + 0.65);
      });
    }
  }

  // --------------------------------------------------------------- text ---
  function setText(title, body) {
    titleEl.textContent = title;
    textEl.textContent = body;
  }

  function fadeSwapText(title, body) {
    textEl.classList.add('fade-out');
    titleEl.classList.add('fade-out');
    setTimeout(() => {
      setText(title, body);
      textEl.classList.remove('fade-out');
      titleEl.classList.remove('fade-out');
    }, 260);
  }

  // ------------------------------------------------------------ render ----
  function pctBox(h) {
    return {
      left: (h.x / 1280) * 100,
      top: (h.y / 720) * 100,
      width: (h.w / 1280) * 100,
      height: (h.h / 720) * 100
    };
  }

  function renderScene(id, opts) {
    opts = opts || {};
    const scene = SCENES[id];
    current = id;
    visited[id] = (visited[id] || 0) + 1;

    stage.innerHTML = scene.art();

    scene.hotspots.forEach((h) => {
      const box = pctBox(h);
      const btn = document.createElement('button');
      btn.className = 'hotspot';
      btn.type = 'button';
      btn.dataset.tip = h.tip;
      btn.setAttribute('aria-label', h.tip);
      btn.style.left = box.left + '%';
      btn.style.top = box.top + '%';
      btn.style.width = box.width + '%';
      btn.style.height = box.height + '%';
      const ring = document.createElement('span');
      ring.className = 'ring';
      btn.appendChild(ring);
      btn.addEventListener('click', () => onHotspotClick(scene, h, btn));
      stage.appendChild(btn);
    });

    const visitCount = visited[id];
    const idx = Math.min(visitCount - 1, scene.entryTexts.length - 1);
    const body = (visitCount === 1 && opts.arriveText) ? opts.arriveText : scene.entryTexts[idx];
    if (opts.instant) {
      setText(scene.title, body);
    } else {
      fadeSwapText(scene.title, body);
    }

    if (id === 'finish') {
      restartRow.classList.add('visible');
      playSound('chime');
    } else {
      restartRow.classList.remove('visible');
    }
  }

  // ---------------------------------------------------------- flavor -----
  function onHotspotClick(scene, h, btn) {
    if (busy) return;
    if (h.type === 'flavor') {
      playSound('pop');
      btn.classList.remove('bounce');
      void btn.offsetWidth;
      btn.classList.add('bounce');
      const key = current + ':' + h.id;
      flavorCounts[key] = (flavorCounts[key] || 0) + 1;
      const idx = Math.min(flavorCounts[key] - 1, h.texts.length - 1);
      fadeSwapText(scene.title, h.texts[idx]);
      return;
    }
    // travel
    playSound('whoosh');
    const btnRect = btn.getBoundingClientRect();
    const stageRect = stage.getBoundingClientRect();
    const ox = ((btnRect.left + btnRect.width / 2 - stageRect.left) / stageRect.width) * 100;
    const oy = ((btnRect.top + btnRect.height / 2 - stageRect.top) / stageRect.height) * 100;
    travelTo(h.dest, ox, oy, h.arriveText);
  }

  function travelTo(destId, ox, oy, arriveText) {
    busy = true;
    stage.style.transformOrigin = ox + '% ' + oy + '%';
    stage.querySelectorAll('.hotspot').forEach((b) => (b.style.pointerEvents = 'none'));

    textEl.classList.add('fade-out');
    titleEl.classList.add('fade-out');

    flash.classList.remove('flash-active');
    void flash.offsetWidth;
    flash.classList.add('flash-active');

    requestAnimationFrame(() => {
      stage.classList.add('zoom-in');
    });

    setTimeout(() => {
      renderScene(destId, { arriveText: arriveText, instant: true });
      textEl.classList.remove('fade-out');
      titleEl.classList.remove('fade-out');

      stage.classList.remove('zoom-in');
      stage.style.transformOrigin = '50% 50%';
      stage.classList.add('zoom-out-start');
      void stage.offsetWidth;
      stage.classList.remove('zoom-out-start');
      stage.classList.add('zoom-out');

      setTimeout(() => {
        stage.classList.remove('zoom-out');
        stage.querySelectorAll('.hotspot').forEach((b) => (b.style.pointerEvents = 'auto'));
        busy = false;
      }, ZOOM_OUT_MS);
    }, ZOOM_IN_MS);
  }

  // -------------------------------------------------------------- init ---
  function restart() {
    visited = {};
    flavorCounts = {};
    const ox = 50, oy = 45;
    travelTo(START_SCENE, ox, oy, null);
  }

  restartBtn.addEventListener('click', restart);

  muteBtn.addEventListener('click', () => {
    muted = !muted;
    muteBtn.textContent = muted ? '🔇' : '🔊';
    muteBtn.setAttribute('aria-label', muted ? 'Unmute sound' : 'Mute sound');
  });

  startBtn.addEventListener('click', () => {
    ensureAudio();
    startOverlay.classList.add('hidden');
    renderScene(START_SCENE, { instant: true });
    setTimeout(() => startOverlay.remove(), 900);
  }, { once: true });

})();

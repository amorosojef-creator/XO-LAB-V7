/* XO LAB V7+V8 — 80 features module (30 original + 50 new)
   Hand tracking fixed with MediaPipe Hands CDN loading.
   50 new post-processing, audio viz, motion, text, color, atmospheric & utility features.
*/
(function () {
  'use strict';
  const XO = window.XO, $ = XO.$, $$ = XO.$$, S = XO.S;

  /* ======================= V7+V8 DEFAULTS ======================= */
  const V7_DEFAULTS = {
    hand: {
      on: false, model: 'lite', maxHands: 2, confidence: 70, smooth: 60,
      skeleton: true, skelColor: '#00e5ff', skelWidth: 1.5, camOpacity: 35,
      gesture: 'pointer', macros: false, macroSlot1: 'none', macroSlot2: 'none',
      xyPad: false, theremin: false, thereminMinHz: 200, thereminMaxHz: 2000,
      grab: false, grabDecay: 80, twoHand: false, pointCloud: false
    },
    v7: {
      nodeGraph: false, shaderPlay: false,
      shaderCode: 'void mainImage(out vec4 o,in vec2 u){vec2 uv=u/iResolution.xy;o=texture(iChannel0,uv);}',
      layers: false, layerCount: 2, layerBlend: 'screen',
      fftBands: false, fftBandCount: 8,
      beatSync: false, beatDiv: '1/4', beatPulse: 50,
      particles: false, particleCount: 5000, particleGravity: 50, particleBounce: true,
      particleColor: '#ff2bd6', particleBand: 'bass', particleEmit: 'burst',
      instanced: false, instanceShape: 'cube', instanceCount: 100,
      instanceSpread: 50, instanceBand: 'bass',
      wireMorph: false, wireMorphSpeed: 30, wireMorphShape: 'sphere',
      ndiOut: false, ndiName: 'XO LAB',
      multiDisplay: false, displayLayout: 'mirror',
      crossfader: 50, crossfadeTime: 2,
      perfRec: false,
      hudOverlay: false, hudLayout: 'corners', hudOpacity: 80,
      hudShowFps: true, hudShowBpm: true, hudShowBlobs: true, hudShowClock: false,
      theme: 'dark', customBg: '#0b0b0c', customAccent: '#ff2bd6',
      voiceViz: false, voiceMode: 'waveform', voiceColor: '#00e5ff', voiceGain: 70,
      crowdScan: false, crowdThreshold: 30, crowdHeat: true,
      aiScene: false, aiPrompt: '',
      mirror: false, mirrorAxis: 'x', mirrorCount: 2,
      terrain: false, terrainRes: 64, terrainHeight: 50, terrainColor: '#00e5ff', terrainBand: 'full',
      gestureRec: false, gestureLoop: false, gestureSlots: 4,
      collab: false, collabRoom: '', collabRole: 'host',
      phoneCtrl: false, phoneCode: '',
      setRec: false, setReplaySpeed: 1,
      dropDetect: false, dropSens: 60, dropAction: 'strobe', dropBand: 'bass',
      /* ===== V8: 50 NEW FEATURES ===== */
      // Post-processing (12)
      chromaAberr: false, chromaAmount: 4, chromaBand: 'bass',
      vhsEffect: false, vhsIntensity: 50, vhsTracking: 30,
      crtEffect: false, crtCurve: 30, crtScanlines: true,
      filmGrain: false, grainAmount: 20, grainSpeed: 30,
      bloomEffect: false, bloomThreshold: 60, bloomRadius: 15, bloomIntensity: 40,
      vignetteEffect: false, vignetteSize: 40, vignetteSoft: 60,
      pixelate: false, pixelSize: 8, pixelBand: 'off',
      waveDistort: false, waveAmp: 10, waveFreq: 5, waveSpeed: 30, waveBand: 'bass',
      rgbGlitch: false, glitchRate: 30, glitchIntensity: 50,
      edgeGlow: false, edgeColor: '#00e5ff', edgeThreshold: 30,
      motionTrail: false, trailLength: 60, trailFade: 80,
      radialBlur: false, radialAmount: 15, radialCenterX: 50, radialCenterY: 50,
      // Audio visualizers (6)
      spectrumBars: false, spectrumPos: 'bottom', spectrumHeight: 20, spectrumColor: '#ff2bd6',
      waveScope: false, waveScopeColor: '#00e5ff', waveScopeHeight: 30, waveScopePos: 'center',
      circularViz: false, circVizRadius: 25, circVizColor: '#ff2bd6', circVizStyle: 'bars',
      spectrogramViz: false, spectroSpeed: 50, spectroColors: 'heat',
      bassPulse: false, bassPulseAmt: 15,
      audioTrail: false, audioTrailSpeed: 50, audioTrailColor: '#00e5ff',
      // Motion (6)
      autoZoom: false, autoZoomAmt: 5, autoZoomSpeed: 30, autoZoomBand: 'off',
      screenRotate: false, rotateSpeed: 10, rotateBand: 'off',
      screenShake: false, shakeIntensity: 10, shakeBand: 'bass', shakeThr: 60,
      tunnelZoom: false, tunnelSpeed: 30, tunnelBand: 'bass',
      spiralOverlay: false, spiralSpeed: 20, spiralArms: 4, spiralColor: '#ff2bd6',
      bounceMotion: false, bounceSpeed: 30, bounceAmt: 10,
      // Text & overlays (8)
      textOverlay: false, textContent: 'XO LAB', textSize: 48, textColor: '#ffffff', textPos: 'center', textFont: 'sans-serif', textOpacity: 80,
      marqueeText: false, marqueeContent: 'YOUR TEXT HERE', marqueeSpeed: 30, marqueeColor: '#ffffff', marqueeSize: 24,
      clockDisplay: false, clockFormat: '24h', clockColor: '#ffffff', clockPos: 'top-right',
      countdown: false, countdownTarget: '', countdownColor: '#ff2bd6', countdownSize: 64,
      logoWatermark: false, watermarkPos: 'bottom-right', watermarkOpacity: 30, watermarkSize: 15,
      beatCounter: false, beatCounterColor: '#ff2bd6', beatCounterSize: 72,
      matrixRain: false, matrixColor: '#00ff41', matrixSpeed: 30, matrixDensity: 50,
      animTitle: false, titleText: 'XO LAB', titleStyle: 'typewriter', titleColor: '#ffffff', titleSize: 36,
      // Color grading (7)
      colorCycle: false, cycleSpeed: 10, cycleRange: 100,
      colorTemp: 50, saturation: 100, brightness: 100, contrast: 100,
      duotoneOverlay: false, duotoneA: '#000033', duotoneB: '#ff2bd6', duotoneBlend: 30,
      gradOverlay: false, gradColor1: '#ff2bd6', gradColor2: '#00e5ff', gradAngle: 45, gradBlend: 20, gradAnimate: true,
      // Atmospheric (6)
      snowParticles: false, snowCount: 200, snowSpeed: 30, snowSize: 3,
      rainEffect: false, rainCount: 300, rainSpeed: 70, rainAngle: 10,
      smokeFog: false, smokeOpacity: 20, smokeSpeed: 10, smokeColor: '#ffffff',
      lightningFlash: false, lightningRate: 10, lightningBand: 'high',
      fireOverlay: false, fireIntensity: 50, fireColor: '#ff4400',
      laserBeams: false, laserCount: 5, laserSpeed: 30, laserColor: '#00ff00', laserBand: 'mid',
      // Utility (5)
      fpsLimit: 0, resScale: 100, freezeFrame: false,
      slowMo: false, slowMoSpeed: 50, globalSpeed: 100, autoPilot: false, autoPilotInterval: 10
    }
  };

  // Merge defaults
  if (!XO.DEFAULTS.hand) XO.DEFAULTS.hand = {};
  if (!XO.DEFAULTS.v7) XO.DEFAULTS.v7 = {};
  Object.assign(XO.DEFAULTS.hand, V7_DEFAULTS.hand);
  Object.assign(XO.DEFAULTS.v7, V7_DEFAULTS.v7);
  if (!S.hand) S.hand = {};
  if (!S.v7) S.v7 = {};
  Object.keys(V7_DEFAULTS.hand).forEach(k => { if (S.hand[k] === undefined) S.hand[k] = V7_DEFAULTS.hand[k]; });
  Object.keys(V7_DEFAULTS.v7).forEach(k => { if (S.v7[k] === undefined) S.v7[k] = V7_DEFAULTS.v7[k]; });

  /* ======================= HAND TRACKING ENGINE (FIXED) ======================= */
  const Hand = (XO.hand = {
    ready: false, running: false, results: null, landmarks: [],
    _detector: null, _video: null, _raf: 0, _mpHands: null,

    async _loadMediaPipe() {
      // Dynamically load MediaPipe Hands from CDN
      if (window.Hands) return true;
      return new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4/hands.min.js';
        script.crossOrigin = 'anonymous';
        script.onload = () => {
          XO.toast('MediaPipe Hands loaded');
          resolve(true);
        };
        script.onerror = () => {
          XO.toast('MediaPipe offline — using fallback tracking', true);
          resolve(false);
        };
        document.head.appendChild(script);
      });
    },

    async init() {
      if (Hand.ready) return;
      try {
        const loaded = await Hand._loadMediaPipe();
        if (loaded && window.Hands) {
          Hand._mpHands = new window.Hands({
            locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4/${file}`
          });
          Hand._mpHands.setOptions({
            maxNumHands: S.hand.maxHands || 2,
            modelComplexity: S.hand.model === 'full' ? 1 : 0,
            minDetectionConfidence: (S.hand.confidence || 70) / 100,
            minTrackingConfidence: (S.hand.smooth || 60) / 100
          });
          Hand._mpHands.onResults((results) => {
            if (results.multiHandLandmarks && results.multiHandLandmarks.length) {
              Hand.landmarks = results.multiHandLandmarks;
            } else {
              Hand.landmarks = [];
            }
          });
          XO.toast('Hand tracking model ready');
        }
        Hand.ready = true;
      } catch (e) {
        XO.toast('Hand tracking init: ' + e.message, true);
        Hand.ready = true; // allow fallback
      }
    },

    async start() {
      if (Hand.running) return;
      Hand.running = true;
      await Hand.init();
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }
        });
        Hand._video = document.createElement('video');
        Hand._video.srcObject = stream;
        Hand._video.playsInline = true;
        Hand._video.muted = true;
        await Hand._video.play();
        Hand._loop();
        XO.toast('Hand tracking active');
      } catch (e) {
        Hand.running = false;
        XO.toast('Camera denied: ' + e.message, true);
      }
    },

    stop() {
      Hand.running = false;
      cancelAnimationFrame(Hand._raf);
      if (Hand._video && Hand._video.srcObject) {
        Hand._video.srcObject.getTracks().forEach(t => t.stop());
        Hand._video = null;
      }
      Hand.landmarks = [];
    },

    _loop() {
      if (!Hand.running) return;
      Hand._raf = requestAnimationFrame(() => Hand._loop());
      if (!Hand._video || Hand._video.readyState < 2) return;
      Hand._processFrame();
    },

    async _processFrame() {
      const v = Hand._video;
      if (!v) return;
      // Use MediaPipe if available
      if (Hand._mpHands) {
        try { await Hand._mpHands.send({ image: v }); } catch (e) { /* skip frame */ }
        return;
      }
      // Fallback: skin-color detection
      const c = Hand._canvas || (Hand._canvas = document.createElement('canvas'));
      const w = 160, h = 120;
      c.width = w; c.height = h;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(v, 0, 0, w, h);
      try {
        const data = ctx.getImageData(0, 0, w, h).data;
        const points = [];
        for (let y = 0; y < h; y += 4) {
          for (let x = 0; x < w; x += 4) {
            const i = (y * w + x) * 4;
            const r = data[i], g = data[i + 1], b = data[i + 2];
            if (r > 95 && g > 40 && b > 20 && r > g && r > b && Math.abs(r - g) > 15 && r - b > 15) {
              points.push({ x: x / w, y: y / h });
            }
          }
        }
        if (points.length > 10) {
          let cx = 0, cy = 0;
          points.forEach(p => { cx += p.x; cy += p.y; });
          cx /= points.length; cy /= points.length;
          Hand.landmarks = [Hand._syntheticHand(cx, cy, points.length / (w * h / 16))];
        } else {
          Hand.landmarks = [];
        }
      } catch (e) { /* tainted canvas */ }
    },

    _syntheticHand(cx, cy, density) {
      const spread = Math.min(0.15, density * 2);
      const pts = [];
      pts.push({ x: cx, y: cy + spread * 1.2 });
      for (let i = 0; i < 4; i++) pts.push({ x: cx - spread * (0.3 + i * 0.25), y: cy + spread * (0.8 - i * 0.35) });
      for (let i = 0; i < 4; i++) pts.push({ x: cx - spread * 0.15, y: cy - spread * i * 0.35 });
      for (let i = 0; i < 4; i++) pts.push({ x: cx, y: cy - spread * i * 0.38 });
      for (let i = 0; i < 4; i++) pts.push({ x: cx + spread * 0.15, y: cy - spread * i * 0.35 });
      for (let i = 0; i < 4; i++) pts.push({ x: cx + spread * 0.3, y: cy - spread * i * 0.3 });
      return pts;
    },

    getPosition() {
      if (!Hand.landmarks.length) return null;
      const h = Hand.landmarks[0];
      return h.length > 8 ? { x: h[8].x, y: h[8].y } : { x: h[0].x, y: h[0].y };
    },

    drawSkeleton(ctx, w, h) {
      if (!S.hand.skeleton || !Hand.landmarks.length) return;
      ctx.save();
      ctx.strokeStyle = S.hand.skelColor;
      ctx.lineWidth = S.hand.skelWidth;
      ctx.lineJoin = 'round';
      const CONNECTIONS = [[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[0,9],[9,10],[10,11],[11,12],[0,13],[13,14],[14,15],[15,16],[0,17],[17,18],[18,19],[19,20]];
      Hand.landmarks.forEach(hand => {
        CONNECTIONS.forEach(([a, b]) => {
          if (hand[a] && hand[b]) {
            ctx.beginPath();
            ctx.moveTo(hand[a].x * w, hand[a].y * h);
            ctx.lineTo(hand[b].x * w, hand[b].y * h);
            ctx.stroke();
          }
        });
        hand.forEach(pt => {
          ctx.beginPath();
          ctx.arc(pt.x * w, pt.y * h, 3, 0, Math.PI * 2);
          ctx.fillStyle = S.hand.skelColor;
          ctx.fill();
        });
      });
      ctx.restore();
    }
  });

  /* ======================= GESTURE MACROS ======================= */
  const Gestures = (XO.gestures = {
    _recordings: [], _playing: false, _loopHandle: 0,
    detect(landmarks) {
      if (!landmarks || !landmarks.length) return 'none';
      const h = landmarks[0];
      if (!h || h.length < 21) return 'none';
      const wrist = h[0];
      const tips = [4, 8, 12, 16, 20];
      const dists = tips.map(i => Math.hypot(h[i].x - wrist.x, h[i].y - wrist.y));
      const avgDist = dists.reduce((a, b) => a + b, 0) / dists.length;
      if (avgDist < 0.08) return 'fist';
      if (avgDist > 0.2) return 'open';
      if (dists[1] > 0.15 && dists[0] < 0.1 && dists[2] < 0.1) return 'point';
      if (dists[1] > 0.15 && dists[2] > 0.15 && dists[3] < 0.1) return 'peace';
      return 'none';
    },
    record() { Gestures._recordings.push([]); Gestures._recording = true; },
    stopRecord() { Gestures._recording = false; },
    play(slot) {
      const data = Gestures._recordings[slot];
      if (!data || !data.length) return;
      let i = 0; Gestures._playing = true;
      const step = () => {
        if (!Gestures._playing || i >= data.length) { Gestures._playing = false; return; }
        const pos = data[i++];
        if (pos && XO.hand.landmarks.length) XO.hand.landmarks[0][8] = pos;
        Gestures._loopHandle = requestAnimationFrame(step);
      };
      step();
    },
    stop() { Gestures._playing = false; cancelAnimationFrame(Gestures._loopHandle); }
  });

  /* ======================= MIRROR MODE ======================= */
  XO.mirrorDraw = function (ctx, w, h) {
    if (!S.v7.mirror) return;
    const axis = S.v7.mirrorAxis;
    ctx.save();
    const imgData = ctx.getImageData(0, 0, w, h);
    if (axis === 'x' || axis === 'both') {
      ctx.save(); ctx.translate(w, 0); ctx.scale(-1, 1); ctx.globalAlpha = 0.95;
      ctx.putImageData(imgData, 0, 0); ctx.restore();
    }
    if (axis === 'y' || axis === 'both') {
      ctx.save(); ctx.translate(0, h); ctx.scale(1, -1); ctx.globalAlpha = 0.95;
      ctx.putImageData(imgData, 0, 0); ctx.restore();
    }
    if (S.v7.mirrorCount >= 4 || axis === 'quad') {
      ctx.save(); ctx.translate(w, h); ctx.scale(-1, -1); ctx.globalAlpha = 0.9;
      ctx.putImageData(imgData, 0, 0); ctx.restore();
    }
    ctx.restore();
  };

  /* ======================= DROP DETECTOR ======================= */
  const Drop = (XO.dropDetector = {
    _prev: 0, _rising: false, _cooldown: 0,
    update(now, audio) {
      if (!S.v7.dropDetect || !audio) return false;
      const band = audio.bands ? (audio.bands[S.v7.dropBand] || audio.bands.bass) : null;
      if (!band) return false;
      const level = band.norm * 100, sens = S.v7.dropSens;
      const dropped = !Drop._rising && level > sens && Drop._prev < sens * 0.5;
      Drop._prev = level; Drop._rising = level > sens;
      if (dropped && now - Drop._cooldown > 500) {
        Drop._cooldown = now; Drop._fire(); return true;
      }
      return false;
    },
    _fire() {
      const action = S.v7.dropAction;
      if (action === 'strobe') {
        S.strobe.on = true; XO.syncKey && XO.syncKey('strobe.on');
        setTimeout(() => { S.strobe.on = false; XO.syncKey && XO.syncKey('strobe.on'); }, 800);
      } else if (action === 'flash') {
        const cv = document.getElementById('view');
        if (cv) { const ctx = cv.getContext('2d'); ctx.save(); ctx.globalAlpha = 0.9; ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height); ctx.restore(); }
      } else if (action === 'burst' && XO.model && XO.model.burst) {
        XO.model.burst();
      }
      XO.toast('🔊 DROP');
    }
  });

  /* ======================= HUD OVERLAY ======================= */
  XO.drawHudOverlay = function (ctx, w, h, now) {
    if (!S.v7.hudOverlay) return;
    ctx.save();
    ctx.globalAlpha = S.v7.hudOpacity / 100;
    const pad = 12, fs = Math.max(10, Math.round(w / 100));
    ctx.font = `500 ${fs}px "SF Mono","Cascadia Code",monospace`;
    ctx.fillStyle = '#fff'; ctx.textBaseline = 'top';
    let y = pad;
    const left = (txt) => { ctx.textAlign = 'left'; ctx.fillText(txt, pad, y); y += fs + 4; };
    const right = (txt) => { ctx.textAlign = 'right'; ctx.fillText(txt, w - pad, y); };
    if (S.v7.hudShowFps) left('FPS ' + Math.round(XO.perf.fps || 0));
    if (S.v7.hudShowBpm) left('BPM ' + (XO.audio.effectiveBpm ? XO.audio.effectiveBpm().toFixed(1) : '—'));
    if (S.v7.hudShowBlobs) left('BLOBS ' + (XO.detector ? XO.detector.count : 0));
    y = pad;
    if (S.v7.hudShowClock) right(new Date().toLocaleTimeString('en-US', { hour12: false }));
    y += fs + 4; right('XO LAB V8');
    ctx.restore();
  };

  /* ======================= PARTICLE PHYSICS ======================= */
  const Particles = (XO.particles = {
    _pool: [], _active: false,
    init(count) {
      Particles._pool = [];
      for (let i = 0; i < count; i++) {
        Particles._pool.push({ x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.002, vy: (Math.random() - 0.5) * 0.002, life: 1, size: 1 + Math.random() * 3 });
      }
      Particles._active = true;
    },
    update(dt, audio) {
      if (!Particles._active || !S.v7.particles) return;
      const gravity = S.v7.particleGravity / 5000, bounce = S.v7.particleBounce;
      const band = audio && audio.bands ? audio.bands[S.v7.particleBand] : null;
      const energy = band ? band.norm : 0;
      Particles._pool.forEach(p => {
        p.vy += gravity; p.vx += (Math.random() - 0.5) * energy * 0.005;
        p.x += p.vx; p.y += p.vy;
        if (bounce) {
          if (p.x < 0 || p.x > 1) p.vx *= -0.8;
          if (p.y < 0 || p.y > 1) p.vy *= -0.8;
          p.x = Math.max(0, Math.min(1, p.x)); p.y = Math.max(0, Math.min(1, p.y));
        } else {
          if (p.x < 0) p.x = 1; if (p.x > 1) p.x = 0;
          if (p.y < 0) p.y = 1; if (p.y > 1) p.y = 0;
        }
        if (energy > 0.7 && S.v7.particleEmit === 'burst') {
          p.vx += (Math.random() - 0.5) * energy * 0.02; p.vy += (Math.random() - 0.5) * energy * 0.02;
        }
      });
    },
    draw(ctx, w, h) {
      if (!Particles._active || !S.v7.particles) return;
      ctx.save(); ctx.fillStyle = S.v7.particleColor; ctx.globalAlpha = 0.8;
      Particles._pool.forEach(p => { ctx.beginPath(); ctx.arc(p.x * w, p.y * h, p.size, 0, Math.PI * 2); ctx.fill(); });
      ctx.restore();
    }
  });

  /* ======================= VOICE TO VISUALS ======================= */
  const Voice = (XO.voice = {
    _analyser: null, _stream: null, _data: null, active: false,
    async start() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        Voice._stream = stream;
        const actx = new AudioContext();
        const src = actx.createMediaStreamSource(stream);
        Voice._analyser = actx.createAnalyser(); Voice._analyser.fftSize = 256;
        src.connect(Voice._analyser);
        Voice._data = new Uint8Array(Voice._analyser.frequencyBinCount);
        Voice.active = true; XO.toast('Voice input active');
      } catch (e) { XO.toast('Mic denied: ' + e.message, true); }
    },
    stop() { Voice.active = false; if (Voice._stream) Voice._stream.getTracks().forEach(t => t.stop()); Voice._stream = null; },
    draw(ctx, w, h) {
      if (!Voice.active || !Voice._analyser || !S.v7.voiceViz) return;
      Voice._analyser.getByteFrequencyData(Voice._data);
      const gain = S.v7.voiceGain / 100;
      ctx.save(); ctx.strokeStyle = S.v7.voiceColor; ctx.lineWidth = 2; ctx.globalAlpha = 0.7;
      if (S.v7.voiceMode === 'waveform') {
        ctx.beginPath(); const sliceW = w / Voice._data.length;
        for (let i = 0; i < Voice._data.length; i++) { const v = (Voice._data[i] / 255) * gain; const y = h / 2 + (v - 0.5) * h * 0.6; i === 0 ? ctx.moveTo(0, y) : ctx.lineTo(i * sliceW, y); }
        ctx.stroke();
      } else if (S.v7.voiceMode === 'bars') {
        const barW = w / Voice._data.length * 2; ctx.fillStyle = S.v7.voiceColor; ctx.globalAlpha = 0.6;
        for (let i = 0; i < Voice._data.length / 2; i++) { const v = (Voice._data[i] / 255) * gain; ctx.fillRect(i * barW, h - v * h, barW - 1, v * h); }
      } else if (S.v7.voiceMode === 'circle') {
        const cx = w / 2, cy = h / 2, radius = Math.min(w, h) * 0.25, step = Math.PI * 2 / Voice._data.length;
        ctx.beginPath();
        for (let i = 0; i < Voice._data.length; i++) { const v = (Voice._data[i] / 255) * gain; const r = radius + v * radius; const x = cx + Math.cos(i * step) * r; const y = cy + Math.sin(i * step) * r; i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
        ctx.closePath(); ctx.stroke();
      }
      ctx.restore();
    }
  });

  /* ======================= TERRAIN ======================= */
  XO.drawTerrain = function (ctx, w, h, audio) {
    if (!S.v7.terrain || !audio) return;
    const res = S.v7.terrainRes, heightScale = S.v7.terrainHeight / 100;
    const band = audio.bands ? (audio.bands[S.v7.terrainBand] || audio.bands.full) : null;
    const energy = band ? band.norm : 0;
    ctx.save(); ctx.strokeStyle = S.v7.terrainColor; ctx.lineWidth = 1; ctx.globalAlpha = 0.6;
    const rows = Math.floor(res / 2), cols = res, cellW = w / cols, cellH = h / (rows * 2);
    for (let r = 0; r < rows; r++) {
      ctx.beginPath();
      for (let c = 0; c <= cols; c++) {
        const nx = c / cols, ny = r / rows;
        const noise = Math.sin(nx * 8 + performance.now() / 1000) * Math.cos(ny * 6) * energy;
        const ht = noise * heightScale * h * 0.3;
        const x = c * cellW, baseY = h * 0.7 - r * cellH * 0.6, y = baseY - ht;
        c === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
  };

  /* ======================= CROWD SCAN ======================= */
  XO.drawCrowdHeat = function (ctx, w, h, detector) {
    if (!S.v7.crowdScan || !detector || !detector.count) return;
    ctx.save(); ctx.globalAlpha = 0.3;
    const blobs = detector.blobs || [];
    blobs.forEach(b => {
      if (!b) return;
      const grd = ctx.createRadialGradient(b.cx * w, b.cy * h, 0, b.cx * w, b.cy * h, b.size * w * 1.5);
      grd.addColorStop(0, 'rgba(255,43,85,0.6)'); grd.addColorStop(0.5, 'rgba(255,160,0,0.3)'); grd.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grd; ctx.fillRect(0, 0, w, h);
    });
    ctx.restore();
  };

  /* ======================= PERFORMANCE RECORDER ======================= */
  const PerfRec = (XO.perfRecorder = {
    _chunks: [], _recorder: null, recording: false,
    start() {
      const canvas = document.getElementById('view');
      if (!canvas) return;
      try {
        const stream = canvas.captureStream(30);
        const audioEl = document.getElementById('audio');
        if (audioEl && audioEl.captureStream) audioEl.captureStream().getAudioTracks().forEach(t => stream.addTrack(t));
        PerfRec._recorder = new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9' });
        PerfRec._chunks = [];
        PerfRec._recorder.ondataavailable = e => { if (e.data.size > 0) PerfRec._chunks.push(e.data); };
        PerfRec._recorder.onstop = () => {
          const blob = new Blob(PerfRec._chunks, { type: 'video/webm' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a'); a.href = url; a.download = 'XO-LAB-' + Date.now() + '.webm'; a.click();
          URL.revokeObjectURL(url); XO.toast('Recording saved');
        };
        PerfRec._recorder.start(1000); PerfRec.recording = true; XO.toast('Recording started');
      } catch (e) { XO.toast('Recording failed: ' + e.message, true); }
    },
    stop() { if (PerfRec._recorder && PerfRec.recording) { PerfRec._recorder.stop(); PerfRec.recording = false; } }
  });

  /* ======================= COLLAB / PHONE / SET RECORDER ======================= */
  XO.collab = {
    connected: false,
    connect(room) { XO.toast('Collab: room "' + room + '"'); XO.collab.connected = true; XO.toast('Collab mode ready (local)'); },
    disconnect() { XO.collab.connected = false; XO.toast('Disconnected from collab'); },
    sendState() { if (!XO.collab.connected) return; }
  };
  XO.phoneController = {
    active: false, code: '',
    start() { XO.phoneController.code = Math.random().toString(36).substring(2, 8).toUpperCase(); XO.phoneController.active = true; S.v7.phoneCode = XO.phoneController.code; XO.syncKey && XO.syncKey('v7.phoneCode'); XO.toast('Phone code: ' + XO.phoneController.code); },
    stop() { XO.phoneController.active = false; XO.phoneController.code = ''; }
  };
  XO.setRecorder = {
    _snapshots: [], recording: false,
    start() { XO.setRecorder._snapshots = []; XO.setRecorder.recording = true; XO.setRecorder._interval = setInterval(() => { XO.setRecorder._snapshots.push({ t: Date.now(), S: XO.snapshot() }); }, 2000); XO.toast('Set recording started'); },
    stop() { clearInterval(XO.setRecorder._interval); XO.setRecorder.recording = false; XO.toast('Set recorded (' + XO.setRecorder._snapshots.length + ' frames)'); },
    replay() {
      const snaps = XO.setRecorder._snapshots;
      if (!snaps.length) { XO.toast('No set recorded', true); return; }
      let i = 0; const speed = S.v7.setReplaySpeed;
      const step = () => { if (i >= snaps.length) { XO.toast('Replay complete'); return; } XO.applySnapshot(snaps[i].S); XO.syncUI && XO.syncUI(); i++; setTimeout(step, 2000 / speed); };
      XO.toast('Replaying set…'); step();
    }
  };

  /* ================================================================== */
  /* ===================== V8: 50 NEW FEATURES ======================== */
  /* ================================================================== */

  // Shared state for atmospheric particles
  const _atmo = { snow: [], rain: [], smoke: [], fire: [], lasers: [], matrix: [], _inited: {} };

  function initAtmo(type, count, factory) {
    if (_atmo._inited[type] && _atmo[type].length === count) return;
    _atmo[type] = [];
    for (let i = 0; i < count; i++) _atmo[type].push(factory(i, count));
    _atmo._inited[type] = true;
  }

  // Motion trail buffer
  let _trailCanvas = null, _trailCtx = null;

  // Matrix rain columns
  let _matrixCols = [];

  // Spectrogram history buffer
  let _spectroHistory = [];

  // Auto-pilot timer
  let _autoPilotTimer = 0, _autoPilotLast = 0;

  // Beat counter
  let _beatCount = 0, _lastBeatTime = 0;

  // Marquee offset
  let _marqueeX = 0;

  // Animated title state
  let _titleCharIndex = 0, _titleLastTick = 0;

  /* ---------- POST-PROCESSING EFFECTS ---------- */

  const FX = {
    chromaAberr(ctx, w, h, audio) {
      if (!S.v7.chromaAberr) return;
      let amt = S.v7.chromaAmount;
      if (S.v7.chromaBand !== 'off' && audio && audio.bands) {
        const b = audio.bands[S.v7.chromaBand]; if (b) amt *= (1 + b.norm * 3);
      }
      const imgData = ctx.getImageData(0, 0, w, h);
      const d = imgData.data, out = new Uint8ClampedArray(d.length);
      const off = Math.round(amt);
      for (let i = 0; i < d.length; i += 4) {
        const px = (i / 4); const x = px % w;
        const rIdx = (px - off) * 4; const bIdx = (px + off) * 4;
        out[i] = rIdx >= 0 && rIdx < d.length ? d[rIdx] : d[i];
        out[i + 1] = d[i + 1];
        out[i + 2] = bIdx >= 0 && bIdx < d.length ? d[bIdx + 2] : d[i + 2];
        out[i + 3] = d[i + 3];
      }
      imgData.data.set(out);
      ctx.putImageData(imgData, 0, 0);
    },

    vhsEffect(ctx, w, h, now) {
      if (!S.v7.vhsEffect) return;
      const intensity = S.v7.vhsIntensity / 100;
      ctx.save();
      // Scanlines
      ctx.fillStyle = 'rgba(0,0,0,0.15)';
      for (let y = 0; y < h; y += 3) ctx.fillRect(0, y, w, 1);
      // Tracking noise
      if (Math.random() < S.v7.vhsTracking / 100) {
        const noiseY = Math.random() * h;
        const noiseH = 2 + Math.random() * 8;
        ctx.drawImage(ctx.canvas, Math.random() * 10 - 5, noiseY, w, noiseH, 0, noiseY, w, noiseH);
      }
      // Color bleeding
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = 0.03 * intensity;
      ctx.fillStyle = '#f0f'; ctx.fillRect(2, 0, w, h);
      ctx.fillStyle = '#0ff'; ctx.fillRect(-2, 0, w, h);
      ctx.restore();
    },

    crtEffect(ctx, w, h) {
      if (!S.v7.crtEffect) return;
      ctx.save();
      // Scanlines
      if (S.v7.crtScanlines) {
        ctx.fillStyle = 'rgba(0,0,0,0.12)';
        for (let y = 0; y < h; y += 2) ctx.fillRect(0, y, w, 1);
      }
      // Vignette for CRT curve simulation
      const curve = S.v7.crtCurve / 100;
      const grd = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.7);
      grd.addColorStop(0, 'rgba(0,0,0,0)');
      grd.addColorStop(1, `rgba(0,0,0,${curve * 0.7})`);
      ctx.fillStyle = grd; ctx.fillRect(0, 0, w, h);
      ctx.restore();
    },

    filmGrain(ctx, w, h, now) {
      if (!S.v7.filmGrain) return;
      const amount = S.v7.grainAmount / 100;
      ctx.save(); ctx.globalAlpha = amount * 0.3;
      const imgData = ctx.createImageData(w, h);
      const d = imgData.data;
      const seed = (now * S.v7.grainSpeed / 30) | 0;
      for (let i = 0; i < d.length; i += 4) {
        const v = Math.random() * 255;
        d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255;
      }
      ctx.globalCompositeOperation = 'overlay';
      ctx.putImageData(imgData, 0, 0);
      ctx.restore();
    },

    bloomEffect(ctx, w, h) {
      if (!S.v7.bloomEffect) return;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = S.v7.bloomIntensity / 200;
      ctx.filter = `blur(${S.v7.bloomRadius}px) brightness(${S.v7.bloomThreshold / 50})`;
      ctx.drawImage(ctx.canvas, 0, 0);
      ctx.filter = 'none';
      ctx.restore();
    },

    vignetteEffect(ctx, w, h) {
      if (!S.v7.vignetteEffect) return;
      ctx.save();
      const size = S.v7.vignetteSize / 100, soft = S.v7.vignetteSoft / 100;
      const grd = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * size * 0.5, w / 2, h / 2, Math.max(w, h) * 0.7);
      grd.addColorStop(0, 'rgba(0,0,0,0)');
      grd.addColorStop(soft, 'rgba(0,0,0,0)');
      grd.addColorStop(1, 'rgba(0,0,0,0.85)');
      ctx.fillStyle = grd; ctx.fillRect(0, 0, w, h);
      ctx.restore();
    },

    pixelate(ctx, w, h, audio) {
      if (!S.v7.pixelate) return;
      let size = S.v7.pixelSize;
      if (S.v7.pixelBand !== 'off' && audio && audio.bands) {
        const b = audio.bands[S.v7.pixelBand]; if (b) size = Math.max(2, size * (1 + b.norm * 2));
      }
      size = Math.round(size);
      ctx.save(); ctx.imageSmoothingEnabled = false;
      const tempC = document.createElement('canvas');
      const sw = Math.ceil(w / size), sh = Math.ceil(h / size);
      tempC.width = sw; tempC.height = sh;
      const tCtx = tempC.getContext('2d');
      tCtx.drawImage(ctx.canvas, 0, 0, sw, sh);
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(tempC, 0, 0, sw, sh, 0, 0, w, h);
      ctx.restore();
    },

    waveDistort(ctx, w, h, now, audio) {
      if (!S.v7.waveDistort) return;
      let amp = S.v7.waveAmp;
      if (S.v7.waveBand !== 'off' && audio && audio.bands) {
        const b = audio.bands[S.v7.waveBand]; if (b) amp *= (1 + b.norm * 3);
      }
      const freq = S.v7.waveFreq, speed = S.v7.waveSpeed / 10;
      const imgData = ctx.getImageData(0, 0, w, h);
      const tempC = document.createElement('canvas'); tempC.width = w; tempC.height = h;
      const tCtx = tempC.getContext('2d'); tCtx.putImageData(imgData, 0, 0);
      ctx.clearRect(0, 0, w, h);
      for (let y = 0; y < h; y++) {
        const offset = Math.sin(y / freq + now * speed / 1000) * amp;
        ctx.drawImage(tempC, 0, y, w, 1, offset, y, w, 1);
      }
    },

    rgbGlitch(ctx, w, h, now) {
      if (!S.v7.rgbGlitch) return;
      if (Math.random() * 100 > S.v7.glitchRate) return;
      const intensity = S.v7.glitchIntensity;
      ctx.save();
      const sliceH = 5 + Math.random() * 30;
      const sliceY = Math.random() * h;
      const offset = (Math.random() - 0.5) * intensity * 0.5;
      ctx.drawImage(ctx.canvas, 0, sliceY, w, sliceH, offset, sliceY, w, sliceH);
      // Color shift on slice
      ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.3;
      ctx.fillStyle = Math.random() > 0.5 ? '#f00' : '#0ff';
      ctx.fillRect(0, sliceY, w, sliceH);
      ctx.restore();
    },

    edgeGlow(ctx, w, h) {
      if (!S.v7.edgeGlow) return;
      const thr = S.v7.edgeThreshold * 2.55;
      const imgData = ctx.getImageData(0, 0, w, h);
      const d = imgData.data, out = ctx.createImageData(w, h), o = out.data;
      const c = S.v7.edgeColor;
      const cr = parseInt(c.slice(1, 3), 16), cg = parseInt(c.slice(3, 5), 16), cb = parseInt(c.slice(5, 7), 16);
      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = (y * w + x) * 4;
          const left = (y * w + x - 1) * 4, right = (y * w + x + 1) * 4;
          const up = ((y - 1) * w + x) * 4, down = ((y + 1) * w + x) * 4;
          const gx = Math.abs(d[right] - d[left]) + Math.abs(d[right + 1] - d[left + 1]) + Math.abs(d[right + 2] - d[left + 2]);
          const gy = Math.abs(d[down] - d[up]) + Math.abs(d[down + 1] - d[up + 1]) + Math.abs(d[down + 2] - d[up + 2]);
          const edge = Math.min(255, (gx + gy) / 3);
          if (edge > thr) {
            const a = edge / 255;
            o[i] = cr; o[i + 1] = cg; o[i + 2] = cb; o[i + 3] = Math.round(a * 255);
          }
        }
      }
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      ctx.putImageData(out, 0, 0); ctx.restore();
    },

    motionTrail(ctx, w, h) {
      if (!S.v7.motionTrail) return;
      if (!_trailCanvas) { _trailCanvas = document.createElement('canvas'); _trailCtx = _trailCanvas.getContext('2d'); }
      if (_trailCanvas.width !== w || _trailCanvas.height !== h) { _trailCanvas.width = w; _trailCanvas.height = h; }
      _trailCtx.globalAlpha = S.v7.trailFade / 100;
      _trailCtx.drawImage(ctx.canvas, 0, 0);
      ctx.save(); ctx.globalAlpha = S.v7.trailLength / 100; ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(_trailCanvas, 0, 0); ctx.restore();
      _trailCtx.globalAlpha = 1; _trailCtx.drawImage(ctx.canvas, 0, 0);
    },

    radialBlur(ctx, w, h) {
      if (!S.v7.radialBlur) return;
      ctx.save();
      const cx = w * S.v7.radialCenterX / 100, cy = h * S.v7.radialCenterY / 100;
      const amt = S.v7.radialAmount / 100;
      ctx.globalAlpha = 0.15;
      for (let i = 1; i <= 4; i++) {
        const sc = 1 + amt * i * 0.01;
        ctx.save(); ctx.translate(cx, cy); ctx.scale(sc, sc); ctx.translate(-cx, -cy);
        ctx.drawImage(ctx.canvas, 0, 0); ctx.restore();
      }
      ctx.restore();
    }
  };

  /* ---------- AUDIO VISUALIZERS ---------- */

  const AudioViz = {
    _getFreqData(audio) {
      if (!audio || !audio._analyser) return null;
      const a = audio._analyser;
      if (!AudioViz._freqData || AudioViz._freqData.length !== a.frequencyBinCount) {
        AudioViz._freqData = new Uint8Array(a.frequencyBinCount);
      }
      a.getByteFrequencyData(AudioViz._freqData);
      return AudioViz._freqData;
    },

    _getTimeData(audio) {
      if (!audio || !audio._analyser) return null;
      const a = audio._analyser;
      if (!AudioViz._timeData || AudioViz._timeData.length !== a.fftSize) {
        AudioViz._timeData = new Uint8Array(a.fftSize);
      }
      a.getByteTimeDomainData(AudioViz._timeData);
      return AudioViz._timeData;
    },

    spectrumBars(ctx, w, h, audio) {
      if (!S.v7.spectrumBars) return;
      const data = AudioViz._getFreqData(audio);
      if (!data) return;
      const barCount = 64, barW = w / barCount, maxH = h * S.v7.spectrumHeight / 100;
      const step = Math.floor(data.length / barCount);
      ctx.save(); ctx.fillStyle = S.v7.spectrumColor; ctx.globalAlpha = 0.7;
      const isBottom = S.v7.spectrumPos !== 'top';
      for (let i = 0; i < barCount; i++) {
        const v = data[i * step] / 255;
        const bh = v * maxH;
        const y = isBottom ? h - bh : 0;
        ctx.fillRect(i * barW, y, barW - 1, bh);
      }
      ctx.restore();
    },

    waveScope(ctx, w, h, audio) {
      if (!S.v7.waveScope) return;
      const data = AudioViz._getTimeData(audio);
      if (!data) return;
      ctx.save(); ctx.strokeStyle = S.v7.waveScopeColor; ctx.lineWidth = 2; ctx.globalAlpha = 0.8;
      const scopeH = h * S.v7.waveScopeHeight / 100;
      const baseY = S.v7.waveScopePos === 'center' ? h / 2 : (S.v7.waveScopePos === 'top' ? scopeH / 2 : h - scopeH / 2);
      ctx.beginPath();
      const sliceW = w / data.length;
      for (let i = 0; i < data.length; i++) {
        const v = data[i] / 128.0;
        const y = baseY + (v - 1) * scopeH / 2;
        i === 0 ? ctx.moveTo(0, y) : ctx.lineTo(i * sliceW, y);
      }
      ctx.stroke(); ctx.restore();
    },

    circularViz(ctx, w, h, audio) {
      if (!S.v7.circularViz) return;
      const data = AudioViz._getFreqData(audio);
      if (!data) return;
      const cx = w / 2, cy = h / 2, radius = Math.min(w, h) * S.v7.circVizRadius / 100;
      const barCount = 64, step = Math.floor(data.length / barCount);
      ctx.save(); ctx.strokeStyle = S.v7.circVizColor; ctx.lineWidth = 2; ctx.globalAlpha = 0.7;
      if (S.v7.circVizStyle === 'bars') {
        for (let i = 0; i < barCount; i++) {
          const v = data[i * step] / 255;
          const angle = (i / barCount) * Math.PI * 2 - Math.PI / 2;
          const r1 = radius, r2 = radius + v * radius * 0.8;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(angle) * r1, cy + Math.sin(angle) * r1);
          ctx.lineTo(cx + Math.cos(angle) * r2, cy + Math.sin(angle) * r2);
          ctx.stroke();
        }
      } else {
        ctx.beginPath();
        for (let i = 0; i < barCount; i++) {
          const v = data[i * step] / 255;
          const angle = (i / barCount) * Math.PI * 2 - Math.PI / 2;
          const r = radius + v * radius * 0.6;
          const x = cx + Math.cos(angle) * r, y = cy + Math.sin(angle) * r;
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath(); ctx.stroke();
      }
      ctx.restore();
    },

    spectrogramViz(ctx, w, h, audio, now) {
      if (!S.v7.spectrogramViz) return;
      const data = AudioViz._getFreqData(audio);
      if (!data) return;
      // Shift history
      const cols = Math.ceil(w / 2);
      if (_spectroHistory.length > cols) _spectroHistory.shift();
      _spectroHistory.push(Array.from(data.slice(0, 64)));
      ctx.save(); ctx.globalAlpha = 0.6;
      const rowH = h / 64, colW = w / cols;
      for (let x = 0; x < _spectroHistory.length; x++) {
        const col = _spectroHistory[x];
        for (let y = 0; y < col.length; y++) {
          const v = col[y] / 255;
          if (v < 0.05) continue;
          if (S.v7.spectroColors === 'heat') {
            ctx.fillStyle = `hsl(${(1 - v) * 240}, 100%, ${v * 50}%)`;
          } else {
            ctx.fillStyle = `rgba(255,43,214,${v})`;
          }
          ctx.fillRect(x * colW, h - (y + 1) * rowH, colW, rowH);
        }
      }
      ctx.restore();
    },

    bassPulse(ctx, w, h, audio) {
      if (!S.v7.bassPulse || !audio || !audio.bands) return;
      const bass = audio.bands.bass; if (!bass) return;
      const amt = S.v7.bassPulseAmt / 100 * bass.norm;
      if (amt < 0.01) return;
      const sc = 1 + amt * 0.1;
      ctx.save(); ctx.translate(w / 2, h / 2); ctx.scale(sc, sc); ctx.translate(-w / 2, -h / 2);
      ctx.drawImage(ctx.canvas, 0, 0); ctx.restore();
    },

    audioTrail(ctx, w, h, audio, now) {
      if (!S.v7.audioTrail || !audio || !audio.bands) return;
      const energy = audio.bands.full ? audio.bands.full.norm : 0;
      ctx.save(); ctx.strokeStyle = S.v7.audioTrailColor; ctx.lineWidth = 2; ctx.globalAlpha = 0.5;
      const y = h - 30;
      const x = (now * S.v7.audioTrailSpeed / 500) % w;
      ctx.beginPath(); ctx.arc(x, y - energy * 50, 2, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
  };

  /* ---------- MOTION EFFECTS ---------- */

  const Motion = {
    autoZoom(ctx, w, h, now, audio) {
      if (!S.v7.autoZoom) return;
      let amt = S.v7.autoZoomAmt / 100;
      if (S.v7.autoZoomBand !== 'off' && audio && audio.bands) {
        const b = audio.bands[S.v7.autoZoomBand]; if (b) amt *= (1 + b.norm * 2);
      }
      const sc = 1 + Math.sin(now * S.v7.autoZoomSpeed / 5000) * amt * 0.05;
      ctx.save(); ctx.translate(w / 2, h / 2); ctx.scale(sc, sc); ctx.translate(-w / 2, -h / 2);
      ctx.drawImage(ctx.canvas, 0, 0); ctx.restore();
    },

    screenRotate(ctx, w, h, now, audio) {
      if (!S.v7.screenRotate) return;
      let speed = S.v7.rotateSpeed / 100;
      if (S.v7.rotateBand !== 'off' && audio && audio.bands) {
        const b = audio.bands[S.v7.rotateBand]; if (b) speed *= (1 + b.norm);
      }
      const angle = now * speed / 2000;
      const sc = 1.2; // scale up to avoid black corners
      ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate(angle); ctx.scale(sc, sc); ctx.translate(-w / 2, -h / 2);
      ctx.drawImage(ctx.canvas, 0, 0); ctx.restore();
    },

    screenShake(ctx, w, h, audio) {
      if (!S.v7.screenShake || !audio || !audio.bands) return;
      const band = audio.bands[S.v7.shakeBand]; if (!band) return;
      if (band.norm * 100 < S.v7.shakeThr) return;
      const int = S.v7.shakeIntensity;
      const dx = (Math.random() - 0.5) * int, dy = (Math.random() - 0.5) * int;
      ctx.save(); ctx.translate(dx, dy); ctx.drawImage(ctx.canvas, 0, 0); ctx.restore();
    },

    tunnelZoom(ctx, w, h, now, audio) {
      if (!S.v7.tunnelZoom) return;
      let speed = S.v7.tunnelSpeed / 100;
      if (S.v7.tunnelBand !== 'off' && audio && audio.bands) {
        const b = audio.bands[S.v7.tunnelBand]; if (b) speed *= (1 + b.norm * 2);
      }
      ctx.save();
      ctx.globalAlpha = 0.3;
      const rings = 8;
      for (let i = rings; i > 0; i--) {
        const sc = 1 + (i / rings) * speed * 0.3;
        const alpha = 1 - i / rings;
        ctx.globalAlpha = alpha * 0.1;
        ctx.save(); ctx.translate(w / 2, h / 2); ctx.scale(sc, sc); ctx.translate(-w / 2, -h / 2);
        ctx.drawImage(ctx.canvas, 0, 0); ctx.restore();
      }
      ctx.restore();
    },

    spiralOverlay(ctx, w, h, now) {
      if (!S.v7.spiralOverlay) return;
      ctx.save(); ctx.strokeStyle = S.v7.spiralColor; ctx.lineWidth = 1.5; ctx.globalAlpha = 0.4;
      const cx = w / 2, cy = h / 2, arms = S.v7.spiralArms;
      const t = now * S.v7.spiralSpeed / 5000;
      for (let a = 0; a < arms; a++) {
        ctx.beginPath();
        const baseAngle = (a / arms) * Math.PI * 2;
        for (let i = 0; i < 100; i++) {
          const angle = baseAngle + t + i * 0.15;
          const r = i * Math.min(w, h) / 200;
          const x = cx + Math.cos(angle) * r, y = cy + Math.sin(angle) * r;
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    },

    bounceMotion(ctx, w, h, now) {
      if (!S.v7.bounceMotion) return;
      const t = now * S.v7.bounceSpeed / 3000;
      const dy = Math.abs(Math.sin(t)) * S.v7.bounceAmt;
      ctx.save(); ctx.translate(0, dy); ctx.drawImage(ctx.canvas, 0, 0); ctx.restore();
    }
  };

  /* ---------- TEXT & OVERLAY EFFECTS ---------- */

  const TextFX = {
    textOverlay(ctx, w, h) {
      if (!S.v7.textOverlay) return;
      ctx.save();
      ctx.globalAlpha = S.v7.textOpacity / 100;
      ctx.fillStyle = S.v7.textColor;
      ctx.font = `bold ${S.v7.textSize}px ${S.v7.textFont}`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      let x = w / 2, y = h / 2;
      if (S.v7.textPos === 'top') y = S.v7.textSize + 10;
      else if (S.v7.textPos === 'bottom') y = h - S.v7.textSize - 10;
      ctx.fillText(S.v7.textContent, x, y);
      ctx.restore();
    },

    marqueeText(ctx, w, h, now) {
      if (!S.v7.marqueeText) return;
      ctx.save();
      ctx.fillStyle = S.v7.marqueeColor;
      ctx.font = `bold ${S.v7.marqueeSize}px sans-serif`;
      ctx.textBaseline = 'middle';
      const textW = ctx.measureText(S.v7.marqueeContent).width;
      _marqueeX -= S.v7.marqueeSpeed / 10;
      if (_marqueeX < -textW) _marqueeX = w;
      ctx.fillText(S.v7.marqueeContent, _marqueeX, h - S.v7.marqueeSize - 10);
      ctx.restore();
    },

    clockDisplay(ctx, w, h) {
      if (!S.v7.clockDisplay) return;
      ctx.save();
      ctx.fillStyle = S.v7.clockColor;
      ctx.font = 'bold 24px "SF Mono", monospace';
      const d = new Date();
      const time = S.v7.clockFormat === '12h'
        ? d.toLocaleTimeString('en-US', { hour12: true })
        : d.toLocaleTimeString('en-US', { hour12: false });
      const pos = S.v7.clockPos;
      ctx.textBaseline = 'top';
      if (pos === 'top-right') { ctx.textAlign = 'right'; ctx.fillText(time, w - 15, 15); }
      else if (pos === 'top-left') { ctx.textAlign = 'left'; ctx.fillText(time, 15, 15); }
      else if (pos === 'bottom-right') { ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; ctx.fillText(time, w - 15, h - 15); }
      else { ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillText(time, 15, h - 15); }
      ctx.restore();
    },

    countdown(ctx, w, h, now) {
      if (!S.v7.countdown || !S.v7.countdownTarget) return;
      const target = new Date(S.v7.countdownTarget).getTime();
      if (isNaN(target)) return;
      const diff = Math.max(0, target - Date.now());
      const hrs = Math.floor(diff / 3600000), mins = Math.floor((diff % 3600000) / 60000), secs = Math.floor((diff % 60000) / 1000);
      const text = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      ctx.save();
      ctx.fillStyle = S.v7.countdownColor;
      ctx.font = `bold ${S.v7.countdownSize}px "SF Mono", monospace`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, w / 2, h / 2);
      if (diff === 0) { ctx.fillStyle = '#fff'; ctx.font = 'bold 36px sans-serif'; ctx.fillText('GO!', w / 2, h / 2 + S.v7.countdownSize); }
      ctx.restore();
    },

    logoWatermark(ctx, w, h) {
      if (!S.v7.logoWatermark) return;
      ctx.save();
      ctx.globalAlpha = S.v7.watermarkOpacity / 100;
      ctx.fillStyle = '#fff';
      const size = Math.min(w, h) * S.v7.watermarkSize / 100;
      ctx.font = `bold ${size}px sans-serif`;
      const pos = S.v7.watermarkPos;
      if (pos === 'bottom-right') { ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; ctx.fillText('XO', w - 15, h - 15); }
      else if (pos === 'bottom-left') { ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillText('XO', 15, h - 15); }
      else if (pos === 'top-right') { ctx.textAlign = 'right'; ctx.textBaseline = 'top'; ctx.fillText('XO', w - 15, 15); }
      else { ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText('XO', 15, 15); }
      ctx.restore();
    },

    beatCounter(ctx, w, h, audio, now) {
      if (!S.v7.beatCounter || !audio || !audio.bands) return;
      const bass = audio.bands.bass;
      if (bass && bass.hit && now - _lastBeatTime > 200) { _beatCount++; _lastBeatTime = now; }
      ctx.save();
      ctx.fillStyle = S.v7.beatCounterColor;
      ctx.font = `bold ${S.v7.beatCounterSize}px "SF Mono", monospace`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.globalAlpha = 0.6;
      ctx.fillText(String(_beatCount), w / 2, h / 2);
      ctx.restore();
    },

    matrixRain(ctx, w, h, now) {
      if (!S.v7.matrixRain) return;
      const cols = Math.ceil(w / 14);
      if (_matrixCols.length !== cols) {
        _matrixCols = [];
        for (let i = 0; i < cols; i++) _matrixCols.push({ y: Math.random() * h, speed: 2 + Math.random() * 4 });
      }
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.05)'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = S.v7.matrixColor;
      ctx.font = '12px monospace';
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコ0123456789@#$%&';
      _matrixCols.forEach((col, i) => {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.globalAlpha = 0.7 + Math.random() * 0.3;
        ctx.fillText(ch, i * 14, col.y);
        col.y += col.speed * S.v7.matrixSpeed / 15;
        if (col.y > h) col.y = -20;
      });
      ctx.restore();
    },

    animTitle(ctx, w, h, now) {
      if (!S.v7.animTitle) return;
      const text = S.v7.titleText;
      ctx.save();
      ctx.fillStyle = S.v7.titleColor;
      ctx.font = `bold ${S.v7.titleSize}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      if (S.v7.titleStyle === 'typewriter') {
        if (now - _titleLastTick > 100) { _titleCharIndex = (_titleCharIndex + 1) % (text.length + 10); _titleLastTick = now; }
        ctx.fillText(text.substring(0, Math.min(_titleCharIndex, text.length)), w / 2, 60);
      } else if (S.v7.titleStyle === 'pulse') {
        ctx.globalAlpha = 0.5 + Math.sin(now / 500) * 0.5;
        ctx.fillText(text, w / 2, 60);
      } else if (S.v7.titleStyle === 'bounce') {
        const y = 60 + Math.sin(now / 300) * 20;
        ctx.fillText(text, w / 2, y);
      } else {
        ctx.fillText(text, w / 2, 60);
      }
      ctx.restore();
    }
  };

  /* ---------- COLOR GRADING ---------- */

  const ColorGrade = {
    apply(ctx, w, h, now) {
      let needsProcess = false;
      if (S.v7.colorCycle || S.v7.colorTemp !== 50 || S.v7.saturation !== 100 || S.v7.brightness !== 100 || S.v7.contrast !== 100) needsProcess = true;
      if (!needsProcess && !S.v7.duotoneOverlay && !S.v7.gradOverlay) return;

      // CSS filter approach for brightness/contrast/saturation
      if (S.v7.brightness !== 100 || S.v7.contrast !== 100 || S.v7.saturation !== 100) {
        ctx.save();
        ctx.filter = `brightness(${S.v7.brightness}%) contrast(${S.v7.contrast}%) saturate(${S.v7.saturation}%)`;
        ctx.drawImage(ctx.canvas, 0, 0);
        ctx.filter = 'none';
        ctx.restore();
      }

      // Color temperature (warm/cool overlay)
      if (S.v7.colorTemp !== 50) {
        ctx.save();
        ctx.globalCompositeOperation = 'overlay';
        const warmth = (S.v7.colorTemp - 50) / 50; // -1 to 1
        if (warmth > 0) {
          ctx.globalAlpha = warmth * 0.15;
          ctx.fillStyle = '#ff8800'; ctx.fillRect(0, 0, w, h);
        } else {
          ctx.globalAlpha = Math.abs(warmth) * 0.15;
          ctx.fillStyle = '#0066ff'; ctx.fillRect(0, 0, w, h);
        }
        ctx.restore();
      }

      // Color cycle (hue rotation)
      if (S.v7.colorCycle) {
        ctx.save();
        const hue = (now * S.v7.cycleSpeed / 100) % 360;
        ctx.filter = `hue-rotate(${hue}deg)`;
        ctx.drawImage(ctx.canvas, 0, 0);
        ctx.filter = 'none';
        ctx.restore();
      }

      // Duotone overlay
      if (S.v7.duotoneOverlay) {
        ctx.save();
        ctx.globalCompositeOperation = 'overlay';
        ctx.globalAlpha = S.v7.duotoneBlend / 100;
        const grd = ctx.createLinearGradient(0, 0, 0, h);
        grd.addColorStop(0, S.v7.duotoneA);
        grd.addColorStop(1, S.v7.duotoneB);
        ctx.fillStyle = grd; ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }

      // Gradient overlay
      if (S.v7.gradOverlay) {
        ctx.save();
        ctx.globalCompositeOperation = 'overlay';
        ctx.globalAlpha = S.v7.gradBlend / 100;
        let angle = S.v7.gradAngle;
        if (S.v7.gradAnimate) angle = (angle + now / 50) % 360;
        const rad = angle * Math.PI / 180;
        const x2 = w / 2 + Math.cos(rad) * w, y2 = h / 2 + Math.sin(rad) * h;
        const grd = ctx.createLinearGradient(w / 2 - Math.cos(rad) * w, h / 2 - Math.sin(rad) * h, x2, y2);
        grd.addColorStop(0, S.v7.gradColor1); grd.addColorStop(1, S.v7.gradColor2);
        ctx.fillStyle = grd; ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }
    }
  };

  /* ---------- ATMOSPHERIC EFFECTS ---------- */

  const Atmosphere = {
    snow(ctx, w, h, now) {
      if (!S.v7.snowParticles) return;
      initAtmo('snow', S.v7.snowCount, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: 1 + Math.random() * S.v7.snowSize, speed: 0.5 + Math.random() * 2, drift: Math.random() * 0.5
      }));
      ctx.save(); ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.7;
      _atmo.snow.forEach(p => {
        p.y += p.speed * S.v7.snowSpeed / 30;
        p.x += Math.sin(now / 2000 + p.drift * 10) * 0.5;
        if (p.y > h) { p.y = -5; p.x = Math.random() * w; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      });
      ctx.restore();
    },

    rain(ctx, w, h) {
      if (!S.v7.rainEffect) return;
      initAtmo('rain', S.v7.rainCount, () => ({
        x: Math.random() * w, y: Math.random() * h, len: 10 + Math.random() * 20, speed: 5 + Math.random() * 10
      }));
      ctx.save(); ctx.strokeStyle = 'rgba(150,200,255,0.4)'; ctx.lineWidth = 1;
      const angle = S.v7.rainAngle * Math.PI / 180;
      _atmo.rain.forEach(p => {
        p.y += p.speed * S.v7.rainSpeed / 30;
        p.x += Math.sin(angle) * p.speed * 0.5;
        if (p.y > h) { p.y = -p.len; p.x = Math.random() * w; }
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x + Math.sin(angle) * p.len, p.y + p.len);
        ctx.stroke();
      });
      ctx.restore();
    },

    smokeFog(ctx, w, h, now) {
      if (!S.v7.smokeFog) return;
      ctx.save();
      ctx.globalAlpha = S.v7.smokeOpacity / 100;
      const y = h * 0.5 + Math.sin(now * S.v7.smokeSpeed / 10000) * h * 0.1;
      const grd = ctx.createLinearGradient(0, y - h * 0.3, 0, y + h * 0.3);
      grd.addColorStop(0, 'rgba(0,0,0,0)');
      grd.addColorStop(0.5, S.v7.smokeColor + '44');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grd; ctx.fillRect(0, 0, w, h);
      ctx.restore();
    },

    lightningFlash(ctx, w, h, audio) {
      if (!S.v7.lightningFlash) return;
      let trigger = Math.random() * 100 < S.v7.lightningRate / 10;
      if (S.v7.lightningBand !== 'off' && audio && audio.bands) {
        const b = audio.bands[S.v7.lightningBand];
        if (b && b.hit) trigger = true;
      }
      if (!trigger) return;
      ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fillRect(0, 0, w, h);
      // Draw bolt
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.globalAlpha = 0.9;
      ctx.beginPath();
      let x = w * 0.3 + Math.random() * w * 0.4, y = 0;
      ctx.moveTo(x, y);
      for (let i = 0; i < 8; i++) {
        x += (Math.random() - 0.5) * 60; y += h / 8;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    },

    fireOverlay(ctx, w, h, now) {
      if (!S.v7.fireOverlay) return;
      ctx.save();
      const int = S.v7.fireIntensity / 100;
      const grd = ctx.createLinearGradient(0, h, 0, h * 0.5);
      grd.addColorStop(0, S.v7.fireColor + 'cc');
      grd.addColorStop(0.3, S.v7.fireColor + '66');
      grd.addColorStop(0.6, 'rgba(255,100,0,0.1)');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = int * 0.4;
      ctx.fillStyle = grd; ctx.fillRect(0, 0, w, h);
      // Flickering particles
      ctx.globalAlpha = int * 0.6;
      for (let i = 0; i < 20; i++) {
        const fx = Math.random() * w, fy = h - Math.random() * h * 0.4;
        const fr = 2 + Math.random() * 4;
        ctx.fillStyle = `hsl(${20 + Math.random() * 20}, 100%, ${50 + Math.random() * 30}%)`;
        ctx.beginPath(); ctx.arc(fx, fy, fr, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    },

    laserBeams(ctx, w, h, now, audio) {
      if (!S.v7.laserBeams) return;
      let fire = true;
      if (S.v7.laserBand !== 'off' && audio && audio.bands) {
        const b = audio.bands[S.v7.laserBand];
        fire = b ? b.norm > 0.3 : false;
      }
      if (!fire) return;
      ctx.save(); ctx.strokeStyle = S.v7.laserColor; ctx.lineWidth = 2; ctx.globalAlpha = 0.6;
      ctx.shadowColor = S.v7.laserColor; ctx.shadowBlur = 10;
      const count = S.v7.laserCount;
      const t = now * S.v7.laserSpeed / 3000;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI - Math.PI / 2 + Math.sin(t + i) * 0.3;
        ctx.beginPath();
        ctx.moveTo(w / 2, 0);
        ctx.lineTo(w / 2 + Math.cos(angle) * w, Math.sin(angle) * h * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  };

  /* ---------- UTILITY FEATURES ---------- */

  const Utility = {
    freezeFrame: false,
    _lastFrameData: null,

    applyFreezeFrame(ctx, w, h) {
      if (!S.v7.freezeFrame) {
        Utility._lastFrameData = null;
        return false;
      }
      if (!Utility._lastFrameData) {
        Utility._lastFrameData = ctx.getImageData(0, 0, w, h);
      }
      ctx.putImageData(Utility._lastFrameData, 0, 0);
      return true;
    },

    screenshot() {
      const canvas = document.getElementById('view');
      if (!canvas) return;
      canvas.toBlob(blob => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'XO-LAB-' + Date.now() + '.png'; a.click();
        URL.revokeObjectURL(url);
        XO.toast('Screenshot saved');
      }, 'image/png');
    },

    autoPilot(now) {
      if (!S.v7.autoPilot) return;
      if (now - _autoPilotLast > S.v7.autoPilotInterval * 1000) {
        _autoPilotLast = now;
        // Randomize some visual settings
        const keys = ['v7.mirror', 'v7.chromaAberr', 'v7.vhsEffect', 'v7.filmGrain', 'v7.vignetteEffect', 'v7.pixelate', 'v7.waveDistort', 'v7.rgbGlitch', 'v7.motionTrail', 'v7.spiralOverlay', 'v7.snowParticles', 'v7.laserBeams'];
        // Turn off all, then enable 1-3 random ones
        keys.forEach(k => { const parts = k.split('.'); S[parts[0]][parts[1]] = false; });
        const count = 1 + Math.floor(Math.random() * 3);
        for (let i = 0; i < count; i++) {
          const k = keys[Math.floor(Math.random() * keys.length)];
          const parts = k.split('.'); S[parts[0]][parts[1]] = true;
        }
        XO.toast('Auto-pilot: scene change');
        XO.syncUI && XO.syncUI();
      }
    }
  };

  /* ======================= V7 SETTINGS HOOK ======================= */
  XO._v7OnSetting = function (k, v) {
    if (k === 'hand.on') { v ? Hand.start() : Hand.stop(); }
    else if (k === 'v7.voiceViz') { v ? Voice.start() : Voice.stop(); }
    else if (k === 'v7.particles') { if (v) Particles.init(S.v7.particleCount); else Particles._active = false; }
    else if (k === 'v7.perfRec') { v ? PerfRec.start() : PerfRec.stop(); }
    else if (k === 'v7.collab') { v ? XO.collab.connect(S.v7.collabRoom || 'default') : XO.collab.disconnect(); }
    else if (k === 'v7.phoneCtrl') { v ? XO.phoneController.start() : XO.phoneController.stop(); }
    else if (k === 'v7.setRec') { v ? XO.setRecorder.start() : XO.setRecorder.stop(); }
    else if (k === 'v7.freezeFrame') { if (!v) Utility._lastFrameData = null; }
    // Screenshot button action
    else if (k === 'v7.screenshot') { Utility.screenshot(); }
  };

  /* ======================= V7+V8 RENDER INJECTION ======================= */
  XO._v7PostRender = function (now, dt) {
    const canvas = document.getElementById('view');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const A = XO.audio;

    // Global speed modifier
    const speedMod = S.v7.globalSpeed / 100;
    const adjNow = now * speedMod;
    const adjDt = dt * speedMod;

    // Slow motion
    if (S.v7.slowMo) {
      // Skip frames to simulate slow-mo
      if (Math.random() * 100 > S.v7.slowMoSpeed) return;
    }

    // Freeze frame
    if (Utility.applyFreezeFrame(ctx, W, H)) return;

    // === Original V7 overlays ===
    if (S.v7.mirror) XO.mirrorDraw(ctx, W, H);
    if (S.v7.particles) { Particles.update(adjDt, A); Particles.draw(ctx, W, H); }
    if (S.v7.terrain) XO.drawTerrain(ctx, W, H, A);
    if (S.v7.voiceViz && Voice.active) Voice.draw(ctx, W, H);
    if (S.v7.crowdScan) XO.drawCrowdHeat(ctx, W, H, XO.detector);
    if (S.v7.dropDetect) Drop.update(adjNow, A);

    // === V8: Motion effects (apply before post-processing) ===
    Motion.autoZoom(ctx, W, H, adjNow, A);
    Motion.screenRotate(ctx, W, H, adjNow, A);
    Motion.screenShake(ctx, W, H, A);
    Motion.tunnelZoom(ctx, W, H, adjNow, A);
    Motion.bounceMotion(ctx, W, H, adjNow);

    // === V8: Post-processing ===
    FX.motionTrail(ctx, W, H);
    FX.chromaAberr(ctx, W, H, A);
    FX.waveDistort(ctx, W, H, adjNow, A);
    FX.pixelate(ctx, W, H, A);
    FX.rgbGlitch(ctx, W, H, adjNow);
    FX.edgeGlow(ctx, W, H);
    FX.bloomEffect(ctx, W, H);
    FX.vignetteEffect(ctx, W, H);
    FX.vhsEffect(ctx, W, H, adjNow);
    FX.crtEffect(ctx, W, H);
    FX.filmGrain(ctx, W, H, adjNow);
    FX.radialBlur(ctx, W, H);
    AudioViz.bassPulse(ctx, W, H, A);

    // === V8: Color grading ===
    ColorGrade.apply(ctx, W, H, adjNow);

    // === V8: Audio visualizers ===
    AudioViz.spectrumBars(ctx, W, H, A);
    AudioViz.waveScope(ctx, W, H, A);
    AudioViz.circularViz(ctx, W, H, A);
    AudioViz.spectrogramViz(ctx, W, H, A, adjNow);
    AudioViz.audioTrail(ctx, W, H, A, adjNow);

    // === V8: Atmospheric ===
    Atmosphere.snow(ctx, W, H, adjNow);
    Atmosphere.rain(ctx, W, H);
    Atmosphere.smokeFog(ctx, W, H, adjNow);
    Atmosphere.lightningFlash(ctx, W, H, A);
    Atmosphere.fireOverlay(ctx, W, H, adjNow);
    Atmosphere.laserBeams(ctx, W, H, adjNow, A);

    // === V8: Text overlays ===
    TextFX.matrixRain(ctx, W, H, adjNow);
    Motion.spiralOverlay(ctx, W, H, adjNow);
    TextFX.textOverlay(ctx, W, H);
    TextFX.marqueeText(ctx, W, H, adjNow);
    TextFX.animTitle(ctx, W, H, adjNow);
    TextFX.clockDisplay(ctx, W, H);
    TextFX.countdown(ctx, W, H, adjNow);
    TextFX.logoWatermark(ctx, W, H);
    TextFX.beatCounter(ctx, W, H, A, adjNow);

    // === Hand tracking overlay ===
    if (S.hand.on) {
      if (Hand._video && Hand._video.readyState >= 2) {
        ctx.save();
        ctx.globalAlpha = S.hand.camOpacity != null ? S.hand.camOpacity / 100 : 0.35;
        ctx.translate(W, 0); ctx.scale(-1, 1);
        ctx.drawImage(Hand._video, 0, 0, W, H);
        ctx.restore();
      }
      Hand.drawSkeleton(ctx, W, H);
    }

    // === HUD (always last) ===
    if (S.v7.hudOverlay) XO.drawHudOverlay(ctx, W, H, adjNow);

    // === Utility ===
    Utility.autoPilot(now);
  };
})();

/* XO LAB V8 — panel schema. Every control is data; ui.js builds and binds it. */
(function () {
  'use strict';
  const XO = window.XO;
  const BANDS = [['off', 'OFF'], ['bass', 'BASS'], ['mid', 'MID'], ['high', 'HIGH'], ['full', 'FULL'], ['custom', 'CUSTOM']];
  const BANDS_ON = BANDS.slice(1);
  const r = (k, label, min, max, step, fmt, extra) => Object.assign({ type: 'range', k, label, min, max, step, fmt }, extra || {});
  const t = (k, label, extra) => Object.assign({ type: 'toggle', k, label }, extra || {});
  const seg = (k, label, options, extra) => Object.assign({ type: 'seg', k, label, options }, extra || {});
  const sel = (k, label, options, extra) => Object.assign({ type: 'select', k, label, options }, extra || {});
  const c = (k, label, extra) => Object.assign({ type: 'color', k, label }, extra || {});

  const METAL = 'model.material=mchrome|brushed|mercury';
  const MOTION_CONTROLS = [
    t('model.spin', 'Auto spin'), seg('model.spinAxis', 'Spin axis', [['y', 'Y'], ['x', 'X'], ['z', 'Z'], ['xy', 'X+Y']], { show: 'model.spin' }),
    seg('model.spinDir', 'Direction', [['cw', '↻ CW'], ['ccw', '↺ CCW']], { show: 'model.spin' }), r('model.spinSpeed', 'Spin speed', 0, 100, 1, '%', { show: 'model.spin' }),
    sel('model.spinBand', 'Spin speeds up on', BANDS, { show: 'model.spin' }),
  ];
  (XO.look3d ? XO.look3d.MOTIONS : []).forEach(([id, label, kind]) => {
    const k = 'model.m' + id;
    MOTION_CONTROLS.push(t(k, label));
    MOTION_CONTROLS.push(r(k + 'Amt', 'Amount', 0, 100, 1, '%', { show: k }));
    MOTION_CONTROLS.push(r(k + 'Spd', kind === 'hit' ? 'Snap-back speed' : 'Speed', 0, 100, 1, '%', { show: k }));
    MOTION_CONTROLS.push(sel(k + 'Band', kind === 'hit' ? 'Fires on' : 'Audio drive', kind === 'hit' ? BANDS_ON : BANDS, { show: k }));
    if (id === 'Orbit') MOTION_CONTROLS.push(seg('model.orbitPath', 'Path', [['circle', 'CIRCLE'], ['eight', 'FIGURE 8']], { show: k }));
  });
  MOTION_CONTROLS.push(t('model.inertia', 'Drag keeps gliding (inertia)', { adv: true }));

  XO.SCHEMA = [
    /* ============ 01 MEDIA ============ */
    {
      id: 'media', tab: 'Media', title: 'MEDIA', sub: '01 / INPUT',
      icon: '<rect x="3.5" y="3.5" width="17" height="17" rx="2"/><path d="M12 8v8M8 12h8"/>',
      sections: [
        { title: 'Input', custom: 'mediaInputs', controls: [r('media.volume', 'Track volume', 0, 100, 1, '%')] },
        { title: 'Project', custom: 'project', controls: [] },
        {
          title: 'Audio monitor', custom: 'audioMonitor', controls: [
            r('audio.thrBass', 'Bass hit threshold', 5, 100, 1, '%'), r('audio.thrMid', 'Mid hit threshold', 5, 100, 1, '%'), r('audio.thrHigh', 'High hit threshold', 5, 100, 1, '%'),
            seg('audio.bpmMode', 'Tempo source', [['auto', 'AUTO BPM'], ['tap', 'TAP'], ['manual', 'MANUAL']]),
            r('audio.bpm', 'Manual BPM', 60, 200, 0.5, '', { show: 'audio.bpmMode=manual|tap' }),
            r('audio.cooldown', 'Hit cooldown', 40, 600, 10, 'ms', { adv: true }), r('audio.thrFull', 'Full / custom threshold', 5, 100, 1, '%', { adv: true }),
            r('audio.customLo', 'Custom band low', 20, 8000, 10, 'Hz', { adv: true }), r('audio.customHi', 'Custom band high', 40, 16000, 10, 'Hz', { adv: true }),
          ],
        },
        {
          title: 'Placement', controls: [
            seg('media.fit', 'Fit', [['fill', 'FILL'], ['fit', 'FIT'], ['stretch', 'STRETCH']]),
            r('media.zoom', 'Zoom', 50, 300, 1, '%'), r('media.posX', 'Position X', -100, 100, 1, ''), r('media.posY', 'Position Y', -100, 100, 1, ''),
            seg('media.imgMax', 'Image size limit', [['2048', '2048'], ['4096', '4096'], ['original', 'ORIGINAL']], { adv: true }),
          ],
        },
        {
          title: 'Background', colorGroup: 'bg', controls: [
            seg('bg.mode', 'Mode', [['solid', 'SOLID'], ['gradient', 'GRADIENT'], ['image', 'IMAGE'], ['blur', 'BLUR FILL']]),
            c('bg.color', 'Colour', { show: 'bg.mode=solid' }),
            seg('bg.gType', 'Gradient', [['linear', 'LINEAR'], ['radial', 'RADIAL']], { show: 'bg.mode=gradient' }),
            seg('bg.gStops', 'Stops', [['2', '2'], ['3', '3']], { show: 'bg.mode=gradient' }),
            r('bg.gAngle', 'Angle', 0, 360, 1, '°', { show: 'bg.mode=gradient' }),
            c('bg.g1', 'Stop 1', { show: 'bg.mode=gradient' }), c('bg.g2', 'Stop 2', { show: 'bg.mode=gradient' }), c('bg.g3', 'Stop 3', { show: 'bg.mode=gradient' }),
            { type: 'custom', name: 'bgImage', show: 'bg.mode=image' },
            seg('bg.imgFit', 'Image fit', [['fill', 'FILL'], ['fit', 'FIT']], { show: 'bg.mode=image' }),
            r('bg.blur', 'Blur', 0, 100, 1, '%', { show: 'bg.mode=blur' }), r('bg.darken', 'Darken', 0, 100, 1, '%', { show: 'bg.mode=blur' }),
            t('bg.filterBg', 'Apply filters to background too'),
          ],
        },
      ],
    },

    /* ============ 02 3D ============ */
    {
      id: 'model', tab: '3D', title: '3D OBJECT', sub: '02 / MODEL',
      icon: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
      sections: [
        { title: 'Model', custom: 'animation', controls: [r('model.speed', 'Animation speed', 25, 200, 1, '%'), { type: 'hint', text: 'GLB · glTF (+ .bin / textures) · OBJ (+ .mtl / textures) · FBX · STL · PLY · DAE. Select a model together with its sidecar files. Drag to rotate (it keeps gliding), pinch or scroll to zoom, double-tap to reset.' }] },
        { title: 'Motion', custom: 'motionPresets', controls: MOTION_CONTROLS },
        {
          title: 'Wireframe', colorGroup: 'model', controls: [
            sel('model.wire', 'Mode', [['off', 'Off'], ['wire', 'Wireframe only'], ['over', 'Wireframe over solid'], ['edges', 'Edges only'], ['points', 'Points']]),
            r('model.wireThick', 'Line thickness', 1, 8, 0.5, 'px', { show: 'model.wire=wire|over|edges' }),
            r('model.wireOpacity', 'Opacity', 5, 100, 1, '%', { show: '!model.wire=off' }),
            r('model.wireGlow', 'Glow', 0, 100, 1, '%', { show: 'model.wire=wire|over|edges' }),
            r('model.edgeAngle', 'Edge angle', 1, 90, 1, '°', { show: 'model.wire=edges' }),
            r('model.pointSize', 'Point size', 1, 12, 0.5, 'px', { show: 'model.wire=points' }),
            c('model.cWire', 'Line colour', { show: '!model.wire=off' }),
            sel('model.wireBand', 'Reacts to', BANDS, { show: '!model.wire=off' }),
            r('model.wireAmt', 'Audio amount', 0, 100, 1, '%', { show: '!model.wire=off' }),
          ],
        },
        {
          title: 'Material', colorGroup: 'model', controls: [
            sel('model.material', 'Material', [['original', 'Original'], ['solid', 'Solid colour'], ['matte', 'Matte'], ['chrome', 'Chrome (fast)'], ['mchrome', 'Chrome — real reflections'], ['brushed', 'Brushed metal'], ['mercury', 'Liquid mercury (flowing)'], ['unlit', 'Unlit flat']]),
            c('model.cSolid', 'Colour / tint', { show: '!model.material=original' }),
            sel('model.env', 'Reflections', [['studio', 'Studio softboxes'], ['neon', 'Neon tubes'], ['club', 'Dark club'], ['sunset', 'Sunset']], { show: METAL }),
            r('model.envInt', 'Reflection strength', 0, 100, 1, '%', { show: METAL }), r('model.metal', 'Metalness', 0, 100, 1, '%', { show: METAL }), r('model.rough', 'Roughness', 0, 100, 1, '%', { show: METAL }),
            t('model.smooth', 'Smooth shading (hide facets)', { show: 'model.material=mchrome|brushed' }),
            r('model.clearcoat', 'Clear coat', 0, 100, 1, '%', { show: METAL }), t('model.irid', 'Oil-slick shimmer (iridescence)', { show: METAL }),
            r('model.rim', 'Rim glow', 0, 100, 1, '%', { show: METAL }), c('model.cRim', 'Rim colour', { show: METAL }),
            r('model.flowSpeed', 'Flow speed', 0, 100, 1, '%', { show: 'model.material=mercury' }), r('model.flowScale', 'Flow scale', 0, 100, 1, '%', { show: 'model.material=mercury' }),
            r('model.wave', 'Wave height', 0, 100, 1, '%', { show: 'model.material=mercury' }),
            seg('model.drip', 'Flow direction', [['none', 'SWIRL'], ['down', 'DRIP'], ['up', 'RISE'], ['wind', 'WIND']], { show: 'model.material=mercury' }),
            sel('model.liqBand', 'Liquid reacts to', BANDS, { show: 'model.material=mercury' }), r('model.liqAmt', 'Audio amount', 0, 100, 1, '%', { show: 'model.material=mercury' }),
            seg('model.quality', 'Liquid detail', [['low', 'LOW'], ['med', 'MED'], ['high', 'HIGH']], { show: 'model.material=mercury' }),
            { type: 'hint', text: 'Chrome, brushed metal and mercury reflect a generated environment (works offline). Mercury smooths and subdivides the model so it can flow — for chrome lines on top, use Wireframe → Wireframe over solid. Use LOW detail on older iPhones.', show: METAL },
          ],
        },
        {
          title: 'Destruction · dust', colorGroup: 'model', custom: 'burst', controls: [
            t('model.burstAuto', 'Burst on audio hits'),
            sel('model.burstBand', 'Trigger band', BANDS_ON), r('model.burstThr', 'Trigger threshold', 10, 100, 1, '%'), r('model.burstCooldown', 'Cooldown', 100, 8000, 50, 'ms'),
            r('model.dDur', 'Destruction', 0.05, 5, 0.05, 's'), r('model.hDur', 'Hold', 0, 5, 0.05, 's'), r('model.rDur', 'Reconstruction', 0.05, 5, 0.05, 's'),
            sel('model.ease', 'Easing', [['out', 'Ease out'], ['inout', 'Ease in-out'], ['linear', 'Linear'], ['expo', 'Expo']]),
            r('model.strength', 'Explosion strength', 0, 100, 1, '%'), r('model.turbulence', 'Turbulence', 0, 100, 1, '%'),
            seg('model.drift', 'Drift', [['out', 'OUTWARD'], ['up', 'UP'], ['wind', 'WIND']]), r('model.windX', 'Wind direction', -100, 100, 1, '', { show: 'model.drift=wind' }),
            r('model.spin3', 'Spin', 0, 100, 1, '%'),
            r('model.count', 'Particle count', 2000, 80000, 1000, '', { adv: true }), r('model.pSize', 'Particle size', 1, 12, 0.5, 'px'),
            seg('model.pShape', 'Particle shape', [['dot', 'DOT'], ['square', 'SQUARE'], ['shard', 'SHARD']]),
            seg('model.dustColor', 'Dust colour', [['texture', 'FROM MODEL'], ['custom', 'CUSTOM']]), c('model.cDust', 'Dust colour', { show: 'model.dustColor=custom' }),
            t('model.fade', 'Fade while scattered'),
          ],
        },
        {
          title: 'Scene effects', colorGroup: 'scene', controls: [
            t('scene.stars', 'Starfield warp'), r('scene.starsSpeed', 'Warp speed', 0, 100, 1, '%', { show: 'scene.stars' }), sel('scene.starsBand', 'Speeds up on', BANDS, { show: 'scene.stars' }),
            t('scene.motes', 'Floating particles'), sel('scene.motesBand', 'Particles react to', BANDS, { show: 'scene.motes' }),
            t('scene.ring', 'Audio spectrum ring'), r('scene.ringSize', 'Ring size', 0, 100, 1, '%', { show: 'scene.ring' }), r('scene.ringHeight', 'Bar height', 0, 100, 1, '%', { show: 'scene.ring' }),
            t('scene.grid', 'Retro grid floor'), r('scene.gridSpeed', 'Grid speed', 0, 100, 1, '%', { show: 'scene.grid' }), sel('scene.gridBand', 'Grid reacts to', BANDS, { show: 'scene.grid' }),
            t('scene.lasers', 'Laser fan'), sel('scene.laserBand', 'Lasers fire on (OFF = always on)', BANDS, { show: 'scene.lasers' }), r('scene.laserBright', 'Laser brightness', 0, 100, 1, '%', { show: 'scene.lasers' }),
            t('scene.fog', 'Fog / haze'), r('scene.fogDensity', 'Fog density', 0, 100, 1, '%', { show: 'scene.fog' }),
            { type: 'hint', text: 'Scene effects render around the 3D model (load a model to see them).' },
          ],
        },
      ],
    },

    /* ============ 03 V7 — CORE FEATURES ============ */
    {
      id: 'v7', tab: 'Live', title: 'LIVE FX', sub: '03 / LIVE',
      icon: '<path d="M12 2l3 6 6 1-4.5 4 1.5 6-6-3.5L6 19l1.5-6L3 9l6-1z"/>',
      sections: [
        {
          title: 'Mirror mode', controls: [
            t('v7.mirror', 'Mirror / kaleidoscope'),
            seg('v7.mirrorAxis', 'Axis', [['x', 'HORIZ'], ['y', 'VERT'], ['both', 'BOTH'], ['quad', 'QUAD']], { show: 'v7.mirror' }),
            r('v7.mirrorCount', 'Segments', 2, 8, 1, '', { show: 'v7.mirror' }),
          ],
        },
        {
          title: 'Particle physics', colorGroup: 'v7p', controls: [
            t('v7.particles', 'Particles'),
            r('v7.particleCount', 'Count', 500, 20000, 500, '', { show: 'v7.particles' }),
            r('v7.particleGravity', 'Gravity', 0, 100, 1, '%', { show: 'v7.particles' }),
            t('v7.particleBounce', 'Bounce off edges', { show: 'v7.particles' }),
            c('v7.particleColor', 'Colour', { show: 'v7.particles' }),
            sel('v7.particleBand', 'Reacts to', BANDS, { show: 'v7.particles' }),
            seg('v7.particleEmit', 'Emit mode', [['burst', 'BURST'], ['stream', 'STREAM'], ['rain', 'RAIN']], { show: 'v7.particles' }),
          ],
        },
        {
          title: 'Voice to visuals', controls: [
            t('v7.voiceViz', 'Voice input'),
            sel('v7.voiceMode', 'Display', [['waveform', 'Waveform'], ['bars', 'Bars'], ['circle', 'Circle']], { show: 'v7.voiceViz' }),
            c('v7.voiceColor', 'Colour', { show: 'v7.voiceViz' }),
            r('v7.voiceGain', 'Gain', 10, 200, 5, '%', { show: 'v7.voiceViz' }),
          ],
        },
        {
          title: 'Audio terrain', controls: [
            t('v7.terrain', 'Audio terrain'),
            r('v7.terrainRes', 'Resolution', 16, 128, 8, '', { show: 'v7.terrain' }),
            r('v7.terrainHeight', 'Height', 0, 100, 1, '%', { show: 'v7.terrain' }),
            c('v7.terrainColor', 'Colour', { show: 'v7.terrain' }),
            sel('v7.terrainBand', 'Band', BANDS, { show: 'v7.terrain' }),
          ],
        },
        {
          title: 'Drop detector', controls: [
            t('v7.dropDetect', 'Drop detector'),
            r('v7.dropSens', 'Sensitivity', 10, 100, 1, '%', { show: 'v7.dropDetect' }),
            sel('v7.dropAction', 'On drop', [['strobe', 'Strobe flash'], ['flash', 'White flash'], ['burst', 'Burst model']], { show: 'v7.dropDetect' }),
            sel('v7.dropBand', 'Monitor band', BANDS_ON, { show: 'v7.dropDetect' }),
          ],
        },
        {
          title: 'Crowd scan', controls: [
            t('v7.crowdScan', 'Crowd heatmap'),
            r('v7.crowdThreshold', 'Threshold', 5, 100, 1, '%', { show: 'v7.crowdScan' }),
            t('v7.crowdHeat', 'Show heat zones', { show: 'v7.crowdScan' }),
          ],
        },
        {
          title: 'HUD overlay', controls: [
            t('v7.hudOverlay', 'HUD overlay'),
            seg('v7.hudLayout', 'Layout', [['corners', 'CORNERS'], ['top', 'TOP BAR'], ['bottom', 'BOTTOM']], { show: 'v7.hudOverlay' }),
            r('v7.hudOpacity', 'Opacity', 10, 100, 1, '%', { show: 'v7.hudOverlay' }),
            t('v7.hudShowFps', 'Show FPS', { show: 'v7.hudOverlay' }),
            t('v7.hudShowBpm', 'Show BPM', { show: 'v7.hudOverlay' }),
            t('v7.hudShowBlobs', 'Show blob count', { show: 'v7.hudOverlay' }),
            t('v7.hudShowClock', 'Show clock', { show: 'v7.hudOverlay' }),
          ],
        },
        {
          title: 'Beat sync', controls: [
            t('v7.beatSync', 'Beat detection'),
            seg('v7.beatDiv', 'Division', [['1/1', '1/1'], ['1/2', '1/2'], ['1/4', '1/4'], ['1/8', '1/8']], { show: 'v7.beatSync' }),
            r('v7.beatPulse', 'Pulse intensity', 0, 100, 1, '%', { show: 'v7.beatSync' }),
          ],
        },
      ],
    },

    /* ============ 04 FX ============ */
    {
      id: 'fx', tab: 'FX', title: 'FX', sub: '04 / FILTERS + DOF',
      icon: '<path d="M4 20L20 4M6 4v4M4 6h4M17 15v4M15 17h4M11 3.5l1 1M3.5 11l1 1"/>',
      sections: [
        { title: 'Filters', custom: 'filterStack', colorGroup: 'fxc' },
        {
          title: 'Depth of field', controls: [
            t('dof.on', 'Depth of field'), seg('dof.shape', 'Focus shape', [['circle', 'CIRCLE'], ['hband', 'TILT-SHIFT'], ['vband', 'VERTICAL']]),
            t('dof.follow', 'Focus follows main blob'), r('dof.fx', 'Focus X', 0, 100, 1, '%', { show: '!dof.follow' }), r('dof.fy', 'Focus Y', 0, 100, 1, '%', { show: '!dof.follow' }),
            r('dof.size', 'Focus size', 2, 80, 1, '%'), r('dof.falloff', 'Falloff', 1, 100, 1, '%'), r('dof.amount', 'Blur amount', 0, 100, 1, '%'), r('dof.bokeh', 'Bokeh highlights', 0, 100, 1, '%'),
            { type: 'hint', text: 'Focus-area blur (video has no depth data). Drag on the stage to place the focus.' },
          ],
        },
      ],
    },

    /* ============ 05 FX+ — POST-PROCESSING ============ */
    {
      id: 'fxplus', tab: 'FX+', title: 'POST-FX', sub: '05 / POST-FX',
      icon: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v18"/>',
      sections: [
        {
          title: 'Chromatic aberration', controls: [
            t('v7.chromaAberr', 'Chromatic aberration'),
            r('v7.chromaAmount', 'Amount', 1, 20, 1, 'px', { show: 'v7.chromaAberr' }),
            sel('v7.chromaBand', 'Audio reactive', [['off', 'Off'], ...BANDS_ON], { show: 'v7.chromaAberr' }),
          ],
        },
        {
          title: 'VHS effect', controls: [
            t('v7.vhsEffect', 'VHS'),
            r('v7.vhsIntensity', 'Intensity', 10, 100, 1, '%', { show: 'v7.vhsEffect' }),
            r('v7.vhsTracking', 'Tracking noise', 0, 100, 1, '%', { show: 'v7.vhsEffect' }),
          ],
        },
        {
          title: 'CRT monitor', controls: [
            t('v7.crtEffect', 'CRT effect'),
            r('v7.crtCurve', 'Curve', 0, 100, 1, '%', { show: 'v7.crtEffect' }),
            t('v7.crtScanlines', 'Scanlines', { show: 'v7.crtEffect' }),
          ],
        },
        {
          title: 'Film grain', controls: [
            t('v7.filmGrain', 'Film grain'),
            r('v7.grainAmount', 'Amount', 5, 100, 1, '%', { show: 'v7.filmGrain' }),
            r('v7.grainSpeed', 'Speed', 5, 100, 1, '%', { show: 'v7.filmGrain' }),
          ],
        },
        {
          title: 'Bloom', closed: true, controls: [
            t('v7.bloomEffect', 'Bloom glow'),
            r('v7.bloomThreshold', 'Threshold', 10, 100, 1, '%', { show: 'v7.bloomEffect' }),
            r('v7.bloomRadius', 'Radius', 1, 40, 1, 'px', { show: 'v7.bloomEffect' }),
            r('v7.bloomIntensity', 'Intensity', 10, 100, 1, '%', { show: 'v7.bloomEffect' }),
          ],
        },
        {
          title: 'Vignette', closed: true, controls: [
            t('v7.vignetteEffect', 'Vignette'),
            r('v7.vignetteSize', 'Size', 10, 90, 1, '%', { show: 'v7.vignetteEffect' }),
            r('v7.vignetteSoft', 'Softness', 10, 100, 1, '%', { show: 'v7.vignetteEffect' }),
          ],
        },
        {
          title: 'Pixelate', closed: true, controls: [
            t('v7.pixelate', 'Pixelate'),
            r('v7.pixelSize', 'Size', 2, 40, 1, 'px', { show: 'v7.pixelate' }),
            sel('v7.pixelBand', 'Audio reactive', [['off', 'Off'], ...BANDS_ON], { show: 'v7.pixelate' }),
          ],
        },
        {
          title: 'Wave distortion', closed: true, controls: [
            t('v7.waveDistort', 'Wave distort'),
            r('v7.waveAmp', 'Amplitude', 1, 50, 1, 'px', { show: 'v7.waveDistort' }),
            r('v7.waveFreq', 'Frequency', 1, 20, 1, '', { show: 'v7.waveDistort' }),
            r('v7.waveSpeed', 'Speed', 1, 100, 1, '%', { show: 'v7.waveDistort' }),
            sel('v7.waveBand', 'Audio reactive', [['off', 'Off'], ...BANDS_ON], { show: 'v7.waveDistort' }),
          ],
        },
        {
          title: 'RGB glitch', closed: true, controls: [
            t('v7.rgbGlitch', 'RGB glitch'),
            r('v7.glitchRate', 'Rate', 1, 100, 1, '%', { show: 'v7.rgbGlitch' }),
            r('v7.glitchIntensity', 'Intensity', 10, 100, 1, '%', { show: 'v7.rgbGlitch' }),
          ],
        },
        {
          title: 'Edge glow', closed: true, controls: [
            t('v7.edgeGlow', 'Edge glow'),
            c('v7.edgeColor', 'Colour', { show: 'v7.edgeGlow' }),
            r('v7.edgeThreshold', 'Threshold', 5, 100, 1, '%', { show: 'v7.edgeGlow' }),
          ],
        },
        {
          title: 'Motion trail', closed: true, controls: [
            t('v7.motionTrail', 'Motion trail'),
            r('v7.trailLength', 'Length', 10, 100, 1, '%', { show: 'v7.motionTrail' }),
            r('v7.trailFade', 'Fade', 10, 100, 1, '%', { show: 'v7.motionTrail' }),
          ],
        },
        {
          title: 'Radial blur', closed: true, controls: [
            t('v7.radialBlur', 'Radial blur'),
            r('v7.radialAmount', 'Amount', 1, 50, 1, '%', { show: 'v7.radialBlur' }),
            r('v7.radialCenterX', 'Center X', 0, 100, 1, '%', { show: 'v7.radialBlur' }),
            r('v7.radialCenterY', 'Center Y', 0, 100, 1, '%', { show: 'v7.radialBlur' }),
          ],
        },
      ],
    },

    /* ============ 06 VIZ — AUDIO VISUALIZERS + MOTION ============ */
    {
      id: 'viz', tab: 'Viz', title: 'VISUALIZERS', sub: '06 / VISUALIZERS',
      icon: '<path d="M4 12h2v4H4zM8 8h2v8H8zM12 4h2v16h-2zM16 9h2v6h-2zM20 11h2v2h-2z"/>',
      sections: [
        {
          title: 'Spectrum bars', controls: [
            t('v7.spectrumBars', 'Spectrum bars'),
            seg('v7.spectrumPos', 'Position', [['bottom', 'BOTTOM'], ['top', 'TOP']], { show: 'v7.spectrumBars' }),
            r('v7.spectrumHeight', 'Height', 5, 60, 1, '%', { show: 'v7.spectrumBars' }),
            c('v7.spectrumColor', 'Colour', { show: 'v7.spectrumBars' }),
          ],
        },
        {
          title: 'Waveform scope', controls: [
            t('v7.waveScope', 'Waveform scope'),
            c('v7.waveScopeColor', 'Colour', { show: 'v7.waveScope' }),
            r('v7.waveScopeHeight', 'Height', 5, 80, 1, '%', { show: 'v7.waveScope' }),
            seg('v7.waveScopePos', 'Position', [['center', 'CENTER'], ['top', 'TOP'], ['bottom', 'BOTTOM']], { show: 'v7.waveScope' }),
          ],
        },
        {
          title: 'Circular visualizer', controls: [
            t('v7.circularViz', 'Circular viz'),
            r('v7.circVizRadius', 'Radius', 5, 45, 1, '%', { show: 'v7.circularViz' }),
            c('v7.circVizColor', 'Colour', { show: 'v7.circularViz' }),
            seg('v7.circVizStyle', 'Style', [['bars', 'BARS'], ['wave', 'WAVE']], { show: 'v7.circularViz' }),
          ],
        },
        {
          title: 'Spectrogram', closed: true, controls: [
            t('v7.spectrogramViz', 'Spectrogram'),
            r('v7.spectroSpeed', 'Speed', 10, 100, 1, '%', { show: 'v7.spectrogramViz' }),
            seg('v7.spectroColors', 'Colours', [['heat', 'HEAT'], ['mono', 'MONO']], { show: 'v7.spectrogramViz' }),
          ],
        },
        {
          title: 'Bass pulse', closed: true, controls: [
            t('v7.bassPulse', 'Bass pulse zoom'),
            r('v7.bassPulseAmt', 'Amount', 1, 50, 1, '%', { show: 'v7.bassPulse' }),
          ],
        },
        {
          title: 'Audio trail', closed: true, controls: [
            t('v7.audioTrail', 'Audio trail'),
            r('v7.audioTrailSpeed', 'Speed', 10, 100, 1, '%', { show: 'v7.audioTrail' }),
            c('v7.audioTrailColor', 'Colour', { show: 'v7.audioTrail' }),
          ],
        },
        {
          title: 'Auto zoom', closed: true, controls: [
            t('v7.autoZoom', 'Auto zoom'),
            r('v7.autoZoomAmt', 'Amount', 1, 30, 1, '%', { show: 'v7.autoZoom' }),
            r('v7.autoZoomSpeed', 'Speed', 1, 100, 1, '%', { show: 'v7.autoZoom' }),
            sel('v7.autoZoomBand', 'Audio reactive', [['off', 'Off'], ...BANDS_ON], { show: 'v7.autoZoom' }),
          ],
        },
        {
          title: 'Screen rotate', closed: true, controls: [
            t('v7.screenRotate', 'Screen rotate'),
            r('v7.rotateSpeed', 'Speed', 1, 100, 1, '%', { show: 'v7.screenRotate' }),
            sel('v7.rotateBand', 'Audio reactive', [['off', 'Off'], ...BANDS_ON], { show: 'v7.screenRotate' }),
          ],
        },
        {
          title: 'Screen shake', closed: true, controls: [
            t('v7.screenShake', 'Screen shake'),
            r('v7.shakeIntensity', 'Intensity', 1, 40, 1, 'px', { show: 'v7.screenShake' }),
            sel('v7.shakeBand', 'Trigger band', BANDS_ON, { show: 'v7.screenShake' }),
            r('v7.shakeThr', 'Threshold', 10, 100, 1, '%', { show: 'v7.screenShake' }),
          ],
        },
        {
          title: 'Tunnel zoom', closed: true, controls: [
            t('v7.tunnelZoom', 'Tunnel zoom'),
            r('v7.tunnelSpeed', 'Speed', 5, 100, 1, '%', { show: 'v7.tunnelZoom' }),
            sel('v7.tunnelBand', 'Audio reactive', BANDS, { show: 'v7.tunnelZoom' }),
          ],
        },
        {
          title: 'Spiral overlay', closed: true, controls: [
            t('v7.spiralOverlay', 'Spiral overlay'),
            r('v7.spiralSpeed', 'Speed', 1, 100, 1, '%', { show: 'v7.spiralOverlay' }),
            r('v7.spiralArms', 'Arms', 2, 12, 1, '', { show: 'v7.spiralOverlay' }),
            c('v7.spiralColor', 'Colour', { show: 'v7.spiralOverlay' }),
          ],
        },
        {
          title: 'Bounce motion', closed: true, controls: [
            t('v7.bounceMotion', 'Bounce'),
            r('v7.bounceSpeed', 'Speed', 5, 100, 1, '%', { show: 'v7.bounceMotion' }),
            r('v7.bounceAmt', 'Amount', 1, 50, 1, 'px', { show: 'v7.bounceMotion' }),
          ],
        },
      ],
    },

    /* ============ 07 OVERLAY — TEXT + ATMOSPHERE ============ */
    {
      id: 'overlay', tab: 'Layer', title: 'OVERLAYS', sub: '07 / TEXT + ATMOSPHERE',
      icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9h10M7 13h6"/>',
      sections: [
        {
          title: 'Text overlay', controls: [
            t('v7.textOverlay', 'Text overlay'),
            { type: 'text', k: 'v7.textContent', label: 'Text', placeholder: 'XO LAB', show: 'v7.textOverlay' },
            r('v7.textSize', 'Size', 12, 200, 1, 'px', { show: 'v7.textOverlay' }),
            c('v7.textColor', 'Colour', { show: 'v7.textOverlay' }),
            seg('v7.textPos', 'Position', [['center', 'CENTER'], ['top', 'TOP'], ['bottom', 'BOTTOM']], { show: 'v7.textOverlay' }),
            sel('v7.textFont', 'Font', [['sans-serif', 'Sans serif'], ['serif', 'Serif'], ['monospace', 'Mono'], ['cursive', 'Cursive']], { show: 'v7.textOverlay' }),
            r('v7.textOpacity', 'Opacity', 10, 100, 1, '%', { show: 'v7.textOverlay' }),
          ],
        },
        {
          title: 'Scrolling marquee', controls: [
            t('v7.marqueeText', 'Marquee'),
            { type: 'text', k: 'v7.marqueeContent', label: 'Text', placeholder: 'YOUR TEXT HERE', show: 'v7.marqueeText' },
            r('v7.marqueeSpeed', 'Speed', 5, 100, 1, '%', { show: 'v7.marqueeText' }),
            c('v7.marqueeColor', 'Colour', { show: 'v7.marqueeText' }),
            r('v7.marqueeSize', 'Size', 10, 72, 1, 'px', { show: 'v7.marqueeText' }),
          ],
        },
        {
          title: 'Clock display', controls: [
            t('v7.clockDisplay', 'Clock'),
            seg('v7.clockFormat', 'Format', [['24h', '24H'], ['12h', '12H']], { show: 'v7.clockDisplay' }),
            c('v7.clockColor', 'Colour', { show: 'v7.clockDisplay' }),
            sel('v7.clockPos', 'Position', [['top-right', 'Top right'], ['top-left', 'Top left'], ['bottom-right', 'Bottom right'], ['bottom-left', 'Bottom left']], { show: 'v7.clockDisplay' }),
          ],
        },
        {
          title: 'Countdown', closed: true, controls: [
            t('v7.countdown', 'Countdown timer'),
            { type: 'text', k: 'v7.countdownTarget', label: 'Target time (ISO)', placeholder: '2026-12-31T23:59:00', show: 'v7.countdown' },
            c('v7.countdownColor', 'Colour', { show: 'v7.countdown' }),
            r('v7.countdownSize', 'Size', 24, 200, 1, 'px', { show: 'v7.countdown' }),
          ],
        },
        {
          title: 'Logo watermark', closed: true, controls: [
            t('v7.logoWatermark', 'Logo watermark'),
            sel('v7.watermarkPos', 'Position', [['bottom-right', 'Bottom right'], ['bottom-left', 'Bottom left'], ['top-right', 'Top right'], ['top-left', 'Top left']], { show: 'v7.logoWatermark' }),
            r('v7.watermarkOpacity', 'Opacity', 5, 100, 1, '%', { show: 'v7.logoWatermark' }),
            r('v7.watermarkSize', 'Size', 5, 40, 1, '%', { show: 'v7.logoWatermark' }),
          ],
        },
        {
          title: 'Beat counter', closed: true, controls: [
            t('v7.beatCounter', 'Beat counter'),
            c('v7.beatCounterColor', 'Colour', { show: 'v7.beatCounter' }),
            r('v7.beatCounterSize', 'Size', 24, 200, 1, 'px', { show: 'v7.beatCounter' }),
          ],
        },
        {
          title: 'Matrix rain', closed: true, controls: [
            t('v7.matrixRain', 'Matrix rain'),
            c('v7.matrixColor', 'Colour', { show: 'v7.matrixRain' }),
            r('v7.matrixSpeed', 'Speed', 5, 100, 1, '%', { show: 'v7.matrixRain' }),
            r('v7.matrixDensity', 'Density', 10, 100, 1, '%', { show: 'v7.matrixRain' }),
          ],
        },
        {
          title: 'Animated title', closed: true, controls: [
            t('v7.animTitle', 'Animated title'),
            { type: 'text', k: 'v7.titleText', label: 'Title text', placeholder: 'XO LAB', show: 'v7.animTitle' },
            sel('v7.titleStyle', 'Style', [['typewriter', 'Typewriter'], ['pulse', 'Pulse'], ['bounce', 'Bounce'], ['static', 'Static']], { show: 'v7.animTitle' }),
            c('v7.titleColor', 'Colour', { show: 'v7.animTitle' }),
            r('v7.titleSize', 'Size', 12, 120, 1, 'px', { show: 'v7.animTitle' }),
          ],
        },
        {
          title: 'Snow', closed: true, controls: [
            t('v7.snowParticles', 'Snow'),
            r('v7.snowCount', 'Count', 50, 1000, 50, '', { show: 'v7.snowParticles' }),
            r('v7.snowSpeed', 'Speed', 5, 100, 1, '%', { show: 'v7.snowParticles' }),
            r('v7.snowSize', 'Size', 1, 10, 1, 'px', { show: 'v7.snowParticles' }),
          ],
        },
        {
          title: 'Rain', closed: true, controls: [
            t('v7.rainEffect', 'Rain'),
            r('v7.rainCount', 'Count', 50, 1000, 50, '', { show: 'v7.rainEffect' }),
            r('v7.rainSpeed', 'Speed', 10, 100, 1, '%', { show: 'v7.rainEffect' }),
            r('v7.rainAngle', 'Angle', 0, 45, 1, '°', { show: 'v7.rainEffect' }),
          ],
        },
        {
          title: 'Smoke / fog', closed: true, controls: [
            t('v7.smokeFog', 'Smoke / fog'),
            r('v7.smokeOpacity', 'Opacity', 5, 60, 1, '%', { show: 'v7.smokeFog' }),
            r('v7.smokeSpeed', 'Speed', 1, 50, 1, '%', { show: 'v7.smokeFog' }),
            c('v7.smokeColor', 'Colour', { show: 'v7.smokeFog' }),
          ],
        },
        {
          title: 'Lightning', closed: true, controls: [
            t('v7.lightningFlash', 'Lightning'),
            r('v7.lightningRate', 'Rate', 1, 50, 1, '%', { show: 'v7.lightningFlash' }),
            sel('v7.lightningBand', 'Trigger', [['off', 'Random'], ...BANDS_ON], { show: 'v7.lightningFlash' }),
          ],
        },
        {
          title: 'Fire overlay', closed: true, controls: [
            t('v7.fireOverlay', 'Fire'),
            r('v7.fireIntensity', 'Intensity', 10, 100, 1, '%', { show: 'v7.fireOverlay' }),
            c('v7.fireColor', 'Colour', { show: 'v7.fireOverlay' }),
          ],
        },
        {
          title: 'Laser beams', closed: true, controls: [
            t('v7.laserBeams', 'Laser beams'),
            r('v7.laserCount', 'Count', 1, 20, 1, '', { show: 'v7.laserBeams' }),
            r('v7.laserSpeed', 'Speed', 5, 100, 1, '%', { show: 'v7.laserBeams' }),
            c('v7.laserColor', 'Colour', { show: 'v7.laserBeams' }),
            sel('v7.laserBand', 'Audio reactive', [['off', 'Always on'], ...BANDS_ON], { show: 'v7.laserBeams' }),
          ],
        },
      ],
    },

    /* ============ 08 COLOR+ — COLOR GRADING ============ */
    {
      id: 'grade', tab: 'Grade', title: 'COLOR GRADE', sub: '08 / COLOR GRADING',
      icon: '<circle cx="7" cy="12" r="4"/><circle cx="17" cy="12" r="4"/><path d="M11 12a4 4 0 0 0 0-5M13 12a4 4 0 0 1 0-5"/>',
      sections: [
        {
          title: 'Basic grading', controls: [
            r('v7.brightness', 'Brightness', 20, 200, 1, '%'),
            r('v7.contrast', 'Contrast', 20, 200, 1, '%'),
            r('v7.saturation', 'Saturation', 0, 200, 1, '%'),
            r('v7.colorTemp', 'Temperature', 0, 100, 1, '%'),
          ],
        },
        {
          title: 'Auto colour cycle', controls: [
            t('v7.colorCycle', 'Colour cycle'),
            r('v7.cycleSpeed', 'Speed', 1, 100, 1, '%', { show: 'v7.colorCycle' }),
            r('v7.cycleRange', 'Range', 10, 360, 1, '°', { show: 'v7.colorCycle' }),
          ],
        },
        {
          title: 'Duotone overlay', controls: [
            t('v7.duotoneOverlay', 'Duotone'),
            c('v7.duotoneA', 'Shadows', { show: 'v7.duotoneOverlay' }),
            c('v7.duotoneB', 'Highlights', { show: 'v7.duotoneOverlay' }),
            r('v7.duotoneBlend', 'Blend', 5, 100, 1, '%', { show: 'v7.duotoneOverlay' }),
          ],
        },
        {
          title: 'Gradient overlay', controls: [
            t('v7.gradOverlay', 'Gradient overlay'),
            c('v7.gradColor1', 'Colour 1', { show: 'v7.gradOverlay' }),
            c('v7.gradColor2', 'Colour 2', { show: 'v7.gradOverlay' }),
            r('v7.gradAngle', 'Angle', 0, 360, 1, '°', { show: 'v7.gradOverlay' }),
            r('v7.gradBlend', 'Blend', 5, 100, 1, '%', { show: 'v7.gradOverlay' }),
            t('v7.gradAnimate', 'Animate angle', { show: 'v7.gradOverlay' }),
          ],
        },
      ],
    },

    /* ============ 09 BLOB ============ */
    {
      id: 'blob', tab: 'Blob', title: 'BLOB TRACKING', sub: '09 / DETECT',
      icon: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>',
      sections: [
        {
          title: 'Detection', custom: 'trackStatus', controls: [
            t('blob.on', 'Blob tracking'), seg('blob.detect', 'Track', [['bright', 'BRIGHT'], ['dark', 'DARK'], ['motion', 'MOTION']]),
            r('blob.sens', 'Sensitivity', 0, 100, 1, ''), r('blob.maxBlobs', 'Max blobs', 1, 24, 1, ''), r('blob.minCells', 'Min blob size', 1, 80, 1, ''), r('blob.smooth', 'Track smoothing', 0, 95, 1, '%'),
            seg('blob.detectOn', 'Detect on', [['source', 'ORIGINAL'], ['filtered', 'FILTERED']], { adv: true }),
          ],
        },
        {
          title: 'Box size', controls: [
            r('blob.padding', 'Padding', 0, 60, 1, 'px'), t('blob.fixed', 'Fixed size'), r('blob.fixedSize', 'Fixed size', 10, 400, 1, 'px', { show: 'blob.fixed' }),
            t('blob.square', 'Square lock'), r('blob.minSize', 'Min box size', 4, 200, 1, 'px', { adv: true }), r('blob.maxSize', 'Max box size', 40, 1200, 10, 'px', { adv: true }),
          ],
        },
        {
          title: 'Shape & style', colorGroup: 'blob', controls: [
            sel('blob.shape', 'Shape', [['rect', 'Rectangle'], ['square', 'Square'], ['circle', 'Circle'], ['rounded', 'Rounded'], ['brackets', 'Corner brackets only'], ['cross', 'Crosshair only'], ['reticle', 'Target reticle'], ['double', 'Double box'], ['dashed', 'Dashed box'], ['hex', 'Hexagon'], ['glow', 'Glow orb (classic)']]),
            r('blob.lineW', 'Line thickness', 0.5, 6, 0.1, 'px'),
            sel('blob.style', 'Inside the box', [['outline', 'Outline only'], ['filled', 'Filled'], ['invert', 'Inverted'], ['threshold', 'Threshold 1-bit'], ['pixel', 'Pixelated'], ['blur', 'Blurred / frosted'], ['zoom', 'Zoomed (magnifier)'], ['tint', 'Colour tint'], ['glitch', 'Glitch split']]),
            r('blob.styledPct', 'Boxes styled', 0, 100, 1, '%', { show: '!blob.style=outline' }), t('blob.styleFlash', 'Style flashes on hits (all boxes)'),
          ],
        },
        { title: 'Link lines', colorGroup: 'blob', controls: [sel('blob.link', 'Links', [['mst', 'Spanning tree'], ['chain', 'Chain'], ['near', 'Nearest neighbours'], ['center', 'To main blob'], ['none', 'None']]), r('blob.linkW', 'Thickness', 0.5, 6, 0.1, 'px'), r('blob.linkOpacity', 'Opacity', 5, 100, 1, '%'), t('blob.linkDash', 'Dashed')] },
        {
          title: 'Labels & text', colorGroup: 'blob', controls: [
            sel('blob.labelMode', 'Label shows', [['id', 'ID (OBJ 07)'], ['conf', 'Confidence'], ['coords', 'Coordinates'], ['rand', 'Random number'], ['hex', 'Hex code'], ['word', 'Word'], ['wordnum', 'Word + number'], ['mixed', 'Mixed (cycle)'], ['none', 'No label']]),
            r('blob.fontSize', 'Font size', 7, 32, 1, 'px'), seg('blob.labelPos', 'Position', [['top', 'TOP'], ['bottom', 'BOTTOM'], ['inside', 'INSIDE'], ['random', 'RANDOM']]),
            t('blob.upper', 'Uppercase'), t('blob.coords', 'X/Y under main boxes'), t('blob.readout', 'HUD readout'),
            { type: 'text', k: 'blob.customWords', label: 'Custom words (comma or new line)', placeholder: 'YOUR DJ NAME, VENUE, …' },
          ],
        },
        {
          title: 'Random characters', controls: [
            sel('blob.glyphs', 'Glyphs', [['latin', 'A–Z 0–9'], ['latin+sym', 'A–Z 0–9 + symbols'], ['katakana', 'Katakana'], ['all', 'All']]),
            r('blob.scrSpeed', 'Scramble speed', 1, 60, 1, '/s'), r('blob.resolve', 'Resolve time', 50, 2000, 10, 'ms'), t('blob.reroll', 'New word on each hit'), r('blob.scrAudio', 'Audio drives scramble', 0, 100, 1, '%'),
          ],
        },
        {
          title: 'Audio reaction', controls: [
            sel('blob.band', 'Reacts to', BANDS), r('blob.bandThr', 'Hit threshold', 10, 100, 1, '%'), r('blob.bandCooldown', 'Cooldown', 40, 2000, 10, 'ms'),
            { type: 'hint', text: 'Each reaction: 0 = off.' },
            r('blob.rFlash', 'Flash inverted', 0, 100, 1, '%'), r('blob.rGrow', 'Grow', 0, 100, 1, '%'), r('blob.rJitter', 'Jitter / shake', 0, 100, 1, '%'),
            r('blob.rScramble', 'Scramble on hit', 0, 100, 1, '%'), r('blob.rColor', 'Colour shift to accent', 0, 100, 1, '%'), r('blob.rLine', 'Line pulse', 0, 100, 1, '%'), r('blob.rGhost', 'Ghost boxes', 0, 100, 1, '%'),
            t('blob.accentOn', 'Accent colour on main blob'),
          ],
        },
      ],
    },

    /* ============ 10 HAND ============ */
    {
      id: 'hand', tab: 'Hand', title: 'HAND TRACKING', sub: '10 / GESTURE',
      icon: '<path d="M18 8.5V3a1 1 0 0 0-2 0v5M14 7.5V2a1 1 0 0 0-2 0v6M10 8.5V4a1 1 0 0 0-2 0v7M6 12V8a1 1 0 0 0-2 0v7c0 5 3 7 8 7s8-3 8-7v-3a1 1 0 0 0-2 0"/>',
      sections: [
        {
          title: 'Tracking', controls: [
            t('hand.on', 'Hand tracking'),
            seg('hand.model', 'Model', [['lite', 'LITE'], ['full', 'FULL']], { show: 'hand.on' }),
            r('hand.maxHands', 'Max hands', 1, 4, 1, '', { show: 'hand.on' }),
            r('hand.confidence', 'Min confidence', 20, 100, 1, '%', { show: 'hand.on' }),
            r('hand.smooth', 'Smoothing', 0, 95, 1, '%', { show: 'hand.on' }),
          ],
        },
        {
          title: 'Skeleton overlay', colorGroup: 'hand', controls: [
            t('hand.skeleton', 'Show skeleton'),
            c('hand.skelColor', 'Skeleton colour', { show: 'hand.skeleton' }),
            r('hand.skelWidth', 'Line width', 0.5, 6, 0.5, 'px', { show: 'hand.skeleton' }),
            r('hand.camOpacity', 'Camera opacity', 0, 100, 1, '%'),
          ],
        },
        {
          title: 'Gesture control', controls: [
            sel('hand.gesture', 'Primary gesture', [['pointer', 'Point to control'], ['grab', 'Grab & throw'], ['scale', 'Two-hand scale'], ['theremin', 'Finger theremin']]),
            t('hand.macros', 'Gesture macros'),
            sel('hand.macroSlot1', 'Fist action', [['none', 'None'], ['strobe', 'Toggle strobe'], ['invert', 'Invert colours'], ['freeze', 'Freeze frame'], ['burst', 'Burst model']], { show: 'hand.macros' }),
            sel('hand.macroSlot2', 'Open palm action', [['none', 'None'], ['strobe', 'Toggle strobe'], ['invert', 'Invert colours'], ['freeze', 'Freeze frame'], ['burst', 'Burst model']], { show: 'hand.macros' }),
          ],
        },
        {
          title: 'XY Pad mode', controls: [
            t('hand.xyPad', 'XY Pad (index finger)'),
            { type: 'hint', text: 'Maps your index fingertip to an XY pad — X/Y position drives any two parameters you assign in Settings.' },
          ],
        },
        {
          title: 'Finger theremin', controls: [
            t('hand.theremin', 'Theremin mode'),
            r('hand.thereminMinHz', 'Min frequency', 50, 1000, 10, 'Hz', { show: 'hand.theremin' }),
            r('hand.thereminMaxHz', 'Max frequency', 500, 8000, 50, 'Hz', { show: 'hand.theremin' }),
            { type: 'hint', text: 'Hand height controls pitch, distance from centre controls volume. Uses Web Audio oscillator.' },
          ],
        },
        {
          title: 'Advanced hand modes', controls: [
            t('hand.grab', 'Grab & throw physics'),
            r('hand.grabDecay', 'Throw decay', 10, 100, 1, '%', { show: 'hand.grab' }),
            t('hand.twoHand', 'Two-hand scale & rotate'),
            t('hand.pointCloud', 'Point cloud from hands'),
            { type: 'hint', text: 'Grab & throw lets you flick 3D objects. Two-hand mode uses the distance between your hands to zoom/rotate. Point cloud maps hand landmarks as particles.' },
          ],
        },
      ],
    },

    /* ============ 11 STROBE ============ */
    {
      id: 'strobe', tab: 'Strobe', title: 'STROBE', sub: '11 / FLASH',
      icon: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
      sections: [
        {
          title: 'Strobe', custom: 'strobePad', colorGroup: 'strobe', controls: [
            t('strobe.on', 'Strobe on'),
            sel('strobe.type', 'Type', [['invert', 'Invert (negative)'], ['white', 'White flash'], ['color', 'Colour flash'], ['blackout', 'Black-out'], ['cycle', 'Colour cycle']]),
            c('strobe.color', 'Flash colour', { show: 'strobe.type=color' }),
            seg('strobe.rate', 'Rate', [['bpm', 'BPM SYNC'], ['hz', 'FREE HZ'], ['audio', 'AUDIO HIT']]),
            seg('strobe.div', 'Note', [['1/1', '1/1'], ['1/2', '1/2'], ['1/4', '1/4'], ['1/8', '1/8'], ['1/16', '1/16']], { show: 'strobe.rate=bpm' }),
            r('strobe.hz', 'Speed', 0.5, 15, 0.5, 'Hz', { show: 'strobe.rate=hz' }),
            sel('strobe.band', 'Trigger band', BANDS_ON, { show: 'strobe.rate=audio' }), r('strobe.thr', 'Trigger threshold', 10, 100, 1, '%', { show: 'strobe.rate=audio' }),
            r('strobe.duty', 'Flash length', 5, 90, 1, '%'), r('strobe.intensity', 'Intensity', 5, 100, 1, '%'), t('strobe.fade', 'Fade out'),
            seg('strobe.layer', 'Layer', [['top', 'OVER EVERYTHING'], ['under', 'UNDER HUD']]),
          ],
        },
      ],
    },

    /* ============ 12 COLOR ============ */
    {
      id: 'color', tab: 'Color', title: 'COLOR', sub: '12 / PALETTE',
      icon: '<circle cx="12" cy="12" r="8.5"/><circle cx="8.5" cy="10" r="1.3"/><circle cx="12" cy="7.5" r="1.3"/><circle cx="15.5" cy="10" r="1.3"/><path d="M12 20.5c-1.5 0-2-1.2-1.2-2.4.8-1.2 0-2.6-1.4-2.6"/>',
      sections: [
        { title: 'Palettes', custom: 'palettes' },
        { title: 'Background', id: 'cg-bg', controls: [c('bg.color', 'Solid colour'), c('bg.g1', 'Gradient stop 1'), c('bg.g2', 'Gradient stop 2'), c('bg.g3', 'Gradient stop 3')] },
        { title: 'Blob HUD', id: 'cg-blob', controls: [c('blob.cBox', 'Box'), c('blob.cBracket', 'Corner brackets'), c('blob.cCross', 'Crosshair'), c('blob.cLabelBg', 'Label background'), c('blob.cLabelText', 'Label text'), c('blob.cLine', 'Link lines'), c('blob.cAccent', 'Accent (main blob)'), c('blob.cTint', 'Inside tint / fill')] },
        { title: '3D', id: 'cg-model', controls: [c('model.cWire', 'Wireframe line'), c('model.cSolid', 'Material colour / tint'), c('model.cRim', 'Metal rim glow'), c('model.cDust', 'Dust')] },
        { title: '3D scene effects', id: 'cg-scene', controls: [c('scene.cStars', 'Stars'), c('scene.cMotes', 'Particles'), c('scene.cRing', 'Spectrum ring'), c('scene.cGrid', 'Grid floor'), c('scene.cLaser', 'Lasers'), c('scene.cFog', 'Fog')] },
        { title: 'Strobe', id: 'cg-strobe', controls: [c('strobe.color', 'Flash colour'), c('strobe.p1', 'Cycle 1'), c('strobe.p2', 'Cycle 2'), c('strobe.p3', 'Cycle 3'), c('strobe.p4', 'Cycle 4')] },
        { title: 'Filters', id: 'cg-fxc', controls: [c('fxc.ink', 'Halftone / dither ink'), c('fxc.paper', 'Halftone / dither paper'), c('fxc.duoA', 'Duotone shadows'), c('fxc.duoB', 'Duotone highlights'), c('fxc.edge', 'Edge / neon line'), c('fxc.t1', 'Thermal cold'), c('fxc.t2', 'Thermal mid'), c('fxc.t3', 'Thermal hot'), c('fxc.ascii', 'ASCII ink'), c('fxc.asciiBg', 'ASCII background'), c('fxc.tint', 'Infrared / X-ray tint'), c('fxc.led', 'LED colour')] },
      ],
    },

    /* ============ 13 EXPORT ============ */
    {
      id: 'output', tab: 'Export', title: 'EXPORT', sub: '13 / OUTPUT',
      icon: '<path d="M12 15V3M7 8l5-5 5 5"/><path d="M4 13v7h16v-7"/>',
      sections: [
        {
          title: 'Timeline · trim', custom: 'timeline', controls: [
            r('out.aVol', 'Track volume in the export', 0, 150, 1, '%', { lock: true }),
            seg('out.durMode', 'Export length', [['audio', 'MATCH AUDIO CLIP'], ['custom', 'CUSTOM']], { lock: true }),
            r('out.dur', 'Custom length', 1, 600, 0.5, 's', { show: 'out.durMode=custom', lock: true }),
            seg('out.extend', 'If longer than the audio clip', [['silence', 'SILENCE'], ['loop', 'LOOP AUDIO']], { show: 'out.durMode=custom', lock: true }),
            r('out.vFadeIn', 'Fade visuals in from black', 0, 10, 0.1, 's', { lock: true }), r('out.vFadeOut', 'Fade visuals out to black', 0, 10, 0.1, 's', { lock: true }),
          ],
        },
        {
          title: 'Output', controls: [
            seg('out.aspect', 'Aspect', [['source', 'SOURCE'], ['16:9', '16:9'], ['9:16', '9:16'], ['1:1', '1:1'], ['4:5', '4:5']], { lock: true }),
            seg('out.size', 'Size (MATCH = source resolution)', [['720', '720p'], ['1080', '1080p'], ['1440', '1440p'], ['2160', '4K'], ['source', 'MATCH'], ['custom', 'CUSTOM']], { lock: true }),
            { type: 'number', k: 'out.customW', label: 'Width', min: 64, max: 8192, show: 'out.size=custom', lock: true }, { type: 'number', k: 'out.customH', label: 'Height', min: 64, max: 8192, show: 'out.size=custom', lock: true },
            seg('out.fps', 'Frame rate', [['24', '24'], ['30', '30'], ['60', '60']], { lock: true }),
            seg('out.vq', 'Video quality', [['medium', 'SMALL FILE'], ['high', 'HIGH'], ['veryhigh', 'MAX']], { lock: true }),
            seg('out.container', 'Format', [['auto', 'AUTO (MP4)'], ['mov', 'MOV']], { lock: true, adv: true }),
            seg('out.quality', 'Live preview quality', [['50', '50%'], ['75', '75%'], ['100', '100%']]),
          ],
        },
        {
          title: 'Include in export', controls: [
            t('out.incHud', 'Blob HUD'), t('out.incStrobe', 'Strobe'), t('out.incDof', 'Depth of field'),
          ],
        },
        { title: 'Render', custom: 'renderBox' },
        { title: 'Scenes', custom: 'scenes' },
      ],
    },

    /* ============ 14 TOOLS — UTILITY + CONNECTIVITY ============ */
    {
      id: 'tools', tab: 'Tools', title: 'TOOLS', sub: '14 / UTILITY',
      icon: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.7-3.7a6 6 0 0 1-7.4 7.4l-6 6a2 2 0 1 1-3-3l6-6a6 6 0 0 1 7.4-7.4z"/>',
      sections: [
        {
          title: 'Speed & playback', controls: [
            r('v7.globalSpeed', 'Global speed', 10, 300, 5, '%'),
            t('v7.slowMo', 'Slow motion'),
            r('v7.slowMoSpeed', 'Slow-mo amount', 10, 90, 5, '%', { show: 'v7.slowMo' }),
            t('v7.freezeFrame', 'Freeze frame'),
            { type: 'hint', text: 'Global speed scales all animation and effect timing. Freeze holds the last frame.' },
          ],
        },
        {
          title: 'Resolution & performance', controls: [
            r('v7.resScale', 'Resolution scale', 25, 200, 25, '%'),
            sel('v7.fpsLimit', 'FPS limit', [['0', 'Unlimited'], ['60', '60'], ['30', '30'], ['24', '24']]),
            { type: 'hint', text: 'Lower resolution for better performance on older devices. FPS limit caps the frame rate.' },
          ],
        },
        {
          title: 'Screenshot', controls: [
            t('v7.screenshot', 'Take screenshot'),
            { type: 'hint', text: 'Saves the current canvas frame as a PNG file.' },
          ],
        },
        {
          title: 'Auto-pilot', closed: true, controls: [
            t('v7.autoPilot', 'Auto-pilot'),
            r('v7.autoPilotInterval', 'Interval', 3, 60, 1, 's', { show: 'v7.autoPilot' }),
            { type: 'hint', text: 'Randomly toggles visual effects on a timer. Great for hands-free ambient visuals.' },
          ],
        },
        {
          title: 'Performance recorder', closed: true, controls: [
            t('v7.perfRec', 'Record performance'),
            { type: 'hint', text: 'Records the canvas output as a WebM video file. Toggle off to save.' },
          ],
        },
        {
          title: 'Set recorder', closed: true, controls: [
            t('v7.setRec', 'Record set'),
            r('v7.setReplaySpeed', 'Replay speed', 0.25, 4, 0.25, 'x'),
            { type: 'hint', text: 'Records all parameter changes over time. Replay your entire set with instant replay.' },
          ],
        },
        {
          title: 'Instanced geometry', closed: true, controls: [
            t('v7.instanced', 'Instanced shapes'),
            sel('v7.instanceShape', 'Shape', [['cube', 'Cube'], ['sphere', 'Sphere'], ['torus', 'Torus'], ['tetra', 'Tetrahedron'], ['diamond', 'Diamond']], { show: 'v7.instanced' }),
            r('v7.instanceCount', 'Count', 10, 500, 10, '', { show: 'v7.instanced' }),
            r('v7.instanceSpread', 'Spread', 10, 100, 1, '%', { show: 'v7.instanced' }),
            sel('v7.instanceBand', 'Reacts to', BANDS, { show: 'v7.instanced' }),
          ],
        },
        {
          title: 'Wireframe morph', closed: true, controls: [
            t('v7.wireMorph', 'Wireframe morph'),
            r('v7.wireMorphSpeed', 'Speed', 1, 100, 1, '%', { show: 'v7.wireMorph' }),
            sel('v7.wireMorphShape', 'Shape', [['sphere', 'Sphere'], ['torus', 'Torus'], ['cube', 'Cube'], ['icosa', 'Icosahedron']], { show: 'v7.wireMorph' }),
          ],
        },
        {
          title: 'Multi-layer compositor', closed: true, controls: [
            t('v7.layers', 'Multi-layer'),
            r('v7.layerCount', 'Layers', 2, 6, 1, '', { show: 'v7.layers' }),
            sel('v7.layerBlend', 'Blend', [['screen', 'Screen'], ['add', 'Additive'], ['multiply', 'Multiply'], ['overlay', 'Overlay'], ['difference', 'Difference']], { show: 'v7.layers' }),
          ],
        },
        {
          title: 'FFT band splitter', closed: true, controls: [
            t('v7.fftBands', 'FFT band splitter'),
            r('v7.fftBandCount', 'Bands', 4, 32, 1, '', { show: 'v7.fftBands' }),
          ],
        },
        {
          title: 'Scene crossfader', closed: true, controls: [
            r('v7.crossfader', 'A ← → B', 0, 100, 1, '%'),
            r('v7.crossfadeTime', 'Transition time', 0.1, 10, 0.1, 's'),
          ],
        },
        {
          title: 'NDI / Spout output', closed: true, controls: [
            t('v7.ndiOut', 'NDI output'),
            { type: 'text', k: 'v7.ndiName', label: 'NDI source name', placeholder: 'XO LAB' },
            { type: 'hint', text: 'Streams to NDI-compatible receivers (desktop app only).' },
          ],
        },
        {
          title: 'Multi display', closed: true, controls: [
            t('v7.multiDisplay', 'Multi-display'),
            seg('v7.displayLayout', 'Layout', [['mirror', 'MIRROR'], ['extend', 'EXTEND'], ['quad', 'QUAD']], { show: 'v7.multiDisplay' }),
          ],
        },
        {
          title: 'Collab mode', closed: true, controls: [
            t('v7.collab', 'WebRTC collab'),
            { type: 'text', k: 'v7.collabRoom', label: 'Room name', placeholder: 'my-room' },
            seg('v7.collabRole', 'Role', [['host', 'HOST'], ['guest', 'GUEST']], { show: 'v7.collab' }),
          ],
        },
        {
          title: 'Phone as controller', closed: true, controls: [
            t('v7.phoneCtrl', 'Phone controller'),
            { type: 'text', k: 'v7.phoneCode', label: 'Connection code', placeholder: 'auto-generated' },
          ],
        },
        {
          title: 'Gesture recorder', closed: true, controls: [
            t('v7.gestureRec', 'Record gestures'),
            t('v7.gestureLoop', 'Loop playback', { show: 'v7.gestureRec' }),
            r('v7.gestureSlots', 'Slots', 1, 8, 1, '', { show: 'v7.gestureRec' }),
          ],
        },
        {
          title: 'AI scene generator', closed: true, controls: [
            t('v7.aiScene', 'AI auto-scene'),
            { type: 'text', k: 'v7.aiPrompt', label: 'Describe your scene', placeholder: 'dark techno club with lasers' },
          ],
        },
        {
          title: 'Theme engine', closed: true, controls: [
            seg('v7.theme', 'UI Theme', [['dark', 'DARK'], ['light', 'LIGHT'], ['neon', 'NEON'], ['custom', 'CUSTOM']]),
            c('v7.customBg', 'Background', { show: 'v7.theme=custom' }),
            c('v7.customAccent', 'Accent', { show: 'v7.theme=custom' }),
          ],
        },
      ],
    },
  ];
})();

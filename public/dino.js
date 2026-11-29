(() => {
  'use strict';

  // =========================================================================
  // AUTHENTIC CHROME DINO PIXEL-ART SPRITES (1-bit pixel matrices)
  // =========================================================================
  const SPRITES = {
    // 20x22 Classic Chrome T-Rex (standing)
    dinoIdle: [
      '..........########..',
      '.........##########.',
      '.........##.#######.',
      '.........##########.',
      '.........##########.',
      '.........#####......',
      '.........########...',
      '........######......',
      '#......#######......',
      '#.....##########....',
      '##...###########.#..',
      '###.############....',
      '################....',
      '################....',
      '.##############.....',
      '..############......',
      '...##########.......',
      '....###..###........',
      '....##....##........',
      '....##....##........',
      '....###...###.......',
      '....................'
    ],
    // Blinking eye frame
    dinoBlink: [
      '..........########..',
      '.........##########.',
      '.........##########.',
      '.........##########.',
      '.........##########.',
      '.........#####......',
      '.........########...',
      '........######......',
      '#......#######......',
      '#.....##########....',
      '##...###########.#..',
      '###.############....',
      '################....',
      '################....',
      '.##############.....',
      '..############......',
      '...##########.......',
      '....###..###........',
      '....##....##........',
      '....##....##........',
      '....###...###.......',
      '....................'
    ],
    // Running frame 1 (left leg up)
    dinoRun1: [
      '..........########..',
      '.........##########.',
      '.........##.#######.',
      '.........##########.',
      '.........##########.',
      '.........#####......',
      '.........########...',
      '........######......',
      '#......#######......',
      '#.....##########....',
      '##...###########.#..',
      '###.############....',
      '################....',
      '################....',
      '.##############.....',
      '..############......',
      '...##########.......',
      '....###..###........',
      '....###...##........',
      '..........##........',
      '..........###.......',
      '....................'
    ],
    // Running frame 2 (right leg up)
    dinoRun2: [
      '..........########..',
      '.........##########.',
      '.........##.#######.',
      '.........##########.',
      '.........##########.',
      '.........#####......',
      '.........########...',
      '........######......',
      '#......#######......',
      '#.....##########....',
      '##...###########.#..',
      '###.############....',
      '################....',
      '################....',
      '.##############.....',
      '..############......',
      '...##########.......',
      '....###..###........',
      '....##....###.......',
      '....##..............',
      '....###.............',
      '....................'
    ],
    // Crashed / Dead T-Rex (wide shocked eye)
    dinoDead: [
      '..........########..',
      '.........##...#####.',
      '.........##.#.#####.',
      '.........##...#####.',
      '.........##########.',
      '.........#####......',
      '.........########...',
      '........######......',
      '#......#######......',
      '#.....##########....',
      '##...###########.#..',
      '###.############....',
      '################....',
      '################....',
      '.##############.....',
      '..############......',
      '...##########.......',
      '....###..###........',
      '....##....##........',
      '....##....##........',
      '....###...###.......',
      '....................'
    ],
    // Ducking frame 1 (26x13)
    dinoDuck1: [
      '................########..',
      '...............##########.',
      '#.............###.#######.',
      '##.....##################.',
      '#########################.',
      '.########################.',
      '..#################.......',
      '...################.......',
      '....#############.........',
      '.....###....###...........',
      '.....###.....##...........',
      '.............##...........',
      '.............###..........'
    ],
    // Ducking frame 2 (26x13)
    dinoDuck2: [
      '................########..',
      '...............##########.',
      '#.............###.#######.',
      '##.....##################.',
      '#########################.',
      '.########################.',
      '..#################.......',
      '...################.......',
      '....#############.........',
      '.....###....###...........',
      '.....##......###..........',
      '.....##...................',
      '.....###..................'
    ],
    // Small Cactus (9x18)
    cactusSmall: [
      '....#....',
      '...###...',
      '...###...',
      '#..###...',
      '##.###..#',
      '##.###.##',
      '##.###.##',
      '##.###.##',
      '######.##',
      '.########',
      '...######',
      '...###...',
      '...###...',
      '...###...',
      '...###...',
      '...###...',
      '...###...',
      '...###...'
    ],
    // Large Cactus (12x25)
    cactusLarge: [
      '.....##.....',
      '....####....',
      '....####....',
      '....####....',
      '#...####....',
      '##..####...#',
      '##..####..##',
      '##..####..##',
      '##..####..##',
      '##..####..##',
      '##..####..##',
      '########..##',
      '.#######.###',
      '..##########',
      '....#######.',
      '....####....',
      '....####....',
      '....####....',
      '....####....',
      '....####....',
      '....####....',
      '....####....',
      '....####....',
      '....####....',
      '....####....'
    ],
    // Pterodactyl wings down (21x16)
    ptero1: [
      '......##.............',
      '.....###.............',
      '....####.............',
      '...#####.............',
      '..######.............',
      '.#######.............',
      '########.............',
      '....##############...',
      '......###############',
      '........##########...',
      '........######.......',
      '........#####........',
      '........####.........',
      '........###..........',
      '........##...........',
      '........#............'
    ],
    // Pterodactyl wings up (21x16)
    ptero2: [
      '........#............',
      '........##...........',
      '........###..........',
      '........####.........',
      '........#####........',
      '........######.......',
      '......###............',
      '....#####............',
      '..#################..',
      '#####################',
      '....##############...',
      '......##########.....',
      '.....................',
      '.....................',
      '.....................',
      '.....................'
    ],
    // Cloud (24x7)
    cloud: [
      '........######..........',
      '......##########........',
      '....##############......',
      '..##################....',
      '.#####################..',
      '########################',
      '..####################..'
    ],
    // Restart icon (16x14)
    restart: [
      '.....######.....',
      '...##......##...',
      '..#..........#..',
      '.#............#.',
      '.#...........###',
      '.#............#.',
      '.#..............',
      '.#..............',
      '.#............#.',
      '..#..........#..',
      '...##......##...',
      '.....######.....',
      '................',
      '................'
    ]
  };

  function drawMatrix(ctx, matrix, x, y, pixelSize, color) {
    ctx.fillStyle = color;
    const rx = Math.round(x);
    const ry = Math.round(y);
    for (let r = 0; r < matrix.length; r++) {
      const row = matrix[r];
      let runStart = -1;
      for (let c = 0; c <= row.length; c++) {
        if (c < row.length && row[c] === '#') {
          if (runStart === -1) runStart = c;
        } else if (runStart !== -1) {
          ctx.fillRect(
            rx + runStart * pixelSize,
            ry + r * pixelSize,
            (c - runStart) * pixelSize,
            pixelSize
          );
          runStart = -1;
        }
      }
    }
  }

  // =========================================================================
  // CLASSIC 8-BIT CHROME DINO WEB AUDIO SOUNDS
  // =========================================================================
  class RetroSFX {
    constructor() {
      this.ctx = null;
      this.muted = false;
    }

    unlock() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }

    beep(freq, duration, type = 'square', gainVal = 0.08, delay = 0) {
      if (this.muted || !this.ctx) return;
      try {
        const now = this.ctx.currentTime + delay;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(gainVal, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + duration);
      } catch (_) {}
    }

    jump() {
      this.beep(520, 0.08, 'square', 0.07);
    }

    milestone() {
      this.beep(587.33, 0.075, 'square', 0.08, 0);
      this.beep(880, 0.16, 'square', 0.08, 0.085);
    }

    hit() {
      this.beep(170, 0.14, 'sawtooth', 0.11, 0);
      this.beep(110, 0.18, 'square', 0.09, 0.06);
    }
  }

  // =========================================================================
  // FX OVERLAY (Particles, Shockwaves, Speed Lines for #1 Mode)
  // =========================================================================
  class PhonkFX {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.particles = [];
      this.rings = [];
      this.speedLines = [];
      this.active = false;
      this.w = 1;
      this.h = 1;
      this.dpr = 1;
    }

    resize(w, h, dpr) {
      this.w = w;
      this.h = h;
      this.dpr = dpr;
      this.canvas.width = Math.max(1, Math.floor(w * dpr));
      this.canvas.height = Math.max(1, Math.floor(h * dpr));
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    triggerBurst(originX, originY) {
      this.active = true;
      const colors = ['#ff1e56', '#ffac41', '#ffe761', '#00f0ff', '#8c52ff', '#ffffff'];

      // Shockwave rings
      this.rings.push(
        { x: originX, y: originY, r: 10, maxR: Math.max(this.w, this.h) * 0.85, alpha: 0.95, color: '#ff1e56', width: 5 },
        { x: originX, y: originY, r: 4, maxR: Math.max(this.w, this.h) * 0.65, alpha: 0.85, color: '#ffe761', width: 3 }
      );

      // Explosive confetti & pixel sparks
      for (let i = 0; i < 85; i++) {
        const angle = (Math.PI * 2 * i) / 85 + (Math.random() - 0.5) * 0.3;
        const speed = 2.5 + Math.random() * 8.5;
        this.particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 2.2,
          size: 3 + Math.random() * 5,
          color: colors[i % colors.length],
          alpha: 1,
          life: 0.9 + Math.random() * 0.8,
          gravity: 0.16,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 0.25
        });
      }

      // Top shower sparks
      for (let i = 0; i < 36; i++) {
        this.particles.push({
          x: Math.random() * this.w,
          y: -10 - Math.random() * 40,
          vx: (Math.random() - 0.5) * 2.5,
          vy: 2 + Math.random() * 4.5,
          size: 4 + Math.random() * 4,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          life: 1.4 + Math.random() * 0.9,
          gravity: 0.08,
          rot: Math.random() * Math.PI,
          vrot: (Math.random() - 0.5) * 0.2
        });
      }
    }

    emitTrail(x, y) {
      if (!this.active) return;
      const colors = ['#ff1e56', '#ffac41', '#8c52ff', '#00f0ff'];
      for (let i = 0; i < 2; i++) {
        this.particles.push({
          x: x + (Math.random() - 0.5) * 10,
          y: y + (Math.random() - 0.5) * 14,
          vx: -2.2 - Math.random() * 3.2,
          vy: (Math.random() - 0.5) * 1.4,
          size: 2.5 + Math.random() * 3.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 0.85,
          life: 0.32 + Math.random() * 0.2,
          gravity: -0.02,
          rot: 0,
          vrot: 0
        });
      }

      if (Math.random() < 0.35) {
        this.speedLines.push({
          x: this.w + 20,
          y: Math.random() * this.h,
          len: 35 + Math.random() * 75,
          speed: 14 + Math.random() * 14,
          color: Math.random() < 0.5 ? 'rgba(255,30,86,0.28)' : 'rgba(140,82,255,0.25)'
        });
      }
    }

    stop() {
      this.active = false;
    }

    clear() {
      this.active = false;
      this.particles = [];
      this.rings = [];
      this.speedLines = [];
      this.ctx.clearRect(0, 0, this.w, this.h);
    }

    updateAndDraw(dt) {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.w, this.h);

      // Speed lines
      for (let i = this.speedLines.length - 1; i >= 0; i--) {
        const l = this.speedLines[i];
        l.x -= l.speed * dt;
        ctx.strokeStyle = l.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(l.x, l.y);
        ctx.lineTo(l.x + l.len, l.y);
        ctx.stroke();
        if (l.x + l.len < 0) this.speedLines.splice(i, 1);
      }

      // Shockwave rings
      for (let i = this.rings.length - 1; i >= 0; i--) {
        const r = this.rings[i];
        r.r += (r.maxR - r.r) * 0.12 * dt + 4 * dt;
        r.alpha -= 0.032 * dt;
        if (r.alpha <= 0) {
          this.rings.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, r.alpha);
        ctx.strokeStyle = r.color;
        ctx.lineWidth = r.width;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Particles
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const p = this.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += p.gravity * dt;
        p.rot += p.vrot * dt;
        p.life -= 0.016 * dt;
        if (p.life <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.min(1, p.life * 1.4) * p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }
    }
  }

  // =========================================================================
  // AUTHENTIC CHROME DINOSAUR GAME ENGINE
  // =========================================================================
  class ChromeDinoGame {
    constructor(canvas, fxCanvas, callbacks = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.fx = new PhonkFX(fxCanvas);
      this.sfx = new RetroSFX();
      this.callbacks = callbacks;

      // Logical dimensions (updated on resize)
      this.viewW = 600;
      this.viewH = 240;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.pixel = 2; // Crisp 2px pixel size

      // Game constants (authentic Chrome Dino physics)
      this.GRAVITY = 0.62;
      this.JUMP_VELOCITY = -11.6;
      this.MIN_JUMP_VELOCITY = -6.2;
      this.START_SPEED = 6.0;
      this.MAX_SPEED = 13.5;
      this.ACCELERATION = 0.0012;

      // State
      this.state = 'IDLE'; // IDLE | PLAYING | GAMEOVER
      this.speed = this.START_SPEED;
      this.distance = 0;
      this.score = 0;
      this.hiScore = Number(localStorage.getItem('dino_hi_score') || 0);
      this.lastMilestone = 0;
      this.milestoneFlashTimer = 0;
      this.milestoneScore = 0;
      this.gameOverLockUntil = 0;

      // Night mode (inverts every 700 pts, lasts 250 pts)
      this.nightProgress = 0; // 0 = day, 1 = night
      this.isNight = false;
      this.nightStartScore = 0;
      this.moonPhase = 0;
      this.moonX = 400;
      this.stars = [];

      // Dino physics
      this.groundY = 190;
      this.dino = {
        x: 36,
        y: 0,
        vy: 0,
        jumping: false,
        ducking: false,
        speedDrop: false,
        animTimer: 0,
        frame: 0,
        blinkTimer: 0,
        blinking: false
      };

      // World objects
      this.obstacles = [];
      this.clouds = [];
      this.groundBumps = [];
      this.nextObstacleGap = 240;
      this.phonkMode = false;

      // Loop
      this.lastTime = 0;
      this.rafId = null;

      this.resize();
      this.initScenery();
      this.resetDinoPosition();
      this.startLoop();
    }

    resize() {
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this.viewW = Math.max(280, Math.floor(rect.width));
      this.viewH = Math.max(180, Math.floor(rect.height));
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);

      this.canvas.width = Math.floor(this.viewW * this.dpr);
      this.canvas.height = Math.floor(this.viewH * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.ctx.imageSmoothingEnabled = false;

      this.fx.resize(this.viewW, this.viewH, this.dpr);

      // Keep crisp authentic scale on both mobile & desktop
      this.pixel = this.viewW < 420 ? 2 : 2.3;
      this.groundY = Math.floor(this.viewH * 0.78);
      this.dino.x = Math.max(22, Math.floor(this.viewW * 0.08));

      if (!this.dino.jumping) {
        this.resetDinoPosition();
      }
    }

    initScenery() {
      this.clouds = [];
      for (let i = 0; i < 4; i++) {
        this.clouds.push({
          x: Math.random() * this.viewW,
          y: 26 + Math.random() * (this.groundY * 0.42),
          speed: 0.4 + Math.random() * 0.35
        });
      }

      this.groundBumps = [];
      for (let i = 0; i < 42; i++) {
        this.groundBumps.push({
          x: Math.random() * this.viewW,
          yOffset: 4 + Math.floor(Math.random() * 11),
          w: 2 + Math.floor(Math.random() * 6),
          bump: Math.random() < 0.22
        });
      }

      this.stars = [];
      for (let i = 0; i < 10; i++) {
        this.stars.push({
          x: Math.random() * this.viewW,
          y: 22 + Math.random() * (this.groundY * 0.5),
          phase: Math.random() * Math.PI * 2
        });
      }
      this.moonX = this.viewW * 0.72;
    }

    getDinoHeight() {
      const rows = this.dino.ducking && !this.dino.jumping ? 13 : 22;
      return rows * this.pixel;
    }

    getDinoWidth() {
      const cols = this.dino.ducking && !this.dino.jumping ? 26 : 20;
      return cols * this.pixel;
    }

    resetDinoPosition() {
      this.dino.y = this.groundY - 22 * this.pixel;
      this.dino.vy = 0;
      this.dino.jumping = false;
      this.dino.ducking = false;
      this.dino.speedDrop = false;
    }

    setPhonkMode(enabled) {
      const wasEnabled = this.phonkMode;
      this.phonkMode = enabled;
      // Mute tiny retro jump beeps slightly when phonk blasts so music stays crisp
      this.sfx.muted = enabled;
      if (enabled && !wasEnabled) {
        const cx = this.dino.x + this.getDinoWidth() * 0.5;
        const cy = this.dino.y + this.getDinoHeight() * 0.5;
        this.fx.triggerBurst(cx, cy);
      } else if (!enabled) {
        this.fx.stop();
      }
    }

    startNewRun() {
      this.sfx.unlock();
      this.state = 'PLAYING';
      this.speed = this.START_SPEED;
      this.distance = 0;
      this.score = 0;
      this.lastMilestone = 0;
      this.milestoneFlashTimer = 0;
      this.obstacles = [];
      this.nextObstacleGap = Math.max(220, this.viewW * 0.65);
      this.isNight = false;
      this.nightProgress = 0;
      this.nightStartScore = 0;
      this.phonkMode = false;
      this.sfx.muted = false;
      this.fx.clear();
      this.resetDinoPosition();

      if (this.callbacks.onRunStart) {
        this.callbacks.onRunStart();
      }
    }

    pressJump() {
      this.sfx.unlock();

      if (this.state === 'IDLE') {
        if (this.callbacks.canStart && !this.callbacks.canStart()) {
          return;
        }
        this.startNewRun();
        this.doJump();
        return;
      }

      if (this.state === 'GAMEOVER') {
        if (performance.now() < this.gameOverLockUntil) return;
        if (this.callbacks.canStart && !this.callbacks.canStart()) {
          return;
        }
        this.startNewRun();
        this.doJump();
        return;
      }

      if (this.state === 'PLAYING' && !this.dino.jumping) {
        this.doJump();
      }
    }

    releaseJump() {
      if (this.dino.jumping && this.dino.vy < this.MIN_JUMP_VELOCITY) {
        this.dino.vy = this.MIN_JUMP_VELOCITY;
      }
    }

    doJump() {
      this.dino.jumping = true;
      this.dino.ducking = false;
      this.dino.speedDrop = false;
      this.dino.vy = this.JUMP_VELOCITY;
      this.sfx.jump();
    }

    setDuck(active) {
      if (this.state !== 'PLAYING') {
        this.dino.ducking = false;
        return;
      }
      if (active) {
        if (this.dino.jumping) {
          this.dino.speedDrop = true;
        } else {
          this.dino.ducking = true;
          this.dino.y = this.groundY - 13 * this.pixel;
        }
      } else {
        this.dino.speedDrop = false;
        if (this.dino.ducking) {
          this.dino.ducking = false;
          if (!this.dino.jumping) {
            this.dino.y = this.groundY - 22 * this.pixel;
          }
        }
      }
    }

    spawnObstacle() {
      const canPtero = this.score >= 450 && Math.random() < 0.24;
      const p = this.pixel;

      if (canPtero) {
        // 3 authentic Chrome pterodactyl heights
        const heights = [
          this.groundY - 16 * p - 4,     // low (jump over)
          this.groundY - 28 * p,         // mid (jump or duck)
          this.groundY - 40 * p          // high (duck under)
        ];
        const y = heights[Math.floor(Math.random() * heights.length)];
        this.obstacles.push({
          type: 'ptero',
          x: this.viewW + 24,
          y,
          w: 21 * p,
          h: 16 * p,
          wingTimer: 0,
          wingFrame: 0,
          speedOffset: Math.random() < 0.5 ? 0.8 : -0.5
        });
      } else {
        const isLarge = this.score > 120 && Math.random() < 0.48;
        const maxCount = this.speed > 8.5 ? 3 : (this.score > 80 ? 2 : 1);
        const count = 1 + Math.floor(Math.random() * maxCount);
        const sprite = isLarge ? SPRITES.cactusLarge : SPRITES.cactusSmall;
        const singleW = sprite[0].length * p;
        const singleH = sprite.length * p;
        const overlap = Math.floor(p * 1.2);
        const totalW = singleW * count - overlap * (count - 1);

        this.obstacles.push({
          type: isLarge ? 'cactusLarge' : 'cactusSmall',
          sprite,
          count,
          singleW,
          overlap,
          x: this.viewW + 24,
          y: this.groundY - singleH + 2,
          w: totalW,
          h: singleH
        });
      }

      // Authentic Chrome Dino gap scaling
      const minGap = Math.max(150, this.speed * 24 + 70);
      const maxGap = minGap * 1.65;
      this.nextObstacleGap = minGap + Math.random() * (maxGap - minGap);
    }

    checkCollision(obs) {
      // Forgiving inner hitboxes like original Chromium runner
      const p = this.pixel;
      const dinoW = this.getDinoWidth();
      const dinoH = this.getDinoHeight();

      const dx = this.dino.x + 4 * p;
      const dy = this.dino.y + 3 * p;
      const dw = dinoW - 9 * p;
      const dh = dinoH - 5 * p;

      const ox = obs.x + 3 * p;
      const oy = obs.y + 3 * p;
      const ow = obs.w - 6 * p;
      const oh = obs.h - 5 * p;

      return dx < ox + ow && dx + dw > ox && dy < oy + oh && dy + dh > oy;
    }

    handleGameOver() {
      this.state = 'GAMEOVER';
      this.gameOverLockUntil = performance.now() + 360;
      this.sfx.muted = false;
      this.sfx.hit();

      if (this.score > this.hiScore) {
        this.hiScore = this.score;
        localStorage.setItem('dino_hi_score', String(this.hiScore));
      }

      if (this.callbacks.onGameOver) {
        this.callbacks.onGameOver(this.score);
      }
    }

    update(dt) {
      // Idle blink animation
      if (this.state === 'IDLE') {
        this.dino.blinkTimer += dt;
        if (this.dino.blinkTimer > 150) {
          this.dino.blinking = true;
          if (this.dino.blinkTimer > 162) {
            this.dino.blinking = false;
            this.dino.blinkTimer = 0;
          }
        }
        this.fx.updateAndDraw(dt);
        return;
      }

      if (this.state === 'GAMEOVER') {
        this.fx.updateAndDraw(dt);
        return;
      }

      // PLAYING state
      if (this.speed < this.MAX_SPEED) {
        this.speed = Math.min(this.MAX_SPEED, this.speed + this.ACCELERATION * dt);
      }

      // Score calculation (exact Chrome Dino cadence)
      this.distance += this.speed * dt;
      const newScore = Math.floor(this.distance * 0.025);
      if (newScore !== this.score) {
        this.score = newScore;

        // 100-point milestone beep & flash
        if (this.score > 0 && Math.floor(this.score / 100) > this.lastMilestone) {
          this.lastMilestone = Math.floor(this.score / 100);
          this.milestoneScore = this.lastMilestone * 100;
          this.milestoneFlashTimer = 64;
          this.sfx.milestone();
        }

        // Day/Night cycle every 700 points
        if (!this.isNight && this.score >= 700 && this.score % 700 < 5 && this.score - this.nightStartScore >= 600) {
          this.isNight = true;
          this.nightStartScore = this.score;
          this.moonPhase = (this.moonPhase + 1) % 6;
        } else if (this.isNight && this.score - this.nightStartScore >= 250) {
          this.isNight = false;
        }

        if (this.callbacks.onScore) {
          this.callbacks.onScore(this.score);
        }
      }

      // Smooth day/night blend
      const targetNight = this.isNight ? 1 : 0;
      this.nightProgress += (targetNight - this.nightProgress) * Math.min(1, 0.04 * dt);

      if (this.milestoneFlashTimer > 0) {
        this.milestoneFlashTimer -= dt;
      }

      // Dino jump / gravity physics
      const standingY = this.groundY - 22 * this.pixel;
      const duckingY = this.groundY - 13 * this.pixel;

      if (this.dino.jumping) {
        const grav = this.dino.speedDrop ? this.GRAVITY * 3.1 : this.GRAVITY;
        this.dino.y += this.dino.vy * dt;
        this.dino.vy += grav * dt;

        const floorY = this.dino.ducking ? duckingY : standingY;
        if (this.dino.y >= floorY) {
          this.dino.y = floorY;
          this.dino.vy = 0;
          this.dino.jumping = false;
          this.dino.speedDrop = false;
        }
      } else {
        this.dino.y = this.dino.ducking ? duckingY : standingY;
        this.dino.animTimer += dt * (this.speed / 6);
        if (this.dino.animTimer >= 5.5) {
          this.dino.animTimer = 0;
          this.dino.frame = this.dino.frame === 0 ? 1 : 0;
        }
      }

      // Clouds
      for (const c of this.clouds) {
        c.x -= (c.speed + this.speed * 0.12) * dt;
        if (c.x < -70) {
          c.x = this.viewW + 30 + Math.random() * 80;
          c.y = 24 + Math.random() * (this.groundY * 0.42);
        }
      }

      // Moon & Stars
      if (this.nightProgress > 0.05) {
        this.moonX -= 0.25 * dt;
        if (this.moonX < -40) this.moonX = this.viewW + 40;
      }

      // Ground bumps
      for (const g of this.groundBumps) {
        g.x -= this.speed * dt;
        if (g.x + g.w < 0) {
          g.x = this.viewW + Math.random() * 25;
          g.yOffset = 4 + Math.floor(Math.random() * 11);
          g.w = 2 + Math.floor(Math.random() * 6);
          g.bump = Math.random() < 0.22;
        }
      }

      // Obstacles
      this.nextObstacleGap -= this.speed * dt;
      if (this.nextObstacleGap <= 0) {
        this.spawnObstacle();
      }

      for (let i = this.obstacles.length - 1; i >= 0; i--) {
        const obs = this.obstacles[i];
        const moveSpeed = obs.type === 'ptero' ? this.speed + obs.speedOffset : this.speed;
        obs.x -= moveSpeed * dt;

        if (obs.type === 'ptero') {
          obs.wingTimer += dt;
          if (obs.wingTimer >= 10) {
            obs.wingTimer = 0;
            obs.wingFrame = obs.wingFrame === 0 ? 1 : 0;
          }
        }

        if (this.checkCollision(obs)) {
          this.handleGameOver();
          break;
        }

        if (obs.x + obs.w < -30) {
          this.obstacles.splice(i, 1);
        }
      }

      // Phonk #1 Trail FX
      if (this.phonkMode) {
        this.fx.emitTrail(this.dino.x + 6, this.dino.y + this.getDinoHeight() * 0.55);
      }
      this.fx.updateAndDraw(dt);
    }

    lerpColor(dayRgb, nightRgb, t) {
      const r = Math.round(dayRgb[0] + (nightRgb[0] - dayRgb[0]) * t);
      const g = Math.round(dayRgb[1] + (nightRgb[1] - dayRgb[1]) * t);
      const b = Math.round(dayRgb[2] + (nightRgb[2] - dayRgb[2]) * t);
      return `rgb(${r},${g},${b})`;
    }

    draw() {
      const ctx = this.ctx;
      const t = this.nightProgress;

      const bgColor = this.lerpColor([247, 247, 247], [24, 24, 28], t);
      const fgColor = this.lerpColor([83, 83, 83], [228, 228, 228], t);
      const cloudColor = this.lerpColor([216, 216, 216], [62, 62, 72], t);
      const hiColor = this.lerpColor([118, 118, 118], [160, 160, 170], t);

      // Background
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, this.viewW, this.viewH);

      // Night Stars & Moon
      if (t > 0.08) {
        ctx.save();
        ctx.globalAlpha = t * 0.85;
        ctx.fillStyle = '#e4e4e4';
        for (const s of this.stars) {
          const twinkle = 0.5 + 0.5 * Math.sin(performance.now() * 0.004 + s.phase);
          ctx.globalAlpha = t * (0.35 + 0.65 * twinkle);
          ctx.fillRect(Math.round(s.x), Math.round(s.y), 2, 2);
        }
        // Crescent moon
        ctx.globalAlpha = t * 0.9;
        ctx.beginPath();
        ctx.arc(this.moonX, 42, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = bgColor;
        ctx.beginPath();
        ctx.arc(this.moonX + 5, 39, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Clouds
      for (const c of this.clouds) {
        drawMatrix(ctx, SPRITES.cloud, c.x, c.y, Math.max(1.5, this.pixel * 0.8), cloudColor);
      }

      // Horizon ground line
      ctx.fillStyle = fgColor;
      ctx.fillRect(0, this.groundY, this.viewW, 2);
      for (const g of this.groundBumps) {
        if (g.bump) {
          ctx.fillRect(Math.round(g.x), this.groundY - 2, g.w, 2);
        } else {
          ctx.fillRect(Math.round(g.x), this.groundY + g.yOffset, g.w, 2);
        }
      }

      // Obstacles
      for (const obs of this.obstacles) {
        if (obs.type === 'ptero') {
          const mat = obs.wingFrame === 0 ? SPRITES.ptero1 : SPRITES.ptero2;
          drawMatrix(ctx, mat, obs.x, obs.y, this.pixel, fgColor);
        } else {
          for (let k = 0; k < obs.count; k++) {
            const ox = obs.x + k * (obs.singleW - obs.overlap);
            drawMatrix(ctx, obs.sprite, ox, obs.y, this.pixel, fgColor);
          }
        }
      }

      // Dinosaur sprite
      let dinoSprite = SPRITES.dinoIdle;
      if (this.state === 'GAMEOVER') {
        dinoSprite = SPRITES.dinoDead;
      } else if (this.state === 'IDLE') {
        dinoSprite = this.dino.blinking ? SPRITES.dinoBlink : SPRITES.dinoIdle;
      } else if (this.dino.jumping) {
        dinoSprite = SPRITES.dinoIdle;
      } else if (this.dino.ducking) {
        dinoSprite = this.dino.frame === 0 ? SPRITES.dinoDuck1 : SPRITES.dinoDuck2;
      } else {
        dinoSprite = this.dino.frame === 0 ? SPRITES.dinoRun1 : SPRITES.dinoRun2;
      }

      // Neon aura behind Dino during #1 Phonk mode
      if (this.phonkMode && this.state === 'PLAYING') {
        ctx.save();
        ctx.shadowColor = '#ff1e56';
        ctx.shadowBlur = 14;
        drawMatrix(ctx, dinoSprite, this.dino.x, this.dino.y, this.pixel, fgColor);
        ctx.restore();
      } else {
        drawMatrix(ctx, dinoSprite, this.dino.x, this.dino.y, this.pixel, fgColor);
      }

      // Authentic Chrome HI + Scoreboard (top right)
      ctx.save();
      ctx.font = `bold ${this.viewW < 400 ? 11 : 13}px "Press Start 2P", monospace`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'top';

      const pad = 14;
      const topY = 12;
      const showScore =
        this.milestoneFlashTimer <= 0 || Math.floor(this.milestoneFlashTimer / 8) % 2 === 0;
      const displayNum = this.milestoneFlashTimer > 0 ? this.milestoneScore : this.score;
      const scoreStr = String(Math.min(99999, displayNum)).padStart(5, '0');

      if (showScore) {
        ctx.fillStyle = this.phonkMode ? '#ff1e56' : fgColor;
        ctx.fillText(scoreStr, this.viewW - pad, topY);
      }

      if (this.hiScore > 0) {
        const hiStr = `HI ${String(Math.min(99999, this.hiScore)).padStart(5, '0')}`;
        ctx.fillStyle = hiColor;
        ctx.fillText(hiStr, this.viewW - pad - (this.viewW < 400 ? 74 : 88), topY);
      }
      ctx.restore();

      // Authentic Chrome GAME OVER + Restart icon
      if (this.state === 'GAMEOVER') {
        ctx.save();
        ctx.fillStyle = fgColor;
        ctx.font = `bold ${this.viewW < 400 ? 13 : 16}px "Press Start 2P", monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('G A M E   O V E R', this.viewW / 2, this.viewH * 0.36);

        const iconPixel = 2;
        const iconW = 16 * iconPixel;
        const iconH = 14 * iconPixel;
        drawMatrix(
          ctx,
          SPRITES.restart,
          this.viewW / 2 - iconW / 2,
          this.viewH * 0.48 - iconH / 2,
          iconPixel,
          fgColor
        );
        ctx.restore();
      }
    }

    startLoop() {
      const tick = (now) => {
        if (!this.lastTime) this.lastTime = now;
        const rawDelta = now - this.lastTime;
        this.lastTime = now;
        // Normalize to 60fps steps, clamped for tab-switch safety
        const dt = Math.min(rawDelta / 16.6667, 2.5);

        this.update(dt);
        this.draw();
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }
  }

  window.ChromeDinoGame = ChromeDinoGame;
})();

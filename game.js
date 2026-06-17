(() => {
  "use strict";

  const W = 480;
  const H = 720;
  const RESOLUTION_SCALE = 2;
  const LEVEL_SECONDS = 120;
  const ULTIMATE_MAX = 10;
  const ULTIMATE_RADIUS = W * 0.7;
  const TWO_PI = Math.PI * 2;

  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const screen = document.getElementById("screen");
  const startButton = document.getElementById("startButton");
  canvas.width = W * RESOLUTION_SCALE;
  canvas.height = H * RESOLUTION_SCALE;
  ctx.setTransform(RESOLUTION_SCALE, 0, 0, RESOLUTION_SCALE, 0, 0);
  ctx.imageSmoothingEnabled = false;

  const palette = {
    ink: "#f8f5d9",
    space0: "#07071a",
    space1: "#101b36",
    space2: "#25396f",
    cyan: "#65f2ff",
    blue: "#3978ff",
    navy: "#172a59",
    gold: "#ffd166",
    orange: "#ff8a3d",
    red: "#ff405f",
    rose: "#ff77a8",
    green: "#62f28f",
    lime: "#b6ff66",
    purple: "#7f5cff",
    violet: "#3f2d82",
    steel: "#98a8d8",
    white: "#ffffff",
  };

  const sprites = {
    player: {
      palette: {
        A: "#09101f",
        B: "#172a59",
        C: "#98a8d8",
        D: "#65f2ff",
        E: "#3978ff",
        F: "#ff8a3d",
        G: "#ff405f",
        H: "#f8f5d9",
        I: "#25396f",
      },
      rows: [
        "...............A...............",
        "..............ABA..............",
        ".............ABDBA.............",
        "............ABDDDBA............",
        "...........ABDDHDDCA...........",
        "..........ABBDDDDDBBA..........",
        ".........ABBCEEEEECBBA.........",
        "........ABCCEIIIIIICBBA........",
        ".......ABCCIEEEEEDICCBA........",
        "......ABBCIIEEEEEEEIICBBA......",
        ".....ABBCCIIICCCCIIIICCBA.....",
        "...AABBCCCIIICCCCIIIICCCBBAA...",
        "..ABCCCCCCCIICCCCIICCCCCCCBA..",
        ".ABCCCCCCCCCIICCIICCCCCCCCCBA.",
        "ABCCCCCGCCCCCIICCCCCGCCCCCCBA",
        "ABCCCCCGGCCCCBIBCCCCGGCCCCBA.",
        ".ABBBBCGGCCBBBIIBBBCCGGCBBA..",
        "...ABBBCGGGBBBAAABBBGGGCBA...",
        ".....ABBCCBBAFFAFFABBCCBBA....",
        ".......ABBCBAFFFFABCBBBA......",
        "........ABBAAFFFFAAABBA.......",
        ".........AABBFHHFHBBAA........",
        "..........ABBFHHFHBBA.........",
        "...........ABBIFFIBBA..........",
        "............ABBAABBA...........",
        ".............BA..AB............",
        "............F......F...........",
      ],
    },
    base: {
      palette: {
        A: "#65f2ff",
        B: "#7f5cff",
        C: "#f8f5d9",
        D: "#ff77a8",
        E: "#172a59",
      },
      rows: [
        ".....AAAA.....",
        "...AABBBBAA...",
        "..ABBBBBBBBA..",
        ".ABBCBBBCBBBA.",
        "ABBBBBBBBBBBBA",
        ".EEBBBBBBBBEE.",
        "...DEDEEDED...",
        "..D........D..",
      ],
    },
    medium: {
      palette: {
        A: "#ff77a8",
        B: "#7f5cff",
        C: "#f8f5d9",
        D: "#65f2ff",
        E: "#172a59",
        F: "#ff8a3d",
      },
      rows: [
        "........AA........",
        ".......ABBA.......",
        "......ABCCBA......",
        ".....ABBBBBBA.....",
        "...AABBDDDBBAA....",
        "..ABBBBDDDBBBBA...",
        ".ABBBBBDDDBBBBBA..",
        "ABBBBBBBBBBBBBBBA.",
        "...EEBBBBBBBEE....",
        "..E..BBFFFBB..E...",
        ".....BFFFFFB......",
        "......F...F.......",
      ],
    },
    heavy: {
      palette: {
        A: "#b6ff66",
        B: "#62f28f",
        C: "#3978ff",
        D: "#f8f5d9",
        E: "#172a59",
        F: "#ff405f",
      },
      rows: [
        ".......AAAAAA.......",
        "....AAABBBBBBAAA....",
        "..AABBBBBBBBBBBBAA..",
        ".ABBBBDDBBDDBBBBBA.",
        "ABBBBBBBBBBBBBBBBBA",
        ".EEBBBBCCCCBBBBEE..",
        "...EECCCCCCCCEE....",
        ".....F..F..F.......",
      ],
    },
    health: {
      palette: { A: "#62f28f", B: "#f8f5d9" },
      rows: [
        "..AA..AA..",
        ".ABBAABBA.",
        "ABBBBBBBBA",
        "ABBBBBBBBA",
        ".ABBBBBBA.",
        "..ABBBBA..",
        "...ABBA...",
        "....AA....",
      ],
    },
    missile: {
      palette: { A: "#ffd166", B: "#ff8a3d", C: "#f8f5d9" },
      rows: [
        "....CC....",
        "..CCBBCC..",
        ".CBBBBBBC.",
        ".CBAAAABC.",
        ".CBBBBBBC.",
        "..CCBBCC..",
        "....CC....",
      ],
    },
    laser: {
      palette: { A: "#65f2ff", B: "#f8f5d9", C: "#ff77a8" },
      rows: [
        "...BB...",
        "..BAAB..",
        ".BAAAAB.",
        "BAACAAB.",
        ".BAAAAB.",
        "..BAAB..",
        "...BB...",
      ],
    },
    rate: {
      palette: { A: "#65f2ff", B: "#f8f5d9", C: "#3978ff" },
      rows: [
        "..A...A..",
        ".ABA.ABA.",
        "ABBBABBBA",
        "..A...A..",
        ".ABA.ABA.",
        "ABBBABBBA",
      ],
    },
    triple: {
      palette: { A: "#65f2ff", B: "#ffd166", C: "#f8f5d9", D: "#3978ff" },
      rows: [
        "..A.C.A..",
        ".ABA.BA.",
        "ABBBDBBBA",
        "..A.D.A..",
        ".ABA.BA.",
        "ABBBDBBBA",
      ],
    },
    explosive: {
      palette: { A: "#ff8a3d", B: "#ffd166", C: "#f8f5d9", D: "#ff405f" },
      rows: [
        "...BDB...",
        ".BDAAADB.",
        "BDAAAAADB",
        "BAAACAAAB",
        "BDAAAAADB",
        ".BDAAADB.",
        "...BDB...",
      ],
    },
  };

  const game = {
    mode: "menu",
    time: 0,
    levelTime: 0,
    score: 0,
    player: null,
    boss: null,
    bossSpawned: false,
    cameraShake: 0,
    spawnTimer: 0,
    formationTimer: 4,
    enemies: [],
    playerShots: [],
    enemyShots: [],
    powerups: [],
    particles: [],
    blasts: [],
    stars: [],
    clouds: [],
    floatText: [],
    message: "",
    messageTimer: 0,
    lastFrame: 0,
  };

  const keys = new Set();

  class AudioEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.enabled = false;
      this.stepTimer = 0;
      this.step = 0;
      this.melody = [392, 0, 523, 0, 587, 523, 392, 0, 330, 0, 392, 440, 523, 0, 440, 0];
      this.bass = [98, 98, 0, 131, 98, 0, 147, 0, 82, 82, 0, 110, 82, 0, 147, 0];
    }

    start() {
      if (this.enabled) {
        return;
      }
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) {
        return;
      }
      this.ctx = new AudioContext();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.18;
      this.master.connect(this.ctx.destination);
      this.enabled = true;
    }

    update(dt, intensity) {
      if (!this.enabled) {
        return;
      }
      this.stepTimer -= dt;
      if (this.stepTimer > 0) {
        return;
      }
      const speed = intensity > 0.75 ? 0.105 : intensity > 0.45 ? 0.13 : 0.16;
      this.stepTimer += speed;
      const m = this.melody[this.step % this.melody.length];
      const b = this.bass[this.step % this.bass.length];
      if (b) this.tone(b, speed * 0.82, "square", 0.09, -18);
      if (m && this.step % 2 === 0) this.tone(m, speed * 0.74, "square", 0.055, 5);
      this.step += 1;
    }

    tone(freq, dur, type = "square", vol = 0.1, detune = 0) {
      if (!this.enabled) {
        return;
      }
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      osc.detune.value = detune;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain).connect(this.master);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    noise(dur = 0.18, vol = 0.12) {
      if (!this.enabled) {
        return;
      }
      const length = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / length);
      }
      const src = this.ctx.createBufferSource();
      const gain = this.ctx.createGain();
      gain.gain.value = vol;
      src.buffer = buffer;
      src.connect(gain).connect(this.master);
      src.start();
    }

    shoot() {
      this.tone(880, 0.055, "square", 0.06, Math.random() * 20 - 10);
    }

    missile() {
      this.tone(220, 0.12, "sawtooth", 0.08);
      this.tone(660, 0.08, "square", 0.045);
    }

    hit() {
      this.tone(170, 0.07, "sawtooth", 0.09);
    }

    explosion(strong = false) {
      this.noise(strong ? 0.32 : 0.18, strong ? 0.2 : 0.12);
      this.tone(strong ? 76 : 118, strong ? 0.32 : 0.16, "sawtooth", strong ? 0.18 : 0.1);
    }

    power() {
      this.tone(523, 0.08, "square", 0.08);
      setTimeout(() => this.tone(784, 0.1, "square", 0.08), 80);
      setTimeout(() => this.tone(1046, 0.14, "square", 0.08), 160);
    }

    ultimate() {
      this.noise(0.42, 0.22);
      this.tone(92, 0.42, "sawtooth", 0.2);
      setTimeout(() => this.tone(184, 0.2, "square", 0.13), 80);
      setTimeout(() => this.tone(368, 0.18, "square", 0.1), 180);
    }
  }

  const audio = new AudioEngine();

  class Player {
    constructor() {
      this.x = W / 2;
      this.y = H - 92;
      this.radius = 22;
      this.hp = 5;
      this.maxHp = 5;
      this.invulnerable = 0;
      this.fireCooldown = 0;
      this.weapon = "base";
      this.weaponTimer = 0;
      this.tripleTimer = 0;
      this.explosiveTimer = 0;
      this.fireRateStacks = 0;
      this.ultimate = 0;
      this.laserPulse = 0;
    }

    update(dt) {
      const left = keys.has("arrowleft") || keys.has("a");
      const right = keys.has("arrowright") || keys.has("d");
      const up = keys.has("arrowup") || keys.has("w");
      const down = keys.has("arrowdown") || keys.has("s");
      const firing = keys.has(" ") || keys.has("space");
      const speed = 235;
      let dx = (right ? 1 : 0) - (left ? 1 : 0);
      let dy = (down ? 1 : 0) - (up ? 1 : 0);
      if (dx || dy) {
        const len = Math.hypot(dx, dy);
        dx /= len;
        dy /= len;
      }
      this.x = clamp(this.x + dx * speed * dt, 48, W - 48);
      this.y = clamp(this.y + dy * speed * dt, H - 190, H - 56);
      this.invulnerable = Math.max(0, this.invulnerable - dt);
      this.fireCooldown = Math.max(0, this.fireCooldown - dt);
      this.laserPulse += dt;

      if (this.weaponTimer > 0) {
        this.weaponTimer -= dt;
        if (this.weaponTimer <= 0) {
          this.weapon = "base";
          game.message = "";
        }
      }
      this.tripleTimer = Math.max(0, this.tripleTimer - dt);
      this.explosiveTimer = Math.max(0, this.explosiveTimer - dt);

      if (firing || this.weapon === "laser") {
        this.fire();
      }
    }

    fire() {
      if (this.weapon === "laser") {
        return;
      }
      if (this.fireCooldown > 0) {
        return;
      }
      if (this.weapon === "missile") {
        this.fireCooldown = this.fireDelay(0.5);
        const offsets = this.tripleTimer > 0 ? [-18, 0, 18] : [0];
        offsets.forEach((offset) => {
          const missile = new Missile(this.x + offset, this.y - 24, acquireTarget(), this.explosiveTimer > 0);
          missile.vx += offset * 2.2;
          game.playerShots.push(missile);
        });
        audio.missile();
        return;
      }
      this.fireCooldown = this.fireDelay(0.42);
      const offsets = this.tripleTimer > 0 ? [-14, 0, 14] : [0];
      const center = (offsets.length - 1) / 2;
      offsets.forEach((offset, i) => {
        game.playerShots.push(new PlayerShot(this.x + offset, this.y - 30, (i - center) * 28, -610, 40, this.explosiveTimer > 0));
      });
      audio.shoot();
    }

    fireDelay(baseDelay) {
      return baseDelay / this.fireRateMultiplier();
    }

    fireRateMultiplier() {
      return Math.pow(1.25, this.fireRateStacks);
    }

    damage() {
      if (this.invulnerable > 0 || game.mode !== "playing") {
        return;
      }
      this.hp -= 1;
      this.invulnerable = 1;
      game.cameraShake = Math.max(game.cameraShake, 10);
      addExplosion(this.x, this.y, 22, [palette.cyan, palette.blue, palette.red, palette.white]);
      audio.hit();
      if (this.hp <= 0) {
        endGame(false);
      }
    }

    power(type) {
      if (type === "health") {
        this.hp = Math.min(this.maxHp, this.hp + 1);
        game.message = "ENERGIA";
      } else if (type === "triple") {
        this.tripleTimer = 14;
        game.message = "TRIPLO";
      } else if (type === "rate") {
        this.fireRateStacks += 1;
        this.fireCooldown = Math.min(this.fireCooldown, this.fireDelay(0.42));
        game.message = "RITMO +25%";
      } else if (type === "explosive") {
        this.explosiveTimer = 12;
        game.message = "ESPLOSIVO";
      } else {
        this.weapon = type;
        this.weaponTimer = type === "laser" ? 8 : 14;
        this.fireCooldown = 0;
        game.message = "POWER UP";
      }
      game.messageTimer = 1.5;
      audio.power();
    }

    addUltimate(points) {
      const before = this.ultimate;
      this.ultimate = clamp(this.ultimate + points, 0, ULTIMATE_MAX);
      if (before < ULTIMATE_MAX && this.ultimate >= ULTIMATE_MAX) {
        game.message = "BOMBA PRONTA";
        game.messageTimer = 1.6;
        audio.power();
      }
    }

    useUltimate() {
      if (this.ultimate < ULTIMATE_MAX || game.mode !== "playing") {
        return;
      }
      this.ultimate = 0;
      detonateUltimate();
    }

    draw(context) {
      const flicker = this.invulnerable > 0 && Math.floor(game.time * 18) % 2 === 0;
      if (flicker) {
        context.globalAlpha = 0.45;
      }
      drawPixelSprite(context, sprites.player, this.x, this.y, 2.35);
      context.globalAlpha = 1;
      context.fillStyle = this.weapon === "laser" ? palette.cyan : palette.orange;
      context.fillRect(Math.floor(this.x - 15), Math.floor(this.y + 27), 7, 16);
      context.fillRect(Math.floor(this.x + 9), Math.floor(this.y + 27), 7, 16);
      if (this.explosiveTimer > 0) {
        context.globalAlpha = 0.7 + Math.sin(game.time * 18) * 0.2;
        context.fillStyle = palette.gold;
        context.fillRect(Math.floor(this.x - 25), Math.floor(this.y - 4), 6, 6);
        context.fillRect(Math.floor(this.x + 20), Math.floor(this.y - 4), 6, 6);
        context.globalAlpha = 1;
      }
      if (this.tripleTimer > 0) {
        context.fillStyle = palette.cyan;
        context.fillRect(Math.floor(this.x - 34), Math.floor(this.y - 10), 5, 8);
        context.fillRect(Math.floor(this.x + 30), Math.floor(this.y - 10), 5, 8);
      }
      if (this.weapon === "laser") {
        this.drawLaser(context);
      }
    }

    drawLaser(context) {
      const pulse = Math.sin(this.laserPulse * 44) * 2;
      const beamX = Math.floor(this.x + 2);
      context.globalCompositeOperation = "screen";
      context.fillStyle = "rgba(101, 242, 255, 0.28)";
      context.fillRect(beamX - 10 - pulse, 0, 20 + pulse * 2, this.y - 22);
      context.fillStyle = palette.white;
      context.fillRect(beamX - 2, 0, 4, this.y - 26);
      context.fillStyle = palette.cyan;
      context.fillRect(beamX - 6, 0, 3, this.y - 26);
      context.fillRect(beamX + 4, 0, 3, this.y - 26);
      context.globalCompositeOperation = "source-over";
    }
  }

  class Enemy {
    constructor(type, x, y, delay = 0) {
      this.type = type;
      this.x = x;
      this.y = y;
      this.spawnDelay = delay;
      this.age = 0;
      this.flash = 0;
      this.dead = false;
      this.laserTouch = 0;
      this.boost = enemyBoost();
      this.attackRate = this.boost.attack;
      this.fireTimer = (0.9 + Math.random() * 1.2) / this.attackRate;
      const settings = {
        base: { hp: 100, radius: 18, speed: 38, score: 120 },
        medium: { hp: 150, radius: 23, speed: 46, score: 220 },
        heavy: { hp: 250, radius: 31, speed: 28, score: 400 },
      }[type];
      this.maxHp = Math.round(settings.hp * this.boost.hp);
      this.hp = this.maxHp;
      this.radius = settings.radius;
      this.speed = settings.speed * this.boost.speed;
      this.scoreValue = Math.round(settings.score * this.boost.score);
      this.seed = Math.random() * TWO_PI;
      this.homeX = x;
    }

    update(dt) {
      if (this.spawnDelay > 0) {
        this.spawnDelay -= dt;
        return;
      }
      this.age += dt;
      this.flash = Math.max(0, this.flash - dt);
      this.fireTimer -= dt;

      if (this.type === "base") {
        this.x = this.homeX + Math.sin(this.age * 2.2 + this.seed) * 32;
        this.y += this.speed * dt;
        if (this.fireTimer <= 0) {
          this.fireTimer = (2.0 + Math.random() * 0.82) / this.attackRate;
          enemyBullet(this.x, this.y + 13, 0, 130, 10, palette.rose);
        }
      } else if (this.type === "medium") {
        this.x = this.homeX + Math.sin(this.age * 3.4 + this.seed) * 58;
        this.y += this.speed * dt;
        if (this.fireTimer <= 0) {
          this.fireTimer = (1.58 + Math.random() * 0.58) / this.attackRate;
          enemyBullet(this.x - 10, this.y + 14, -22, 165, 9, palette.orange);
          enemyBullet(this.x + 10, this.y + 14, 22, 165, 9, palette.orange);
        }
      } else {
        this.x = this.homeX + Math.sin(this.age * 1.3 + this.seed) * 20;
        this.y += this.speed * dt;
        if (this.fireTimer <= 0) {
          this.fireTimer = 2.35 / this.attackRate;
          for (let i = -2; i <= 2; i += 1) {
            enemyBullet(this.x + i * 7, this.y + 18, i * 26, 142 + Math.abs(i) * 12, 10, palette.lime);
          }
        }
      }

      if (this.y > H + 80) {
        this.dead = true;
      }
    }

    damage(amount) {
      if (this.spawnDelay > 0) {
        return;
      }
      this.hp -= amount;
      this.flash = 0.08;
      addSpark(this.x, this.y, 4);
      if (this.hp <= 0) {
        destroyEnemy(this);
      }
    }

    draw(context) {
      if (this.spawnDelay > 0) {
        return;
      }
      const scale = this.type === "heavy" ? 3.4 : this.type === "medium" ? 2.9 : 3;
      const perspective = 0.74 + (this.y / H) * 0.34;
      const sprite = this.type === "base" ? sprites.base : this.type === "medium" ? sprites.medium : sprites.heavy;
      drawShadow(context, this.x, this.y + this.radius * 0.8, this.radius * perspective);
      if (this.flash > 0) {
        context.globalAlpha = 1;
        drawPixelSprite(context, sprite, this.x, this.y, scale * perspective, palette.white);
      } else {
        drawPixelSprite(context, sprite, this.x, this.y, scale * perspective);
      }
      drawMiniBar(context, this.x, this.y - this.radius - 11, this.hp / this.maxHp, this.radius * 1.6);
    }
  }

  class Boss {
    constructor() {
      this.x = W / 2;
      this.y = -120;
      this.targetY = 138;
      this.radius = 90;
      this.maxHp = 2000;
      this.hp = 2000;
      this.age = 0;
      this.flash = 0;
      this.fireTimer = 1.2;
      this.dead = false;
      this.laserTouch = 0;
    }

    update(dt) {
      this.age += dt;
      this.flash = Math.max(0, this.flash - dt);
      const phase = this.phase();
      if (this.y < this.targetY) {
        this.y += 52 * dt;
      }
      const drift = Math.sin(this.age * (phase === 3 ? 1.9 : 0.8)) * (phase === 3 ? 92 : 58);
      const pursuit = phase === 3 ? (game.player.x - W / 2) * 0.22 : 0;
      this.x = clamp(W / 2 + drift + pursuit, 118, W - 118);
      this.fireTimer -= dt;
      if (this.fireTimer <= 0 && this.y > 50) {
        this.attack(phase);
      }
    }

    phase() {
      if (this.hp <= this.maxHp * 0.2) return 3;
      if (this.hp <= this.maxHp * 0.5) return 2;
      return 1;
    }

    attack(phase) {
      if (phase === 1) {
        this.fireTimer = 0.72;
        const aim = angleTo(this.x, this.y + 52, game.player.x, game.player.y);
        enemyBullet(this.x, this.y + 58, Math.cos(aim) * 115, Math.sin(aim) * 115, 12, palette.rose);
      } else if (phase === 2) {
        this.fireTimer = 1.05;
        for (let i = -3; i <= 3; i += 1) {
          const angle = Math.PI / 2 + i * 0.18;
          enemyBullet(this.x, this.y + 64, Math.cos(angle) * 135, Math.sin(angle) * 135, 11, i % 2 ? palette.orange : palette.rose);
        }
      } else {
        this.fireTimer = 0.52;
        for (let i = -4; i <= 4; i += 1) {
          const angle = Math.PI / 2 + i * 0.15 + Math.sin(this.age * 4) * 0.16;
          enemyBullet(this.x + Math.sin(i) * 24, this.y + 62, Math.cos(angle) * 172, Math.sin(angle) * 172, 10, palette.lime);
        }
      }
      audio.hit();
    }

    damage(amount) {
      this.hp -= amount;
      this.flash = 0.08;
      addSpark(this.x + rand(-70, 70), this.y + rand(-42, 72), 5);
      if (this.hp <= 0 && !this.dead) {
        this.dead = true;
        destroyBoss();
      }
    }

    draw(context) {
      drawShadow(context, this.x, this.y + 70, 110);
      context.save();
      context.translate(Math.floor(this.x), Math.floor(this.y));
      const flash = this.flash > 0;
      const body = flash ? palette.white : palette.purple;
      const dark = flash ? palette.white : palette.violet;
      const vein = flash ? palette.white : palette.rose;
      const metal = flash ? palette.white : palette.steel;
      const eye = flash ? palette.white : palette.lime;

      pixelRect(context, -78, -38, 156, 82, dark, 4);
      pixelRect(context, -92, -20, 184, 48, body, 4);
      pixelRect(context, -62, -54, 124, 42, body, 4);
      pixelRect(context, -42, -66, 84, 24, dark, 4);
      pixelRect(context, -52, -18, 36, 16, eye, 4);
      pixelRect(context, 16, -18, 36, 16, eye, 4);
      pixelRect(context, -44, -14, 14, 8, palette.space0, 4);
      pixelRect(context, 30, -14, 14, 8, palette.space0, 4);
      pixelRect(context, -22, 12, 44, 16, metal, 4);
      pixelRect(context, -10, 18, 20, 10, vein, 4);
      for (let i = -3; i <= 3; i += 1) {
        const baseX = i * 26;
        const wave = Math.sin(this.age * 3 + i) * 9;
        pixelRect(context, baseX - 6, 44, 12, 28 + Math.abs(i) * 4, vein, 4);
        pixelRect(context, baseX + wave - 10, 70 + Math.abs(i) * 8, 20, 12, dark, 4);
      }
      pixelRect(context, -106, 0, 28, 18, metal, 4);
      pixelRect(context, 78, 0, 28, 18, metal, 4);
      pixelRect(context, -122, 12, 38, 12, vein, 4);
      pixelRect(context, 84, 12, 38, 12, vein, 4);
      pixelRect(context, -72, -48, 18, 16, metal, 4);
      pixelRect(context, 54, -48, 18, 16, metal, 4);
      context.restore();
      drawMiniBar(context, W / 2, 48, this.hp / this.maxHp, 300, palette.red);
    }
  }

  class PlayerShot {
    constructor(x, y, vx, vy, damage, explosive = false) {
      this.x = x;
      this.y = y;
      this.vx = vx;
      this.vy = vy;
      this.damage = damage;
      this.explosive = explosive;
      this.explosionRadius = explosive ? 72 : 0;
      this.explosionDamage = explosive ? 68 : 0;
      this.radius = explosive ? 7 : 5;
      this.dead = false;
    }

    update(dt) {
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      if (this.y < -24 || this.x < -24 || this.x > W + 24) {
        this.dead = true;
      }
    }

    draw(context) {
      if (this.explosive) {
        context.fillStyle = palette.orange;
        context.fillRect(Math.floor(this.x - 5), Math.floor(this.y - 8), 10, 14);
        context.fillStyle = palette.gold;
        context.fillRect(Math.floor(this.x - 3), Math.floor(this.y - 12), 6, 8);
        context.fillStyle = palette.white;
        context.fillRect(Math.floor(this.x - 1), Math.floor(this.y - 9), 2, 4);
        return;
      }
      context.fillStyle = palette.white;
      context.fillRect(Math.floor(this.x - 2), Math.floor(this.y - 10), 4, 14);
      context.fillStyle = palette.cyan;
      context.fillRect(Math.floor(this.x - 4), Math.floor(this.y - 6), 8, 10);
    }
  }

  class Missile {
    constructor(x, y, target, explosive = false) {
      this.x = x;
      this.y = y;
      this.vx = rand(-24, 24);
      this.vy = -245;
      this.target = target;
      this.damage = 50;
      this.explosive = explosive;
      this.explosionRadius = explosive ? 86 : 0;
      this.explosionDamage = explosive ? 80 : 0;
      this.radius = explosive ? 10 : 8;
      this.dead = false;
      this.smokeTimer = 0;
    }

    update(dt) {
      if (!this.target || this.target.dead) {
        this.target = acquireTarget();
      }
      if (this.target) {
        const angle = angleTo(this.x, this.y, this.target.x, this.target.y);
        this.vx += Math.cos(angle) * 420 * dt;
        this.vy += Math.sin(angle) * 420 * dt;
      }
      const speed = Math.hypot(this.vx, this.vy);
      const maxSpeed = 360;
      if (speed > maxSpeed) {
        this.vx = (this.vx / speed) * maxSpeed;
        this.vy = (this.vy / speed) * maxSpeed;
      }
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.smokeTimer -= dt;
      if (this.smokeTimer <= 0) {
        this.smokeTimer = 0.035;
        game.particles.push(new Particle(this.x, this.y + 8, rand(-22, 22), rand(24, 54), 0.42, palette.steel, rand(3, 6)));
      }
      if (this.y < -30 || this.x < -40 || this.x > W + 40) {
        this.dead = true;
      }
    }

    draw(context) {
      context.fillStyle = this.explosive ? palette.orange : palette.gold;
      context.fillRect(Math.floor(this.x - 4), Math.floor(this.y - 8), 8, 14);
      context.fillStyle = this.explosive ? palette.gold : palette.orange;
      context.fillRect(Math.floor(this.x - 2), Math.floor(this.y + 5), 4, 8);
      context.fillStyle = palette.white;
      context.fillRect(Math.floor(this.x - 2), Math.floor(this.y - 11), 4, 4);
    }
  }

  class EnemyShot {
    constructor(x, y, vx, vy, radius, color) {
      this.x = x;
      this.y = y;
      this.vx = vx;
      this.vy = vy;
      this.radius = radius;
      this.color = color;
      this.dead = false;
      this.spin = Math.random() * TWO_PI;
    }

    update(dt) {
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.spin += dt * 9;
      if (this.y > H + 40 || this.x < -40 || this.x > W + 40) {
        this.dead = true;
      }
    }

    draw(context) {
      context.fillStyle = this.color;
      context.fillRect(Math.floor(this.x - this.radius / 2), Math.floor(this.y - this.radius / 2), this.radius, this.radius);
      context.fillStyle = palette.white;
      context.fillRect(Math.floor(this.x - 2), Math.floor(this.y - 2), 4, 4);
    }
  }

  class PowerUp {
    constructor(x, y, type) {
      this.x = x;
      this.y = y;
      this.type = type;
      this.vy = 72;
      this.radius = 16;
      this.age = 0;
      this.dead = false;
    }

    update(dt) {
      this.age += dt;
      this.y += this.vy * dt;
      this.x += Math.sin(this.age * 4) * 24 * dt;
      if (this.y > H + 32) {
        this.dead = true;
      }
    }

    draw(context) {
      const bob = Math.sin(this.age * 9) * 3;
      context.fillStyle = "rgba(255, 255, 255, 0.16)";
      context.fillRect(Math.floor(this.x - 16), Math.floor(this.y + 17), 32, 5);
      const sprite = this.type === "health"
        ? sprites.health
        : this.type === "missile"
          ? sprites.missile
          : this.type === "triple"
            ? sprites.triple
            : this.type === "rate"
              ? sprites.rate
              : this.type === "explosive"
                ? sprites.explosive
                : sprites.laser;
      drawPixelSprite(context, sprite, this.x, this.y + bob, 2.7);
    }
  }

  class Shockwave {
    constructor(x, y, radius, color) {
      this.x = x;
      this.y = y;
      this.radius = radius;
      this.color = color;
      this.life = 0.64;
      this.maxLife = 0.64;
      this.dead = false;
    }

    update(dt) {
      this.life -= dt;
      if (this.life <= 0) {
        this.dead = true;
      }
    }

    draw(context) {
      const progress = 1 - this.life / this.maxLife;
      const radius = this.radius * easeOutCubic(progress);
      context.save();
      context.globalAlpha = 0.42 * (1 - progress);
      context.fillStyle = this.color;
      for (let i = 0; i < 44; i += 1) {
        const angle = (i / 44) * TWO_PI;
        const px = this.x + Math.cos(angle) * radius;
        const py = this.y + Math.sin(angle) * radius * 0.72;
        const size = 18 + Math.sin(i * 2.1 + game.time * 20) * 7;
        context.fillRect(Math.floor(px - size / 2), Math.floor(py - size / 2), Math.floor(size), Math.floor(size));
      }
      context.globalAlpha = 0.16 * (1 - progress);
      context.fillRect(0, 0, W, H);
      context.restore();
    }
  }

  class Particle {
    constructor(x, y, vx, vy, life, color, size) {
      this.x = x;
      this.y = y;
      this.vx = vx;
      this.vy = vy;
      this.life = life;
      this.maxLife = life;
      this.color = color;
      this.size = size;
      this.dead = false;
    }

    update(dt) {
      this.life -= dt;
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      this.vy += 42 * dt;
      if (this.life <= 0) {
        this.dead = true;
      }
    }

    draw(context) {
      context.globalAlpha = clamp(this.life / this.maxLife, 0, 1);
      context.fillStyle = this.color;
      context.fillRect(Math.floor(this.x), Math.floor(this.y), this.size, this.size);
      context.globalAlpha = 1;
    }
  }

  function resetGame() {
    game.mode = "playing";
    game.time = 0;
    game.levelTime = 0;
    game.score = 0;
    game.player = new Player();
    game.boss = null;
    game.bossSpawned = false;
    game.cameraShake = 0;
    game.spawnTimer = 0.7;
    game.formationTimer = 6;
    game.enemies = [];
    game.playerShots = [];
    game.enemyShots = [];
    game.powerups = [];
    game.particles = [];
    game.blasts = [];
    game.floatText = [];
    game.message = "";
    game.messageTimer = 0;
    game.stars = buildStars();
    game.clouds = buildClouds();
    hideScreen();
  }

  function endGame(victory) {
    game.mode = victory ? "victory" : "gameover";
    const title = victory ? "VITTORIA" : "GAME OVER";
    const copy = victory ? `BOSS SCONFITTO - SCORE ${game.score}` : `SCORE ${game.score}`;
    showScreen(title, copy, "RESTART");
  }

  function update(dt) {
    game.time += dt;
    game.levelTime += dt;
    game.cameraShake = Math.max(0, game.cameraShake - 34 * dt);
    game.messageTimer = Math.max(0, game.messageTimer - dt);
    if (game.messageTimer <= 0 && game.player.weapon === "base") {
      game.message = "";
    }

    updateStars(dt);
    updateClouds(dt);
    game.player.update(dt);
    updateSpawns(dt);

    for (const enemy of game.enemies) enemy.update(dt);
    if (game.boss) game.boss.update(dt);
    for (const shot of game.playerShots) shot.update(dt);
    for (const shot of game.enemyShots) shot.update(dt);
    for (const powerup of game.powerups) powerup.update(dt);
    for (const particle of game.particles) particle.update(dt);
    for (const blast of game.blasts) blast.update(dt);
    for (const text of game.floatText) {
      text.life -= dt;
      text.y -= 32 * dt;
    }

    applyLaser(dt);
    collidePlayerShots();
    collideProjectiles();
    collideEnemyShots();
    collidePowerups();
    collideEnemiesWithPlayer();
    cleanup();

    const intensity = game.boss ? 1 : game.levelTime / LEVEL_SECONDS;
    audio.update(dt, intensity);
  }

  function updateSpawns(dt) {
    if (game.bossSpawned) {
      return;
    }
    if (game.levelTime >= LEVEL_SECONDS) {
      game.bossSpawned = true;
      game.boss = new Boss();
      game.cameraShake = 12;
      game.message = "BOSS";
      game.messageTimer = 2.2;
      game.enemies.length = Math.min(game.enemies.length, 5);
      audio.explosion(true);
      return;
    }

    const phase = getPhase();
    game.spawnTimer -= dt;
    game.formationTimer -= dt;

    if (game.spawnTimer <= 0) {
      spawnWave(phase);
      game.spawnTimer = nextSpawnDelay(phase);
    }

    if (phase >= 2 && game.formationTimer <= 0) {
      spawnFormation(phase);
      game.formationTimer = phase === 2 ? 7.5 : phase === 3 ? 6.4 : 4.8;
    }
  }

  function getPhase() {
    if (game.levelTime < 40) return 1;
    if (game.levelTime < 80) return 2;
    if (game.levelTime < 110) return 3;
    return 4;
  }

  function nextSpawnDelay(phase) {
    if (phase === 1) return rand(1.34, 1.92);
    if (phase === 2) return rand(0.84, 1.22);
    if (phase === 3) return rand(0.62, 0.98);
    return rand(0.42, 0.72);
  }

  function enemyBoost() {
    const t = clamp(game.levelTime / LEVEL_SECONDS, 0, 1);
    const phase = getPhase();
    const phaseBonus = Math.max(0, phase - 1) * 0.08;
    return {
      hp: 1 + t * 0.42 + phaseBonus,
      speed: 1 + t * 0.22 + phaseBonus * 0.7,
      attack: 1 + t * 0.52 + phaseBonus,
      score: 1 + t * 0.32,
    };
  }

  function spawnWave(phase) {
    const x = rand(64, W - 64);
    if (phase === 1) {
      game.enemies.push(new Enemy("base", x, -28));
      if (game.levelTime > 24 && Math.random() < 0.38) {
        game.enemies.push(new Enemy("base", clamp(x + rand(-92, 92), 64, W - 64), -92, 0.18));
      }
      return;
    }
    if (phase === 2) {
      const type = Math.random() < 0.25 ? "medium" : "base";
      game.enemies.push(new Enemy(type, x, -34));
      return;
    }
    if (phase === 3) {
      const roll = Math.random();
      const type = roll < 0.45 ? "medium" : roll < 0.72 ? "heavy" : "base";
      game.enemies.push(new Enemy(type, x, -40));
      return;
    }
    game.enemies.push(new Enemy(Math.random() < 0.5 ? "heavy" : "medium", x, -42));
  }

  function spawnFormation(phase) {
    if (phase === 2) {
      const startX = 94;
      for (let row = 0; row < 2; row += 1) {
        for (let col = 0; col < 5; col += 1) {
          game.enemies.push(new Enemy("base", startX + col * 72, -44 - row * 54, col * 0.12 + row * 0.22));
        }
      }
      return;
    }
    if (phase === 3) {
      for (let i = 0; i < 4; i += 1) {
        game.enemies.push(new Enemy(i % 2 ? "medium" : "base", 84 + i * 104, -46 - i * 20, i * 0.16));
      }
      game.enemies.push(new Enemy("heavy", W / 2, -118, 0.35));
      return;
    }
    for (let i = 0; i < 3; i += 1) {
      game.enemies.push(new Enemy("heavy", 96 + i * 144, -60 - i * 36, i * 0.18));
    }
    for (let i = 0; i < 4; i += 1) {
      game.enemies.push(new Enemy("medium", 62 + i * 116, -166 - i * 26, i * 0.14));
    }
  }

  function applyLaser(dt) {
    if (game.player.weapon !== "laser") {
      return;
    }
    const beamX = game.player.x + 2;
    for (const shot of game.enemyShots) {
      if (!shot.dead && Math.abs(shot.x - beamX) < shot.radius + 9 && shot.y < game.player.y) {
        shot.dead = true;
        addSpark(shot.x, shot.y, 2);
      }
    }
    for (const enemy of game.enemies) {
      if (enemy.spawnDelay > 0) continue;
      if (Math.abs(enemy.x - beamX) < enemy.radius + 12 && enemy.y < game.player.y) {
        enemy.laserTouch += dt;
        addSpark(enemy.x + rand(-8, 8), enemy.y + rand(-8, 8), 1);
        if (enemy.laserTouch >= 0.2) {
          destroyEnemy(enemy);
        }
      } else {
        enemy.laserTouch = Math.max(0, enemy.laserTouch - dt * 2);
      }
    }
    if (game.boss && !game.boss.dead && Math.abs(game.boss.x - beamX) < 96 && game.boss.y < game.player.y) {
      game.boss.damage(620 * dt);
    }
  }

  function collidePlayerShots() {
    for (const shot of game.playerShots) {
      if (shot.dead) continue;
      for (const enemy of game.enemies) {
        if (enemy.dead || enemy.spawnDelay > 0) continue;
        if (distSq(shot.x, shot.y, enemy.x, enemy.y) < square(shot.radius + enemy.radius)) {
          shot.dead = true;
          enemy.damage(shot.damage);
          if (shot.explosive) {
            detonateShot(shot);
          } else if (shot instanceof Missile) {
            addExplosion(shot.x, shot.y, 13, [palette.gold, palette.orange, palette.white]);
          }
          break;
        }
      }
      if (!shot.dead && game.boss && !game.boss.dead && hitBoss(shot.x, shot.y, shot.radius)) {
        shot.dead = true;
        game.boss.damage(shot.damage);
        if (shot.explosive) {
          detonateShot(shot);
        } else if (shot instanceof Missile) {
          addExplosion(shot.x, shot.y, 14, [palette.gold, palette.orange, palette.white]);
        }
      }
    }
  }

  function collideProjectiles() {
    for (const playerShot of game.playerShots) {
      if (playerShot.dead) continue;
      for (const enemyShot of game.enemyShots) {
        if (enemyShot.dead) continue;
        if (distSq(playerShot.x, playerShot.y, enemyShot.x, enemyShot.y) < square(playerShot.radius + enemyShot.radius)) {
          playerShot.dead = true;
          enemyShot.dead = true;
          if (playerShot.explosive) {
            detonateShot(playerShot);
          } else {
            addExplosion(enemyShot.x, enemyShot.y, 8, [palette.cyan, palette.rose, palette.white]);
          }
          audio.hit();
          break;
        }
      }
    }
  }

  function collideEnemyShots() {
    for (const shot of game.enemyShots) {
      if (shot.dead) continue;
      if (distSq(shot.x, shot.y, game.player.x, game.player.y) < square(shot.radius + game.player.radius * 0.72)) {
        shot.dead = true;
        game.player.damage();
      }
    }
  }

  function collidePowerups() {
    for (const powerup of game.powerups) {
      if (powerup.dead) continue;
      if (distSq(powerup.x, powerup.y, game.player.x, game.player.y) < square(powerup.radius + game.player.radius)) {
        powerup.dead = true;
        game.player.power(powerup.type);
      }
    }
  }

  function collideEnemiesWithPlayer() {
    for (const enemy of game.enemies) {
      if (enemy.dead || enemy.spawnDelay > 0) continue;
      if (distSq(enemy.x, enemy.y, game.player.x, game.player.y) < square(enemy.radius + game.player.radius * 0.78)) {
        enemy.dead = true;
        addExplosion(enemy.x, enemy.y, 20, [palette.red, palette.orange, palette.white]);
        game.player.damage();
      }
    }
    if (game.boss && !game.boss.dead && hitBoss(game.player.x, game.player.y, game.player.radius)) {
      game.player.damage();
    }
  }

  function cleanup() {
    game.enemies = game.enemies.filter((item) => !item.dead);
    game.playerShots = game.playerShots.filter((item) => !item.dead);
    game.enemyShots = game.enemyShots.filter((item) => !item.dead);
    game.powerups = game.powerups.filter((item) => !item.dead);
    game.particles = game.particles.filter((item) => !item.dead);
    game.blasts = game.blasts.filter((item) => !item.dead);
    game.floatText = game.floatText.filter((item) => item.life > 0);
  }

  function destroyEnemy(enemy) {
    if (enemy.dead) {
      return;
    }
    enemy.dead = true;
    game.score += enemy.scoreValue;
    game.player.addUltimate(ultimateValue(enemy));
    game.cameraShake = Math.max(game.cameraShake, enemy.type === "heavy" ? 8 : 5);
    addExplosion(enemy.x, enemy.y, enemy.type === "heavy" ? 28 : 18, [palette.red, palette.orange, palette.gold, palette.white]);
    maybeDrop(enemy.x, enemy.y);
    audio.explosion(enemy.type === "heavy");
  }

  function destroyBoss() {
    game.score += 5000;
    game.cameraShake = 22;
    game.player.invulnerable = 99;
    game.enemyShots.length = 0;
    game.enemies.length = 0;
    game.message = "VITTORIA";
    game.messageTimer = 2;
    for (let i = 0; i < 18; i += 1) {
      setTimeout(() => {
        addExplosion(game.boss.x + rand(-110, 110), game.boss.y + rand(-70, 95), rand(24, 42), [palette.red, palette.orange, palette.gold, palette.cyan, palette.white]);
        audio.explosion(true);
      }, i * 70);
    }
    setTimeout(() => endGame(true), 1500);
  }

  function maybeDrop(x, y) {
    const roll = Math.random();
    if (roll < 0.72) {
      return;
    }
    let type = "health";
    if (roll >= 0.81 && roll < 0.87) type = "triple";
    if (roll >= 0.87 && roll < 0.92) type = "rate";
    if (roll >= 0.92 && roll < 0.96) type = "missile";
    if (roll >= 0.96 && roll < 0.985) type = "explosive";
    if (roll >= 0.985) type = "laser";
    game.powerups.push(new PowerUp(x, y, type));
  }

  function ultimateValue(enemy) {
    if (enemy.type === "heavy") return 3;
    if (enemy.type === "medium") return 2;
    return 1;
  }

  function detonateShot(shot) {
    const radius = shot.explosionRadius || 72;
    applyAreaDamage(shot.x, shot.y, radius, shot.explosionDamage || 58, 38);
    addExplosion(shot.x, shot.y, 22, [palette.orange, palette.gold, palette.red, palette.white]);
    game.cameraShake = Math.max(game.cameraShake, 5);
    audio.explosion(false);
  }

  function detonateUltimate() {
    const x = W / 2;
    const y = H * 0.46;
    game.blasts.push(new Shockwave(x, y, ULTIMATE_RADIUS, palette.gold));
    game.cameraShake = Math.max(game.cameraShake, 24);
    game.enemyShots.forEach((shot) => {
      shot.dead = true;
    });
    for (const enemy of game.enemies) {
      if (!enemy.dead && enemy.spawnDelay <= 0 && distSq(enemy.x, enemy.y, x, y) < square(ULTIMATE_RADIUS)) {
        enemy.damage(enemy.maxHp + 999);
      }
    }
    if (game.boss && !game.boss.dead && distSq(game.boss.x, game.boss.y, x, y) < square(ULTIMATE_RADIUS + 70)) {
      game.boss.damage(game.boss.maxHp + 999);
    }
    addExplosion(x, y, 92, [palette.red, palette.orange, palette.gold, palette.cyan, palette.white]);
    game.message = "BOMBA!";
    game.messageTimer = 1.4;
    audio.ultimate();
  }

  function applyAreaDamage(x, y, radius, damage, bossDamage) {
    for (const enemy of game.enemies) {
      if (enemy.dead || enemy.spawnDelay > 0) continue;
      if (distSq(enemy.x, enemy.y, x, y) < square(radius + enemy.radius)) {
        enemy.damage(damage);
      }
    }
    if (game.boss && !game.boss.dead && hitBoss(x, y, radius)) {
      game.boss.damage(bossDamage);
    }
  }

  function enemyBullet(x, y, vx, vy, radius, color) {
    game.enemyShots.push(new EnemyShot(x, y, vx, vy, radius, color));
  }

  function acquireTarget() {
    let best = null;
    let bestDistance = Infinity;
    const candidates = [...game.enemies];
    if (game.boss && !game.boss.dead) {
      candidates.push(game.boss);
    }
    for (const target of candidates) {
      if (target.dead || target.spawnDelay > 0) continue;
      const d = distSq(game.player.x, game.player.y, target.x, target.y);
      if (d < bestDistance) {
        bestDistance = d;
        best = target;
      }
    }
    return best;
  }

  function render() {
    const shake = game.cameraShake > 0 ? game.cameraShake : 0;
    const sx = shake ? rand(-shake, shake) : 0;
    const sy = shake ? rand(-shake, shake) : 0;

    ctx.setTransform(RESOLUTION_SCALE, 0, 0, RESOLUTION_SCALE, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.save();
    ctx.clearRect(0, 0, W, H);
    ctx.translate(Math.round(sx), Math.round(sy));
    drawBackground(ctx);

    const ordered = [
      ...game.powerups,
      ...game.enemyShots,
      ...game.enemies,
      game.boss,
      ...game.playerShots,
      ...game.blasts,
      game.player,
      ...game.particles,
    ].filter(Boolean);
    ordered.sort((a, b) => (a.y || 0) - (b.y || 0));
    for (const item of ordered) {
      if (item.draw) item.draw(ctx);
    }
    ctx.restore();
    drawHud(ctx);
  }

  function drawBackground(context) {
    const grd = context.createLinearGradient(0, 0, 0, H);
    grd.addColorStop(0, "#06153f");
    grd.addColorStop(0.28, "#1d4f8f");
    grd.addColorStop(0.58, "#7252a4");
    grd.addColorStop(0.78, "#f082a0");
    grd.addColorStop(1, "#15162f");
    context.fillStyle = grd;
    context.fillRect(0, 0, W, H);

    drawBlockDisc(context, W / 2, 150, 62, "#fff5bd", 4);
    drawBlockDisc(context, W / 2, 150, 98, "rgba(255, 153, 170, 0.24)", 8);
    drawBlockDisc(context, W / 2, 150, 136, "rgba(127, 92, 255, 0.12)", 12);

    for (const star of game.stars) {
      context.globalAlpha = star.alpha;
      context.fillStyle = star.color;
      context.fillRect(Math.floor(star.x), Math.floor(star.y), star.size, star.size);
    }
    context.globalAlpha = 1;

    for (const cloud of game.clouds) {
      drawPixelCloud(context, cloud);
    }

    context.fillStyle = "rgba(255, 209, 102, 0.28)";
    for (let i = 0; i < 10; i += 1) {
      const y = ((game.time * 34 + i * 76) % (H + 90)) - 40;
      const width = 44 + i * 30;
      context.fillRect(Math.floor(W / 2 - width / 2), Math.floor(y), Math.floor(width), 2);
    }

    context.strokeStyle = "rgba(101, 242, 255, 0.24)";
    context.lineWidth = 1;
    for (let i = -5; i <= 5; i += 1) {
      context.beginPath();
      context.moveTo(W / 2 + i * 14, 236);
      context.lineTo(W / 2 + i * 92, H);
      context.stroke();
    }
    context.strokeStyle = "rgba(255, 119, 168, 0.18)";
    for (let i = 0; i < 6; i += 1) {
      const y = 250 + i * 74 + ((game.time * 30) % 74);
      context.beginPath();
      context.moveTo(W / 2 - 12 - i * 54, y);
      context.lineTo(W / 2 + 12 + i * 54, y);
      context.stroke();
    }
  }

  function drawHud(context) {
    context.save();
    context.textBaseline = "top";
    context.font = "15px 'Courier New', monospace";
    context.fillStyle = "rgba(5, 8, 22, 0.74)";
    context.fillRect(0, 0, W, 104);
    context.fillStyle = palette.ink;
    context.fillText("ENERGIA", 18, 12);
    context.strokeStyle = palette.ink;
    context.strokeRect(88, 13, 122, 14);
    context.fillStyle = palette.red;
    context.fillRect(90, 15, 118, 10);
    context.fillStyle = palette.green;
    context.fillRect(90, 15, Math.max(0, 118 * (game.player.hp / game.player.maxHp)), 10);

    context.fillStyle = palette.ink;
    context.fillText(`ARMA ${weaponLabel()}`, 18, 36);
    if (game.player.weapon !== "base") {
      context.fillStyle = palette.gold;
      context.fillText(`${Math.ceil(game.player.weaponTimer)}S`, 174, 36);
    }
    context.fillStyle = palette.ink;
    context.fillText(`RITMO X${game.player.fireRateMultiplier().toFixed(2)}`, 18, 60);
    const activeMods = [];
    if (game.player.tripleTimer > 0) activeMods.push(`TRI ${Math.ceil(game.player.tripleTimer)}S`);
    if (game.player.explosiveTimer > 0) activeMods.push(`ESP ${Math.ceil(game.player.explosiveTimer)}S`);
    if (activeMods.length) {
      context.fillStyle = game.player.explosiveTimer > 0 ? palette.orange : palette.cyan;
      context.fillText(activeMods.join("  "), 18, 82);
    }

    context.textAlign = "right";
    context.fillStyle = palette.ink;
    const stageTime = game.bossSpawned ? "BOSS" : formatClock(Math.min(LEVEL_SECONDS, game.levelTime));
    context.fillText(`TEMPO ${stageTime}`, W - 18, 12);
    context.fillText(`SCORE ${game.score}`, W - 18, 36);
    context.textAlign = "left";
    context.fillStyle = palette.ink;
    context.fillText("BOMBA", W - 162, 60);
    context.strokeStyle = palette.ink;
    context.strokeRect(W - 104, 63, 86, 10);
    context.fillStyle = game.player.ultimate >= ULTIMATE_MAX ? palette.gold : palette.cyan;
    context.fillRect(W - 102, 65, 82 * (game.player.ultimate / ULTIMATE_MAX), 6);
    context.textAlign = "right";
    context.fillText(`${game.player.ultimate}/${ULTIMATE_MAX}`, W - 18, 80);
    context.textAlign = "left";

    if (game.boss && !game.boss.dead) {
      context.fillStyle = palette.red;
      context.fillText("BOSS", 228, 82);
      context.strokeStyle = palette.ink;
      context.strokeRect(280, 85, W - 298, 8);
      context.fillStyle = palette.red;
      context.fillRect(282, 87, (W - 302) * Math.max(0, game.boss.hp / game.boss.maxHp), 4);
    }

    if (game.message && game.messageTimer > 0) {
      context.textAlign = "center";
      context.font = "28px 'Courier New', monospace";
      context.fillStyle = palette.white;
      context.fillText(game.message, W / 2 + 2, 122 + 2);
      context.fillStyle = game.message === "BOSS" ? palette.red : palette.gold;
      context.fillText(game.message, W / 2, 122);
      context.textAlign = "left";
    }

    for (const text of game.floatText) {
      context.globalAlpha = clamp(text.life, 0, 1);
      context.fillStyle = text.color;
      context.fillText(text.value, text.x, text.y);
      context.globalAlpha = 1;
    }
    context.restore();
  }

  function weaponLabel() {
    if (game.player.weapon === "missile") return "MISSILI";
    if (game.player.weapon === "laser") return "LASER";
    return "CANNONE";
  }

  function showScreen(title, copy, buttonLabel) {
    screen.innerHTML = `
      <div class="screen-inner">
        <h2>${title}</h2>
        <p class="result-copy">${copy}</p>
        <button id="restartButton" type="button">${buttonLabel}</button>
      </div>
    `;
    screen.classList.remove("hidden");
    document.getElementById("restartButton").addEventListener("click", () => {
      audio.start();
      resetGame();
    });
  }

  function hideScreen() {
    screen.classList.add("hidden");
  }

  function buildStars() {
    const stars = [];
    for (let i = 0; i < 150; i += 1) {
      const layer = Math.random();
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        speed: 28 + layer * 120,
        size: layer > 0.78 ? 2 : 1,
        alpha: 0.32 + layer * 0.68,
        color: layer > 0.8 ? palette.gold : layer > 0.62 ? palette.cyan : palette.white,
      });
    }
    return stars;
  }

  function buildClouds() {
    const colors = [
      ["#fff0b8", "#ffd08c", "#d9709c"],
      ["#f6b3cf", "#d778b5", "#4b4f91"],
      ["#9be7ff", "#6ab0df", "#315f9d"],
      ["#f8f5d9", "#c7d6df", "#6d78a8"],
    ];
    const clouds = [];
    for (let i = 0; i < 26; i += 1) {
      const layer = Math.random();
      const paletteIndex = Math.floor(Math.random() * colors.length);
      const y = rand(115, H + 40);
      clouds.push({
        x: rand(-80, W + 80),
        y,
        speed: 10 + layer * 38,
        scale: rand(3.5, 8.5) + layer * 3.2,
        alpha: (0.12 + layer * 0.18) * (y > H - 150 ? 0.55 : 1),
        colors: colors[paletteIndex],
      });
    }
    return clouds;
  }

  function updateStars(dt) {
    for (const star of game.stars) {
      star.y += star.speed * dt * (game.boss ? 0.55 : 1);
      star.x += (star.x - W / 2) * 0.06 * dt;
      if (star.y > H + 6 || star.x < -8 || star.x > W + 8) {
        star.y = -6;
        star.x = W / 2 + rand(-W / 2, W / 2);
      }
    }
  }

  function updateClouds(dt) {
    for (const cloud of game.clouds) {
      cloud.y += cloud.speed * dt * (game.boss ? 0.45 : 1);
      cloud.x += Math.sin(game.time * 0.5 + cloud.scale) * dt * 3;
      if (cloud.y > H + 110) {
        cloud.y = rand(110, 190);
        cloud.x = rand(-90, W + 90);
      }
    }
  }

  function drawBlockDisc(context, cx, cy, radius, color, step) {
    context.fillStyle = color;
    for (let y = -radius; y <= radius; y += step) {
      for (let x = -radius; x <= radius; x += step) {
        if (x * x + y * y <= radius * radius) {
          context.fillRect(Math.floor(cx + x), Math.floor(cy + y), step, step);
        }
      }
    }
  }

  function drawPixelCloud(context, cloud) {
    const cells = [
      [-5, 1, 3, 2], [-3, 0, 4, 3], [0, -1, 5, 4], [4, 0, 4, 3],
      [7, 1, 3, 2], [-7, 2, 3, 2], [-2, 3, 8, 2], [5, 3, 5, 2],
    ];
    context.save();
    context.globalAlpha = cloud.alpha;
    for (const cell of cells) {
      const [cx, cy, cw, ch] = cell;
      context.fillStyle = cloud.colors[2];
      context.fillRect(
        Math.floor(cloud.x + cx * cloud.scale),
        Math.floor(cloud.y + (cy + 1) * cloud.scale),
        Math.floor(cw * cloud.scale),
        Math.floor(ch * cloud.scale),
      );
      context.fillStyle = cloud.colors[1];
      context.fillRect(
        Math.floor(cloud.x + cx * cloud.scale),
        Math.floor(cloud.y + cy * cloud.scale),
        Math.floor(cw * cloud.scale),
        Math.floor(ch * cloud.scale),
      );
      context.fillStyle = cloud.colors[0];
      context.fillRect(
        Math.floor(cloud.x + (cx + 0.4) * cloud.scale),
        Math.floor(cloud.y + cy * cloud.scale),
        Math.floor(Math.max(1, cw * cloud.scale * 0.45)),
        Math.floor(Math.max(1, ch * cloud.scale * 0.4)),
      );
    }
    context.restore();
  }

  function addExplosion(x, y, count, colors) {
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * TWO_PI;
      const speed = rand(40, 220);
      game.particles.push(new Particle(x, y, Math.cos(angle) * speed, Math.sin(angle) * speed, rand(0.32, 0.82), colors[Math.floor(Math.random() * colors.length)], rand(2, 7)));
    }
  }

  function addSpark(x, y, count) {
    for (let i = 0; i < count; i += 1) {
      game.particles.push(new Particle(x, y, rand(-80, 80), rand(-80, 80), rand(0.12, 0.28), Math.random() > 0.5 ? palette.white : palette.cyan, rand(2, 4)));
    }
  }

  function drawPixelSprite(context, sprite, cx, cy, scale, override) {
    const rows = sprite.rows;
    const width = Math.max(...rows.map((row) => row.length));
    const height = rows.length;
    const left = Math.round(cx - (width * scale) / 2);
    const top = Math.round(cy - (height * scale) / 2);
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < rows[y].length; x += 1) {
        const key = rows[y][x];
        if (key === ".") continue;
        context.fillStyle = override || sprite.palette[key] || palette.white;
        context.fillRect(Math.floor(left + x * scale), Math.floor(top + y * scale), Math.ceil(scale), Math.ceil(scale));
      }
    }
  }

  function drawShadow(context, x, y, radius) {
    context.fillStyle = "rgba(0, 0, 0, 0.28)";
    context.fillRect(Math.floor(x - radius), Math.floor(y), Math.floor(radius * 2), Math.max(3, Math.floor(radius * 0.18)));
  }

  function drawMiniBar(context, x, y, ratio, width, color = palette.green) {
    context.fillStyle = "rgba(5, 8, 22, 0.72)";
    context.fillRect(Math.floor(x - width / 2), Math.floor(y), Math.floor(width), 5);
    context.fillStyle = color;
    context.fillRect(Math.floor(x - width / 2), Math.floor(y), Math.floor(width * clamp(ratio, 0, 1)), 5);
  }

  function pixelRect(context, x, y, width, height, color, grid = 2) {
    context.fillStyle = color;
    context.fillRect(Math.round(x / grid) * grid, Math.round(y / grid) * grid, Math.round(width / grid) * grid, Math.round(height / grid) * grid);
  }

  function hitBoss(x, y, radius) {
    if (!game.boss || game.boss.dead) {
      return false;
    }
    const dx = Math.abs(x - game.boss.x);
    const dy = Math.abs(y - game.boss.y - 10);
    return dx < 108 + radius && dy < 92 + radius;
  }

  function formatClock(seconds) {
    const s = Math.floor(seconds);
    const m = Math.floor(s / 60);
    const r = String(s % 60).padStart(2, "0");
    return `${m}:${r}`;
  }

  function angleTo(x1, y1, x2, y2) {
    return Math.atan2(y2 - y1, x2 - x1);
  }

  function distSq(x1, y1, x2, y2) {
    return square(x1 - x2) + square(y1 - y2);
  }

  function square(value) {
    return value * value;
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function easeOutCubic(value) {
    return 1 - Math.pow(1 - value, 3);
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function loop(ts) {
    if (!game.lastFrame) {
      game.lastFrame = ts;
    }
    const dt = Math.min(0.033, (ts - game.lastFrame) / 1000);
    game.lastFrame = ts;
    if (game.mode === "playing") {
      update(dt);
    } else {
      updateStars(dt);
      updateClouds(dt);
    }
    render();
    requestAnimationFrame(loop);
  }

  function start() {
    audio.start();
    resetGame();
  }

  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    if (key === "e" || key === "enter") {
      event.preventDefault();
      if (game.mode === "playing") {
        game.player.useUltimate();
      }
      return;
    }
    if ([" ", "space", "arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(key)) {
      event.preventDefault();
      keys.add(key);
      if ((key === " " || key === "space") && game.mode === "playing") {
        game.player.fire();
      }
    }
  });

  window.addEventListener("keyup", (event) => {
    keys.delete(event.key.toLowerCase());
  });

  window.addEventListener("blur", () => {
    keys.clear();
  });

  startButton.addEventListener("click", start);
  game.player = new Player();
  game.stars = buildStars();
  game.clouds = buildClouds();
  requestAnimationFrame(loop);
})();

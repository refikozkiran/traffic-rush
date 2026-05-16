// ===== GAME ENGINE =====

const Game = (() => {
  let canvas, ctx;
  let running = false;
  let paused = false;
  let animId = null;

  // Game state
  let state = {
    score: 0,
    highScore: 12580,
    speed: 0,
    maxSpeed: 200,
    targetSpeed: 60,
    multiplier: 1.0,
    nitro: 100,
    nitroActive: false,
    coins: 0,
    nearMisses: 0,
    nearMissCombo: 0,
    dist: 0,
    frame: 0,
    playerCar: null
  };

  // Player position
  let player = { x: 0, y: 0, w: 26, h: 50, lane: 2, targetX: 0, vx: 0 };
  const LANES = 4;

  // Road
  let roadLines = [];
  let coins = [];
  let traffic = [];
  let particles = [];
  let nitroPickups = [];

  // Input
  let keys = {};
  let touchLeft = false;
  let touchRight = false;

  // Road colors
  const ROAD_COLOR = '#0d0d18';
  const LINE_COLOR = 'rgba(255,255,255,0.2)';
  const EDGE_COLOR = 'rgba(0,212,255,0.5)';

  function getLaneX(lane, cw) {
    const roadW = cw;
    const laneW = roadW / LANES;
    return laneW * lane + laneW / 2;
  }

  function init(carData) {
    canvas = document.getElementById('gameCanvas');
    ctx = canvas.getContext('2d');

    resize();
    window.addEventListener('resize', resize);

    state = {
      score: 0,
      highScore: parseInt(localStorage.getItem('highScore') || '12580'),
      speed: 0,
      targetSpeed: 80,
      multiplier: 1.0,
      nitro: 100,
      nitroActive: false,
      coins: 0,
      nearMisses: 0,
      nearMissCombo: 0,
      dist: 0,
      frame: 0,
      playerCar: carData || CARS[0]
    };

    player.lane = 2;
    player.x = getLaneX(2, canvas.width);
    player.targetX = player.x;
    player.y = canvas.height * 0.75;
    player.vx = 0;

    roadLines = [];
    coins = [];
    traffic = [];
    particles = [];
    nitroPickups = [];

    // Init road lines
    for (let i = 0; i < 20; i++) {
      roadLines.push({ y: (canvas.height / 20) * i, lane: 1 });
      roadLines.push({ y: (canvas.height / 20) * i, lane: 2 });
      roadLines.push({ y: (canvas.height / 20) * i, lane: 3 });
    }

    setupInput();
    running = true;
    paused = false;
    loop();
  }

  function resize() {
    if (!canvas) return;
    canvas.width = canvas.offsetWidth || window.innerWidth;
    canvas.height = canvas.offsetHeight || window.innerHeight;
    player.x = getLaneX(player.lane || 2, canvas.width);
    player.targetX = player.x;
  }

  function setupInput() {
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('keyup', onKeyUp);
    document.addEventListener('keydown', onKey);
    document.addEventListener('keyup', onKeyUp);

    const tl = document.getElementById('touchLeft');
    const tr = document.getElementById('touchRight');
    if (tl) {
      tl.addEventListener('touchstart', (e) => { e.preventDefault(); touchLeft = true; }, { passive: false });
      tl.addEventListener('touchend', () => { touchLeft = false; });
    }
    if (tr) {
      tr.addEventListener('touchstart', (e) => { e.preventDefault(); touchRight = true; }, { passive: false });
      tr.addEventListener('touchend', () => { touchRight = false; });
    }
  }

  let laneMoveCooldown = 0;
  function onKey(e) {
    keys[e.key] = true;
    if (e.key === 'ArrowLeft' && laneMoveCooldown <= 0) {
      movePlayerLane(-1);
      laneMoveCooldown = 12;
    }
    if (e.key === 'ArrowRight' && laneMoveCooldown <= 0) {
      movePlayerLane(1);
      laneMoveCooldown = 12;
    }
  }
  function onKeyUp(e) { keys[e.key] = false; }

  let touchCooldown = 0;
  function movePlayerLane(dir) {
    const newLane = Math.max(0, Math.min(LANES - 1, player.lane + dir));
    if (newLane !== player.lane) {
      player.lane = newLane;
      player.targetX = getLaneX(newLane, canvas.width);
      spawnLaneChangeParticles();
    }
  }

  function spawnLaneChangeParticles() {
    for (let i = 0; i < 8; i++) {
      particles.push({
        x: player.x, y: player.y,
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * 3 + 1,
        life: 1, maxLife: 1,
        size: Math.random() * 4 + 1,
        color: state.playerCar.color
      });
    }
  }

  function spawnNitroParticles() {
    for (let i = 0; i < 3; i++) {
      const col = Math.random() > 0.5 ? state.playerCar.color : '#00d4ff';
      particles.push({
        x: player.x + (Math.random() - 0.5) * 20,
        y: player.y + player.h / 2,
        vx: (Math.random() - 0.5) * 2,
        vy: Math.random() * 6 + 2,
        life: 1, maxLife: 1,
        size: Math.random() * 5 + 2,
        color: col
      });
    }
  }

  let spawnTimer = 0;
  let coinTimer = 0;
  let nitroTimer = 0;
  let nearMissTimer = 0;
  let touchMoveCooldown = 0;
  let lastTouchLeft = false, lastTouchRight = false;

  function update() {
    state.frame++;
    if (laneMoveCooldown > 0) laneMoveCooldown--;
    if (touchMoveCooldown > 0) touchMoveCooldown--;

    // Touch input
    if (touchLeft && !lastTouchLeft && touchMoveCooldown <= 0) {
      movePlayerLane(-1);
      touchMoveCooldown = 15;
    }
    if (touchRight && !lastTouchRight && touchMoveCooldown <= 0) {
      movePlayerLane(1);
      touchMoveCooldown = 15;
    }
    lastTouchLeft = touchLeft;
    lastTouchRight = touchRight;

    // Nitro
    state.nitroActive = keys[' '] || keys['ArrowUp'];
    if (state.nitroActive && state.nitro > 0) {
      state.nitro = Math.max(0, state.nitro - 0.8);
      spawnNitroParticles();
    } else if (!state.nitroActive) {
      state.nitro = Math.min(100, state.nitro + 0.15);
    }

    // Speed
    const baseSpeed = state.playerCar.gameSpeed;
    const nitroBoost = state.nitroActive && state.nitro > 0 ? state.playerCar.nitroMultiplier : 1;
    const targetSpeed = baseSpeed * nitroBoost;
    state.speed += (targetSpeed - state.speed) * 0.05;

    // Display speed (km/h)
    const displaySpeed = Math.round(80 + state.speed * 18);
    document.getElementById('hud-speed').textContent = displaySpeed;

    // Score
    state.dist += state.speed;
    state.score = Math.floor(state.dist * 10);
    if (state.score > state.highScore) {
      state.highScore = state.score;
      localStorage.setItem('highScore', state.highScore);
    }

    // Multiplier based on near misses
    state.multiplier = 1.0 + state.nearMissCombo * 0.5;
    if (state.multiplier > 5) state.multiplier = 5;

    document.getElementById('hud-score').textContent = Math.floor(state.score * state.multiplier).toLocaleString();
    document.getElementById('hud-high').textContent = state.highScore.toLocaleString();
    document.getElementById('hud-multiplier').textContent = `x${state.multiplier.toFixed(1)}`;
    document.getElementById('nitroBar').style.width = state.nitro + '%';

    // Player X smooth move
    player.x += (player.targetX - player.x) * 0.2 * state.playerCar.gameControl;

    // Road lines
    const roadSpeed = state.speed * 12;
    roadLines.forEach(l => {
      l.y += roadSpeed;
      if (l.y > canvas.height + 40) l.y -= canvas.height + 80;
    });

    // Spawn traffic
    spawnTimer++;
    const spawnRate = Math.max(20, 60 - state.speed * 5);
    if (spawnTimer >= spawnRate) {
      spawnTimer = 0;
      spawnTraffic();
    }

    // Spawn coins
    coinTimer++;
    if (coinTimer >= 45) {
      coinTimer = 0;
      spawnCoin();
    }

    // Spawn nitro pickups
    nitroTimer++;
    if (nitroTimer >= 200) {
      nitroTimer = 0;
      spawnNitroPickup();
    }

    // Update traffic
    for (let i = traffic.length - 1; i >= 0; i--) {
      const t = traffic[i];
      t.y += roadSpeed * 0.6 + t.relSpeed;
      if (t.y > canvas.height + 100) {
        traffic.splice(i, 1);
        continue;
      }

      // Collision check
      const pw = player.w;
      const ph = player.h;
      const margin = 6;
      if (
        Math.abs(player.x - t.x) < (pw / 2 + t.w / 2 - margin) &&
        Math.abs(player.y - t.y) < (ph / 2 + t.h / 2 - margin)
      ) {
        gameOver();
        return;
      }

      // Near miss check
      const nearDist = 15;
      if (!t.nearMissed &&
        Math.abs(player.x - t.x) < (pw / 2 + t.w / 2 + nearDist) &&
        Math.abs(player.y - t.y) < (ph / 2 + t.h / 2 + nearDist) &&
        t.y > player.y - 30 && t.y < player.y + 30
      ) {
        t.nearMissed = true;
        state.nearMisses++;
        state.nearMissCombo++;
        state.coins += 10;
        showNearMiss();
      }
    }

    // Reset multiplier if no recent near miss
    if (nearMissTimer > 0) nearMissTimer--;
    if (nearMissTimer === 0 && state.nearMissCombo > 0) {
      // Only reset after some time without near miss
    }

    // Update coins
    for (let i = coins.length - 1; i >= 0; i--) {
      const c = coins[i];
      c.y += roadSpeed * 0.55;
      c.anim = (c.anim || 0) + 0.1;
      if (c.y > canvas.height + 50) { coins.splice(i, 1); continue; }

      // Collect
      if (Math.abs(player.x - c.x) < 22 && Math.abs(player.y - c.y) < 22) {
        coins.splice(i, 1);
        state.coins++;
        spawnCollectParticles(c.x, c.y, '#f5c518');
      }
    }

    // Update nitro pickups
    for (let i = nitroPickups.length - 1; i >= 0; i--) {
      const n = nitroPickups[i];
      n.y += roadSpeed * 0.55;
      n.anim = (n.anim || 0) + 0.08;
      if (n.y > canvas.height + 50) { nitroPickups.splice(i, 1); continue; }

      if (Math.abs(player.x - n.x) < 22 && Math.abs(player.y - n.y) < 22) {
        nitroPickups.splice(i, 1);
        state.nitro = Math.min(100, state.nitro + 35);
        spawnCollectParticles(n.x, n.y, '#00d4ff');
      }
    }

    // Update particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.04;
      if (p.life <= 0) particles.splice(i, 1);
    }
  }

  function spawnTraffic() {
    const lane = Math.floor(Math.random() * LANES);
    const x = getLaneX(lane, canvas.width);
    const type = Math.floor(Math.random() * 5);
    traffic.push({
      x, y: -80,
      w: 28, h: 55,
      type,
      relSpeed: (Math.random() - 0.8) * 2,
      nearMissed: false
    });
  }

  function spawnCoin() {
    const lane = Math.floor(Math.random() * LANES);
    const x = getLaneX(lane, canvas.width);
    coins.push({ x, y: -30, anim: Math.random() * Math.PI * 2 });
  }

  function spawnNitroPickup() {
    const lane = Math.floor(Math.random() * LANES);
    const x = getLaneX(lane, canvas.width);
    nitroPickups.push({ x, y: -30, anim: 0 });
  }

  function spawnCollectParticles(x, y, color) {
    for (let i = 0; i < 10; i++) {
      const angle = (Math.PI * 2 / 10) * i;
      particles.push({
        x, y,
        vx: Math.cos(angle) * (Math.random() * 3 + 1),
        vy: Math.sin(angle) * (Math.random() * 3 + 1),
        life: 1, maxLife: 1,
        size: Math.random() * 5 + 2,
        color
      });
    }
  }

  let nearMissTimeout = null;
  function showNearMiss() {
    const el = document.getElementById('near-miss-popup');
    if (!el) return;
    el.textContent = `YAKIN GEÇİŞ! +${state.nearMissCombo * 100}`;
    el.classList.remove('hidden');
    // Remove the old element and re-add to re-trigger animation
    el.style.animation = 'none';
    el.offsetHeight; // reflow
    el.style.animation = '';

    if (nearMissTimeout) clearTimeout(nearMissTimeout);
    nearMissTimeout = setTimeout(() => {
      el.classList.add('hidden');
    }, 1000);
  }

  function drawRoad() {
    const cw = canvas.width, ch = canvas.height;

    // Sky/road background
    const bgGrad = ctx.createLinearGradient(0, 0, 0, ch);
    bgGrad.addColorStop(0, '#04020e');
    bgGrad.addColorStop(0.4, '#080512');
    bgGrad.addColorStop(1, '#0d0820');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, cw, ch);

    // Road surface
    const roadGrad = ctx.createLinearGradient(0, 0, 0, ch);
    roadGrad.addColorStop(0, '#0a0a18');
    roadGrad.addColorStop(1, '#12101e');
    ctx.fillStyle = roadGrad;
    ctx.fillRect(0, 0, cw, ch);

    // Edge glow lines
    ctx.strokeStyle = EDGE_COLOR;
    ctx.lineWidth = 3;
    ctx.shadowColor = '#00d4ff';
    ctx.shadowBlur = 12;
    ctx.beginPath(); ctx.moveTo(2, 0); ctx.lineTo(2, ch); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cw - 2, 0); ctx.lineTo(cw - 2, ch); ctx.stroke();
    ctx.shadowBlur = 0;

    // Lane dividers
    const laneW = cw / LANES;
    for (let l = 1; l < LANES; l++) {
      const lx = laneW * l;
      roadLines
        .filter(rl => rl.lane === l)
        .forEach(rl => {
          ctx.fillStyle = LINE_COLOR;
          ctx.fillRect(lx - 1.5, rl.y, 3, 28);
        });
    }
  }

  function drawScene() {
    drawRoad();

    // Draw nitro pickups
    nitroPickups.forEach(n => {
      ctx.save();
      ctx.translate(n.x, n.y);
      const pulse = Math.sin(n.anim) * 3;
      ctx.shadowColor = '#00d4ff';
      ctx.shadowBlur = 12 + pulse;
      ctx.fillStyle = '#00d4ff';
      ctx.beginPath();
      ctx.moveTo(0, -12);
      ctx.lineTo(5, -2);
      ctx.lineTo(12, -2);
      ctx.lineTo(6, 5);
      ctx.lineTo(9, 14);
      ctx.lineTo(0, 8);
      ctx.lineTo(-9, 14);
      ctx.lineTo(-6, 5);
      ctx.lineTo(-12, -2);
      ctx.lineTo(-5, -2);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.restore();
    });

    // Draw coins
    coins.forEach(c => {
      ctx.save();
      ctx.translate(c.x, c.y);
      const pulse = Math.sin(c.anim) * 2;
      ctx.shadowColor = '#f5c518';
      ctx.shadowBlur = 10 + pulse;
      ctx.fillStyle = '#f5c518';
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffe066';
      ctx.beginPath();
      ctx.arc(-2, -2, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.restore();
    });

    // Draw traffic
    traffic.forEach(t => {
      drawTrafficCar(ctx, t.x, t.y, t.w, t.h, t.type);
    });

    // Draw particles
    particles.forEach(p => {
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Draw nitro flame when active
    if (state.nitroActive && state.nitro > 0) {
      ctx.save();
      ctx.translate(player.x, player.y + player.h / 2 + 5);
      const flameH = 20 + Math.random() * 15;
      const flameGrad = ctx.createLinearGradient(0, 0, 0, flameH);
      flameGrad.addColorStop(0, 'rgba(0,212,255,0.9)');
      flameGrad.addColorStop(0.5, 'rgba(180,79,255,0.7)');
      flameGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = flameGrad;
      ctx.shadowColor = '#00d4ff';
      ctx.shadowBlur = 15;
      ctx.beginPath();
      ctx.moveTo(-8, 0);
      ctx.quadraticCurveTo(0, flameH * 0.5, 0, flameH);
      ctx.quadraticCurveTo(0, flameH * 0.5, 8, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Draw player car
    drawPlayerCar(ctx, player.x, player.y, state.playerCar, 1);
  }

  function loop() {
    if (!running) return;
    if (paused) {
      animId = requestAnimationFrame(loop);
      return;
    }
    update();
    drawScene();
    animId = requestAnimationFrame(loop);
  }

  function gameOver() {
    running = false;
    if (animId) cancelAnimationFrame(animId);

    // Save high score
    if (state.score > state.highScore) {
      state.highScore = state.score;
      localStorage.setItem('highScore', state.highScore);
    }

    setTimeout(() => {
      UI.showGameOver(state);
    }, 400);
  }

  function pause() {
    paused = true;
    document.getElementById('pause-overlay').classList.remove('hidden');
  }

  function resume() {
    paused = false;
    document.getElementById('pause-overlay').classList.add('hidden');
  }

  function stop() {
    running = false;
    paused = false;
    if (animId) cancelAnimationFrame(animId);
    document.removeEventListener('keydown', onKey);
    document.removeEventListener('keyup', onKeyUp);
  }

  return { init, pause, resume, stop, getState: () => state };
})();

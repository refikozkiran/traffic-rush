// ===== UI CONTROLLER =====

const UI = (() => {

  // State
  let selectedCarIndex = 0;
  let ownedCars = [0]; // car IDs owned
  let coins = 2450;
  let gems = 120;

  // Leaderboard data
  const leaderboard = [
    { name: "NeonKing", score: 12580, avatar: "👑" },
    { name: "BlazeMaster", score: 10240, avatar: "🔥" },
    { name: "SpeedGhost", score: 9870, avatar: "👻" },
    { name: "TurboX", score: 8550, avatar: "⚡" },
    { name: "NightRider", score: 7300, avatar: "🌙" },
    { name: "Sen", score: 0, avatar: "🚗", isPlayer: true },
    { name: "DriftKing", score: 6100, avatar: "🎯" },
    { name: "NitroNova", score: 5400, avatar: "💫" },
    { name: "CityRacer", score: 4200, avatar: "🏙️" },
    { name: "ShadowRun", score: 3100, avatar: "🌑" },
  ];

  // Missions data
  const missions = [
    { id: 0, title: "GÜNLÜK GÖREV", desc: "500 skor yap", current: 500, max: 500, reward: 200, done: true },
    { id: 1, title: "TRAFİKTE 10 YAKIN GEÇİŞ YAP", desc: "6/10", current: 6, max: 10, reward: 300, done: false },
    { id: 2, title: "TOPLAM 100 COİN TOPLA", desc: "70/100", current: 70, max: 100, reward: 250, done: false },
    { id: 3, title: "NİTRO İLE 5 ARABA GEÇ", desc: "2/5", current: 2, max: 5, reward: 250, done: false },
    { id: 4, title: "TOPLAM 5.000 SKOR YAP", desc: "2,450/5,000", current: 2450, max: 5000, reward: 500, done: false },
  ];

  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => {
      s.classList.remove('active');
      s.style.display = '';
    });
    const el = document.getElementById(id);
    if (el) {
      el.style.display = 'flex';
      el.classList.add('active');
    }
  }

  function updateCurrencyDisplays() {
    const coinEls = document.querySelectorAll('#menu-coins, #garage-coins');
    coinEls.forEach(el => el && (el.textContent = coins.toLocaleString()));
  }

  // ===== MENU SCREEN =====
  function initMenu() {
    // Draw menu car
    const canvas = document.getElementById('menuCarCanvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawCar(ctx, CARS[selectedCarIndex], canvas.width / 2, canvas.height / 2 + 10, 1.4);
    }

    // Particles
    const container = document.getElementById('particles');
    if (container) {
      container.innerHTML = '';
      for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (Math.random() * 8 + 4) + 's';
        p.style.animationDelay = (-Math.random() * 10) + 's';
        p.style.width = p.style.height = (Math.random() * 3 + 1) + 'px';
        const colors = ['#00d4ff', '#b44fff', '#ff2d78', '#ffe600'];
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        container.appendChild(p);
      }
    }

    updateCurrencyDisplays();
  }

  // ===== GARAGE SCREEN =====
  function initGarage() {
    renderGarageCar();
    renderCarGrid();
    updateCurrencyDisplays();
  }

  function renderGarageCar() {
    const car = CARS[selectedCarIndex];
    const canvas = document.getElementById('garageCarCanvas');
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      drawCar(ctx, car, canvas.width / 2, canvas.height / 2 + 10, 1.6);
    }
    const nameEl = document.getElementById('garage-car-name');
    const tierEl = document.getElementById('garage-car-tier');
    if (nameEl) nameEl.textContent = car.name;
    if (tierEl) tierEl.textContent = car.tier;

    // Stats
    const s = car.stats;
    document.getElementById('stat-speed').style.width = (s.speed * 10) + '%';
    document.getElementById('stat-speed-val').textContent = s.speed;
    document.getElementById('stat-control').style.width = (s.control * 10) + '%';
    document.getElementById('stat-control-val').textContent = s.control;
    document.getElementById('stat-nitro').style.width = (s.nitro * 10) + '%';
    document.getElementById('stat-nitro-val').textContent = s.nitro;

    // Glow color
    const glow = document.querySelector('.selected-car-glow');
    if (glow) {
      glow.style.background = `radial-gradient(ellipse, ${car.glowColor} 0%, transparent 70%)`;
    }
  }

  function renderCarGrid() {
    const grid = document.getElementById('carGrid');
    if (!grid) return;
    grid.innerHTML = '';

    CARS.forEach((car, i) => {
      const card = document.createElement('div');
      card.className = 'car-card' + (i === selectedCarIndex ? ' selected' : '');

      const miniCanvas = document.createElement('canvas');
      miniCanvas.className = 'car-card-canvas';
      miniCanvas.width = 110;
      miniCanvas.height = 80;
      card.appendChild(miniCanvas);

      setTimeout(() => {
        const ctx = miniCanvas.getContext('2d');
        drawCar(ctx, car, 55, 42, 0.85);
      }, 0);

      const isOwned = ownedCars.includes(car.id);
      const isSelected = i === selectedCarIndex;

      if (isSelected) {
        const label = document.createElement('div');
        label.className = 'btn-in-use';
        label.textContent = 'KULLANILIYOR';
        card.appendChild(label);
      } else if (isOwned) {
        const label = document.createElement('div');
        label.className = 'car-card-label';
        label.textContent = 'SAHİPSİN';
        card.appendChild(label);
      } else {
        const price = document.createElement('div');
        price.className = 'car-card-price';
        price.innerHTML = `🪙 ${car.price.toLocaleString()}`;
        card.appendChild(price);
      }

      card.addEventListener('click', () => {
        if (!isOwned) {
          // Try to buy
          if (coins >= car.price) {
            coins -= car.price;
            ownedCars.push(car.id);
            selectedCarIndex = i;
            updateCurrencyDisplays();
            renderGarageCar();
            renderCarGrid();
          } else {
            // Flash "not enough coins"
            card.style.borderColor = '#ff2d78';
            setTimeout(() => card.style.borderColor = '', 500);
          }
        } else {
          selectedCarIndex = i;
          renderGarageCar();
          renderCarGrid();
        }
      });

      grid.appendChild(card);
    });
  }

  // ===== MISSIONS SCREEN =====
  function initMissions() {
    const list = document.getElementById('missionsList');
    if (!list) return;
    list.innerHTML = '';

    missions.forEach(m => {
      const card = document.createElement('div');
      card.className = 'mission-card';

      const pct = Math.min(100, (m.current / m.max) * 100);

      card.innerHTML = `
        <div class="mission-title">${m.title}</div>
        <div class="mission-progress-text">${m.desc}</div>
        <div class="mission-bottom">
          <div class="mission-bar-bg">
            <div class="mission-bar-fill" style="width:${pct}%"></div>
          </div>
          <div class="mission-reward">🪙 ${m.reward}</div>
          ${m.done
            ? `<div class="mission-check">✅</div>`
            : `<button class="mission-btn ${m.done ? 'done' : ''}">${m.done ? 'ALINDI' : 'GİT'}</button>`
          }
        </div>
      `;

      if (!m.done) {
        const btn = card.querySelector('.mission-btn');
        if (btn) {
          btn.addEventListener('click', () => {
            showScreen('screen-game');
            Game.init(CARS[selectedCarIndex]);
          });
        }
      }

      list.appendChild(card);
    });
  }

  // ===== LEADERBOARD =====
  function initLeaderboard() {
    const list = document.getElementById('lbList');
    if (!list) return;
    list.innerHTML = '';

    const hs = parseInt(localStorage.getItem('highScore') || '0');
    const sorted = [...leaderboard];
    sorted.find(e => e.isPlayer && (e.score = hs));
    sorted.sort((a, b) => b.score - a.score);

    sorted.forEach((entry, i) => {
      const row = document.createElement('div');
      row.className = 'lb-row';
      if (entry.isPlayer) row.style.borderColor = 'rgba(180,79,255,0.5)';

      let rankClass = '';
      let rankDisplay = i + 1;
      if (i === 0) { rankClass = 'gold'; rankDisplay = '🥇'; }
      else if (i === 1) { rankClass = 'silver'; rankDisplay = '🥈'; }
      else if (i === 2) { rankClass = 'bronze'; rankDisplay = '🥉'; }

      row.innerHTML = `
        <div class="lb-rank ${rankClass}">${rankDisplay}</div>
        <div class="lb-avatar">${entry.avatar}</div>
        <div class="lb-name">${entry.name}${entry.isPlayer ? ' (Sen)' : ''}</div>
        <div class="lb-score">${entry.score.toLocaleString()}</div>
      `;

      list.appendChild(row);
    });
  }

  // ===== GAME OVER =====
  function showGameOver(gameState) {
    const finalScore = Math.floor(gameState.score * gameState.multiplier);
    document.getElementById('go-score').textContent = finalScore.toLocaleString();
    document.getElementById('go-high').textContent = gameState.highScore.toLocaleString();
    document.getElementById('go-coins').textContent = gameState.coins;
    document.getElementById('go-near').textContent = gameState.nearMisses;

    coins += gameState.coins;
    updateCurrencyDisplays();

    // Update mission progress (near misses)
    missions[1].current = Math.min(10, missions[1].current + gameState.nearMisses);
    missions[1].desc = `${missions[1].current}/10`;
    missions[2].current = Math.min(100, missions[2].current + gameState.coins);
    missions[2].desc = `${missions[2].current}/100`;
    if (missions[2].current >= 100) missions[2].done = true;
    missions[4].current = Math.min(5000, missions[4].current + finalScore);
    missions[4].desc = `${missions[4].current.toLocaleString()}/5,000`;
    if (missions[4].current >= 5000) missions[4].done = true;

    showScreen('screen-gameover');
  }

  // ===== DAILY REWARD =====
  function showDailyReward() {
    const modal = document.getElementById('modal-daily');
    if (modal) modal.classList.remove('hidden');
  }

  // ===== BIND EVENTS =====
  function bindEvents() {
    // Menu
    document.getElementById('btn-play')?.addEventListener('click', () => {
      showScreen('screen-game');
      Game.init(CARS[selectedCarIndex]);
    });

    document.getElementById('btn-garage')?.addEventListener('click', () => {
      showScreen('screen-garage');
      initGarage();
    });

    document.getElementById('btn-missions')?.addEventListener('click', () => {
      showScreen('screen-missions');
      initMissions();
    });

    document.getElementById('btn-leaderboard')?.addEventListener('click', () => {
      showScreen('screen-leaderboard');
      initLeaderboard();
    });

    // Bottom icons
    document.querySelectorAll('.bot-icon').forEach((icon, i) => {
      icon.addEventListener('click', () => {
        if (i === 0) showDailyReward();
      });
    });

    // Garage
    document.getElementById('btn-back-garage')?.addEventListener('click', () => {
      showScreen('screen-menu');
    });

    document.getElementById('garage-prev')?.addEventListener('click', () => {
      selectedCarIndex = (selectedCarIndex - 1 + CARS.length) % CARS.length;
      renderGarageCar();
      renderCarGrid();
    });

    document.getElementById('garage-next')?.addEventListener('click', () => {
      selectedCarIndex = (selectedCarIndex + 1) % CARS.length;
      renderGarageCar();
      renderCarGrid();
    });

    document.getElementById('btn-upgrade')?.addEventListener('click', () => {
      const car = CARS[selectedCarIndex];
      const upgradeCost = 1000;
      if (coins >= upgradeCost) {
        coins -= upgradeCost;
        car.stats.speed = Math.min(10, car.stats.speed + 0.2);
        car.stats.control = Math.min(10, car.stats.control + 0.2);
        car.stats.nitro = Math.min(10, car.stats.nitro + 0.2);
        car.gameSpeed = Math.min(6, car.gameSpeed + 0.1);
        updateCurrencyDisplays();
        renderGarageCar();
      }
    });

    // Missions
    document.getElementById('btn-back-missions')?.addEventListener('click', () => {
      showScreen('screen-menu');
    });

    // Bottom nav in missions
    document.getElementById('nav-missions')?.addEventListener('click', () => {
      showScreen('screen-missions');
      initMissions();
    });
    document.getElementById('nav-garage-nav')?.addEventListener('click', () => {
      showScreen('screen-garage');
      initGarage();
    });
    document.getElementById('nav-play-nav')?.addEventListener('click', () => {
      showScreen('screen-game');
      Game.init(CARS[selectedCarIndex]);
    });
    document.getElementById('nav-shop-nav')?.addEventListener('click', () => {
      showScreen('screen-garage');
      initGarage();
    });

    // Leaderboard
    document.getElementById('btn-back-lb')?.addEventListener('click', () => {
      showScreen('screen-menu');
    });

    // Game
    document.getElementById('btn-pause')?.addEventListener('click', () => {
      Game.pause();
    });

    document.getElementById('btn-resume')?.addEventListener('click', () => {
      Game.resume();
    });

    document.getElementById('btn-menu-from-game')?.addEventListener('click', () => {
      Game.stop();
      showScreen('screen-menu');
      initMenu();
    });

    // Game over
    document.getElementById('btn-replay')?.addEventListener('click', () => {
      showScreen('screen-game');
      Game.init(CARS[selectedCarIndex]);
    });

    document.getElementById('btn-main-menu')?.addEventListener('click', () => {
      showScreen('screen-menu');
      initMenu();
    });

    document.getElementById('btn-watch-ad')?.addEventListener('click', () => {
      // Simulate ad watched - continue with double score
      alert('Reklam simüle edildi! Devam ediliyor...');
      showScreen('screen-game');
      Game.init(CARS[selectedCarIndex]);
    });

    // Daily modal
    document.getElementById('btn-daily-close')?.addEventListener('click', () => {
      document.getElementById('modal-daily').classList.add('hidden');
      coins += 500;
      updateCurrencyDisplays();
    });
  }

  function init() {
    bindEvents();
    initMenu();
    showScreen('screen-menu');

    // Show daily reward after short delay
    setTimeout(() => {
      const lastDaily = localStorage.getItem('lastDailyReward');
      const today = new Date().toDateString();
      if (lastDaily !== today) {
        showDailyReward();
        localStorage.setItem('lastDailyReward', today);
      }
    }, 800);
  }

  return { init, showGameOver };
})();

// ===== START =====
document.addEventListener('DOMContentLoaded', () => {
  UI.init();
});

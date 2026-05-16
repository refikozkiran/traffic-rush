// ===== CARS DATA =====
const CARS = [
  {
    id: 0,
    name: "PHANTOM X",
    tier: "EFSANEVÎ",
    color: "#9933ff",
    bodyColor: "#6600cc",
    accentColor: "#cc66ff",
    glowColor: "rgba(153,51,255,0.8)",
    stats: { speed: 7.8, control: 8.2, nitro: 9.1 },
    price: 0,
    owned: true,
    selected: true,
    gameSpeed: 4.5,
    gameControl: 0.82,
    nitroMultiplier: 2.2
  },
  {
    id: 1,
    name: "VOLT GT",
    tier: "EPİK",
    color: "#00ff88",
    bodyColor: "#00cc66",
    accentColor: "#66ffbb",
    glowColor: "rgba(0,255,136,0.8)",
    stats: { speed: 6.5, control: 7.0, nitro: 6.8 },
    price: 5000,
    owned: false,
    selected: false,
    gameSpeed: 3.8,
    gameControl: 0.70,
    nitroMultiplier: 1.8
  },
  {
    id: 2,
    name: "BLAZE RX",
    tier: "NADİR",
    color: "#ff3300",
    bodyColor: "#cc2200",
    accentColor: "#ff6644",
    glowColor: "rgba(255,51,0,0.8)",
    stats: { speed: 5.8, control: 6.5, nitro: 5.5 },
    price: 8000,
    owned: false,
    selected: false,
    gameSpeed: 3.2,
    gameControl: 0.65,
    nitroMultiplier: 1.6
  },
  {
    id: 3,
    name: "STEALTH X",
    tier: "ORTAK",
    color: "#888888",
    bodyColor: "#555555",
    accentColor: "#aaaaaa",
    glowColor: "rgba(136,136,136,0.8)",
    stats: { speed: 4.5, control: 5.5, nitro: 4.0 },
    price: 12000,
    owned: false,
    selected: false,
    gameSpeed: 2.8,
    gameControl: 0.55,
    nitroMultiplier: 1.4
  }
];

// ===== DRAW CAR ON CANVAS =====
function drawCar(ctx, car, x, y, scale = 1, facing = 'up') {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const w = 38, h = 70;
  const hw = w / 2, hh = h / 2;

  // Glow
  const glowGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, 55);
  glowGrad.addColorStop(0, car.glowColor);
  glowGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = glowGrad;
  ctx.beginPath();
  ctx.ellipse(0, 10, 45, 35, 0, 0, Math.PI * 2);
  ctx.fill();

  // Shadow under car
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath();
  ctx.ellipse(0, hh - 4, hw - 2, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Body
  const bodyGrad = ctx.createLinearGradient(-hw, -hh, hw, hh);
  bodyGrad.addColorStop(0, car.accentColor);
  bodyGrad.addColorStop(0.4, car.color);
  bodyGrad.addColorStop(1, car.bodyColor);
  ctx.fillStyle = bodyGrad;

  // Main body shape
  ctx.beginPath();
  ctx.moveTo(-hw + 6, -hh + 18);
  ctx.lineTo(-hw + 2, -hh + 30);
  ctx.lineTo(-hw, hh - 10);
  ctx.lineTo(-hw + 4, hh);
  ctx.lineTo(hw - 4, hh);
  ctx.lineTo(hw, hh - 10);
  ctx.lineTo(hw + 2, -hh + 30);
  ctx.lineTo(hw - 6, -hh + 18);
  ctx.lineTo(hw - 10, -hh + 8);
  ctx.lineTo(-hw + 10, -hh + 8);
  ctx.closePath();
  ctx.fill();

  // Side skirts
  ctx.fillStyle = car.bodyColor;
  ctx.beginPath();
  ctx.roundRect(-hw - 2, -4, 6, 22, 2);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(hw - 4, -4, 6, 22, 2);
  ctx.fill();

  // Roof / cabin
  const roofGrad = ctx.createLinearGradient(-14, -hh + 18, 14, -hh + 42);
  roofGrad.addColorStop(0, car.accentColor);
  roofGrad.addColorStop(1, car.bodyColor);
  ctx.fillStyle = roofGrad;
  ctx.beginPath();
  ctx.moveTo(-14, -hh + 18);
  ctx.lineTo(-12, -hh + 8);
  ctx.lineTo(12, -hh + 8);
  ctx.lineTo(14, -hh + 18);
  ctx.lineTo(12, -hh + 42);
  ctx.lineTo(-12, -hh + 42);
  ctx.closePath();
  ctx.fill();

  // Windshield
  const windGrad = ctx.createLinearGradient(-10, -hh + 12, 10, -hh + 34);
  windGrad.addColorStop(0, 'rgba(150,220,255,0.8)');
  windGrad.addColorStop(1, 'rgba(80,150,200,0.4)');
  ctx.fillStyle = windGrad;
  ctx.beginPath();
  ctx.moveTo(-10, -hh + 16);
  ctx.lineTo(-9, -hh + 10);
  ctx.lineTo(9, -hh + 10);
  ctx.lineTo(10, -hh + 16);
  ctx.lineTo(8, -hh + 34);
  ctx.lineTo(-8, -hh + 34);
  ctx.closePath();
  ctx.fill();

  // Rear window
  ctx.fillStyle = 'rgba(80,150,200,0.5)';
  ctx.beginPath();
  ctx.moveTo(-9, -hh + 38);
  ctx.lineTo(9, -hh + 38);
  ctx.lineTo(10, -hh + 46);
  ctx.lineTo(-10, -hh + 46);
  ctx.closePath();
  ctx.fill();

  // Headlights
  ctx.fillStyle = '#fff';
  ctx.shadowColor = car.accentColor;
  ctx.shadowBlur = 10;
  ctx.beginPath();
  ctx.roundRect(-hw + 4, -hh + 10, 10, 5, 2);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(hw - 14, -hh + 10, 10, 5, 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Taillights
  ctx.fillStyle = '#ff2200';
  ctx.shadowColor = '#ff2200';
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.roundRect(-hw + 3, hh - 10, 10, 5, 2);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(hw - 13, hh - 10, 10, 5, 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Wheels
  const wheelColor = '#1a1a1a';
  const rimColor = '#444';
  [[-hw + 1, -hh + 26], [hw - 1, -hh + 26], [-hw + 1, hh - 24], [hw - 1, hh - 24]].forEach(([wx, wy], i) => {
    const cx2 = i % 2 === 0 ? wx + 6 : wx - 6;
    ctx.fillStyle = wheelColor;
    ctx.beginPath();
    ctx.ellipse(cx2, wy, 8, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = rimColor;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // Rim
    ctx.fillStyle = '#666';
    ctx.beginPath();
    ctx.ellipse(cx2, wy, 4, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Neon underglow
  ctx.shadowColor = car.color;
  ctx.shadowBlur = 15;
  ctx.strokeStyle = car.color;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-hw + 4, hh - 5);
  ctx.lineTo(hw - 4, hh - 5);
  ctx.stroke();
  ctx.shadowBlur = 0;

  ctx.restore();
}

// Draw traffic car (simpler, for road obstacles)
function drawTrafficCar(ctx, x, y, w, h, type) {
  const types = [
    { body: '#cc3300', accent: '#ff5533', light: '#ff8866' },
    { body: '#0044cc', accent: '#3366ff', light: '#88aaff' },
    { body: '#228800', accent: '#44aa00', light: '#88dd44' },
    { body: '#884400', accent: '#cc6600', light: '#ffaa44' },
    { body: '#006688', accent: '#0099cc', light: '#44ccff' },
  ];
  const t = types[type % types.length];
  ctx.save();
  ctx.translate(x, y);

  const hw = w / 2, hh = h / 2;

  // Body
  const grad = ctx.createLinearGradient(-hw, -hh, hw, hh);
  grad.addColorStop(0, t.accent);
  grad.addColorStop(1, t.body);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(-hw, -hh + 8, w, h - 8, 4);
  ctx.fill();

  // Roof
  ctx.fillStyle = t.body;
  ctx.beginPath();
  ctx.roundRect(-hw + 4, -hh, w - 8, h * 0.5, 3);
  ctx.fill();

  // Windshield
  ctx.fillStyle = 'rgba(100,180,220,0.7)';
  ctx.beginPath();
  ctx.roundRect(-hw + 6, -hh + 2, w - 12, h * 0.25, 2);
  ctx.fill();

  // Headlights (at bottom - coming toward player)
  ctx.fillStyle = '#ffffaa';
  ctx.shadowColor = '#ffff00';
  ctx.shadowBlur = 6;
  ctx.fillRect(-hw + 3, hh - 8, 8, 5);
  ctx.fillRect(hw - 11, hh - 8, 8, 5);
  ctx.shadowBlur = 0;

  ctx.restore();
}

// Draw player car (top-down, for game canvas)
function drawPlayerCar(ctx, x, y, car, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  const w = 26, h = 50;
  const hw = w / 2, hh = h / 2;

  // Underglow
  ctx.shadowColor = car.color;
  ctx.shadowBlur = 20;
  ctx.fillStyle = car.glowColor.replace('0.8)', '0.3)');
  ctx.beginPath();
  ctx.ellipse(0, 0, hw + 8, hh + 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;

  // Body
  const bodyGrad = ctx.createLinearGradient(-hw, -hh, hw, hh);
  bodyGrad.addColorStop(0, car.accentColor);
  bodyGrad.addColorStop(0.5, car.color);
  bodyGrad.addColorStop(1, car.bodyColor);
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(0, -hh);
  ctx.lineTo(hw, -hh + 14);
  ctx.lineTo(hw + 2, hh - 10);
  ctx.lineTo(hw - 2, hh);
  ctx.lineTo(-hw + 2, hh);
  ctx.lineTo(-hw - 2, hh - 10);
  ctx.lineTo(-hw, -hh + 14);
  ctx.closePath();
  ctx.fill();

  // Windshield
  ctx.fillStyle = 'rgba(150,220,255,0.8)';
  ctx.beginPath();
  ctx.moveTo(-8, -hh + 4);
  ctx.lineTo(8, -hh + 4);
  ctx.lineTo(9, -hh + 20);
  ctx.lineTo(-9, -hh + 20);
  ctx.closePath();
  ctx.fill();

  // Headlights
  ctx.fillStyle = '#fff';
  ctx.shadowColor = car.accentColor;
  ctx.shadowBlur = 12;
  ctx.beginPath(); ctx.ellipse(-hw + 3, -hh + 6, 3, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(hw - 3, -hh + 6, 3, 4, 0, 0, Math.PI * 2); ctx.fill();

  // Taillights
  ctx.fillStyle = '#ff2200';
  ctx.shadowColor = '#ff0000';
  ctx.beginPath(); ctx.ellipse(-hw + 3, hh - 6, 3, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(hw - 3, hh - 6, 3, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.shadowBlur = 0;

  // Neon stripe
  ctx.strokeStyle = car.color;
  ctx.lineWidth = 2;
  ctx.shadowColor = car.color;
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.moveTo(-hw + 2, 0);
  ctx.lineTo(hw - 2, 0);
  ctx.stroke();
  ctx.shadowBlur = 0;

  ctx.restore();
}

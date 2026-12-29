// Floating Number 482 - Complete 22:03 Film (1323.00s, 39690 frames @ 30fps / 79380 @ 60fps)
// Pure function of time t: any frame can be rendered independently on parallel GitHub Actions runners!
const Q = require('../../library/world5.js');
const { W, H, INK, Camera, clamp, lerp, ease, ramp, kf, kick, noise, hash, layer, poly, seg, vgrad, rgba, glow, text } = Q;
const { C, S, F, CAST } = Q;
const { place, xform, toScreen, figure, blend, blink, walkFront, walkSide } = C;

const DUR = 1323.00;
const hand = (t, k = 1) => ({ sx: noise(t * .9, 1) * 4 * k, sy: noise(t * .8, 2) * 3 * k, roll: noise(t * .5, 3) * .003 * k });
const cam = o => new Camera(o);

CAST.kabirDark = {
  ...CAST.kabir,
  top: 'hoodie',
  col: '#1f2030', dk: '#11121e', lt: '#3c3e5a',
  trim: '#4a4e6e', pants: '#181826', pantsD: '#0f0f1a',
  shoe: '#2a2a38', stripe: '#5a5e78',
  hair: 'short', hairC: '#171522', hairL: '#3d3852', lids: 'flat',
};

function floatNum(c, x, y, num, t, o = {}) {
  const pop = o.pop ?? 1;
  if (pop <= 0.01) return;
  const sc = (o.scale || 1) * ease.back(clamp(pop));
  const bob = Math.sin(t * 2.8 + (o.seed || 0)) * 7 * sc;
  const col = o.col || '#ffffff';
  const glowCol = o.glow || '210,240,255';
  c.save();
  c.translate(x, y + bob);
  c.scale(sc, sc);
  glow(c, 0, 0, 125, glowCol, (o.ga ?? 0.78) * (0.85 + 0.15 * Math.sin(t * 4.5 + (o.seed || 0))));
  c.globalAlpha = clamp(pop * 1.4) * (o.alpha ?? 1);
  text(c, String(num), 0, 0, o.size || 82, col, { st: 14, sc: o.stroke || INK });
  c.restore();
}

function streetBg(c, t, panX = 0, evening = 0) {
  const g = c.createLinearGradient(0, 0, 0, 620);
  g.addColorStop(0, evening ? '#2a2662' : '#78bde8');
  g.addColorStop(0.55, evening ? '#8a4c7a' : '#c2e4f0');
  g.addColorStop(1, evening ? '#f0925a' : '#ffe6be');
  c.fillStyle = g; c.fillRect(-300, -100, W + 600, 740);
  glow(c, 1620 - panX * 0.08, evening ? 390 : 170, 420, evening ? '255,175,110' : '255,235,175', 0.7);
  c.fillStyle = evening ? '#ffd89e' : '#fff6cf';
  c.beginPath(); c.arc(1620 - panX * 0.08, evening ? 390 : 170, 64, 0, 7); c.fill();
  const houses = [
    [-200, 310, 360, '#f3d1a8', '#c66a54'], [140, 350, 420, '#e8c4c0', '#8f525c'],
    [520, 320, 340, '#f5e1b6', '#c87846'], [870, 360, 440, '#cfe0e6', '#567890'],
    [1260, 330, 380, '#f0cda2', '#b8624a'], [1620, 360, 410, '#e6d6c8', '#7e6258'],
    [2000, 330, 370, '#f3d5ad', '#c46c52'],
  ];
  for (let i = 0; i < houses.length; i++) {
    const [bx, bw, bh, col, roof] = houses[i];
    const x = bx - (panX * 0.35) % 2200;
    const y = 635 - bh;
    c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 6;
    c.fillRect(x, y, bw, bh); c.strokeRect(x, y, bw, bh);
    c.fillStyle = roof; c.fillRect(x - 14, y - 24, bw + 28, 30); c.strokeRect(x - 14, y - 24, bw + 28, 30);
    for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) {
      c.fillStyle = evening ? '#ffd88a' : '#a9d2e6';
      c.fillRect(x + 48 + k * (bw * 0.44), y + 48 + r * 115, 76, 82);
      c.strokeRect(x + 48 + k * (bw * 0.44), y + 48 + r * 115, 76, 82);
    }
  }
  for (let i = 0; i < 6; i++) {
    const tx = 80 + i * 410 - (panX * 0.55) % 2400;
    c.fillStyle = '#7a4d34'; c.strokeStyle = INK; c.lineWidth = 6;
    c.fillRect(tx - 18, 490, 36, 155); c.strokeRect(tx - 18, 490, 36, 155);
    S.foliage(c, tx, 450, 108, i + 2);
  }
  c.fillStyle = '#e7cfa9'; c.strokeStyle = INK; c.lineWidth = 6;
  c.fillRect(-200, 580, W + 400, 105);
  const sw = c.createLinearGradient(0, 680, 0, 825);
  sw.addColorStop(0, '#d9c5b2'); sw.addColorStop(1, '#b8a296');
  c.fillStyle = sw; c.fillRect(-200, 680, W + 400, 150);
  c.strokeStyle = INK; c.lineWidth = 7;
  c.beginPath(); c.moveTo(-200, 682); c.lineTo(W + 200, 682); c.moveTo(-200, 825); c.lineTo(W + 200, 825); c.stroke();
  const rd = c.createLinearGradient(0, 825, 0, H + 60);
  rd.addColorStop(0, '#625d76'); rd.addColorStop(1, '#443f58');
  c.fillStyle = rd; c.fillRect(-200, 825, W + 400, 340);
  c.fillStyle = '#f7e6b6';
  for (let i = -2; i < 12; i++) c.fillRect(i * 220 - ((panX % 220) + 220) % 220, 955, 110, 16);
  if (evening) { c.fillStyle = 'rgba(30,15,65,0.22)'; c.fillRect(0, 0, W, H); }
}

function bridgeBg(c, t, dark = 0.4, sparkOn = 0) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, Q.mix('#2a3168', '#0c0d28', dark));
  g.addColorStop(0.5, Q.mix('#8f4c6a', '#1e1d4a', dark));
  g.addColorStop(1, Q.mix('#e68e58', '#2a2248', dark));
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#25213a'; c.fillRect(0, 760, W, 320);
  c.strokeStyle = '#5a5574'; c.lineWidth = 6;
  for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(0, 840 + i * 55); c.lineTo(W, 840 + i * 55); c.stroke(); }
  c.fillStyle = '#6c687e'; c.strokeStyle = INK; c.lineWidth = 8;
  c.fillRect(-20, 760, W + 40, 340); c.strokeRect(-20, 760, W + 40, 340);
  c.strokeStyle = '#4a3538'; c.lineWidth = 18;
  c.beginPath(); c.moveTo(0, 560); c.lineTo(W, 560); c.moveTo(0, 758); c.lineTo(W, 758); c.stroke();
  for (let x = 60; x < W; x += 140) {
    c.lineWidth = 12; c.beginPath(); c.moveTo(x, 560); c.lineTo(x, 760); c.stroke();
    c.lineWidth = 6; c.beginPath(); c.moveTo(x, 560); c.lineTo(x + 140, 760); c.stroke();
  }
  c.strokeStyle = '#332d44'; c.lineWidth = 16;
  c.beginPath(); c.moveTo(1680, 760); c.lineTo(1680, 140); c.lineTo(1540, 140); c.stroke();
  glow(c, 1540, 165, 380, '255,220,120', 0.45 + 0.25 * dark);
  c.fillStyle = '#ffe99a'; c.beginPath(); c.arc(1540, 155, 22, 0, 7); c.fill();
  if (sparkOn > 0) {
    const sw = Math.sin(t * 14) * 35;
    c.strokeStyle = '#181826'; c.lineWidth = 12;
    c.beginPath(); c.moveTo(1180, 0); c.quadraticCurveTo(1140 + sw, 280, 1080 + sw * 1.4, lerp(180, 565, clamp(sparkOn))); c.stroke();
    const sx = 1080 + sw * 1.4, sy = lerp(180, 565, clamp(sparkOn));
    glow(c, sx, sy, 260, '110,220,255', 0.9);
    for (let i = 0; i < 8; i++) {
      const a = t * 18 + i * 0.8, l = 40 + 70 * hash(i + Math.floor(t * 30));
      c.strokeStyle = i % 2 ? '#ffffff' : '#66e0ff'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + Math.cos(a) * l, sy + Math.sin(a) * l); c.stroke();
    }
  }
}

function garageBg(c, t, o = {}) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#3a3242'); g.addColorStop(1, '#241e2c');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(960, 0); c.lineTo(960, 95); c.stroke();
  Q.bulb(c, 960, 120, 0.72, 1);
  glow(c, 960, 200, 950, '255,215,130', 0.32);
  c.fillStyle = '#4c4252'; c.fillRect(80, 120, 1760, 700);
  c.strokeStyle = INK; c.lineWidth = 8; c.strokeRect(80, 120, 1760, 700);
  const cols = 22, rows = 10;
  for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
    const x = 110 + k * 78 + (hash(r * 31 + k) - 0.5) * 6;
    const y = 148 + r * 64 + (hash(k * 17 + r) - 0.5) * 5;
    if (k >= 9 && k <= 12 && r >= 1 && r <= 4) continue;
    c.save(); c.translate(x, y); c.rotate((hash(r * 13 + k) - 0.5) * 0.14);
    c.fillStyle = (r + k) % 3 === 0 ? '#ffe57f' : '#ffd54f';
    c.fillRect(-28, -24, 56, 48);
    c.strokeStyle = 'rgba(40,20,50,0.55)'; c.lineWidth = 2; c.strokeRect(-28, -24, 56, 48);
    c.strokeStyle = '#d9283a'; c.lineWidth = 3.5;
    c.beginPath(); c.moveTo(-20, 8); c.lineTo(20, -8); c.stroke();
    c.restore();
  }
  c.save(); c.translate(960, 320);
  c.fillStyle = '#ece0c0'; c.strokeStyle = INK; c.lineWidth = 6;
  c.fillRect(-155, -130, 310, 260); c.strokeRect(-155, -130, 310, 260);
  c.fillStyle = '#332838'; c.fillRect(-130, -108, 260, 26);
  c.fillStyle = '#b84038'; c.fillRect(-130, -70, 260, 115);
  c.fillStyle = '#ffd25a'; c.beginPath(); c.arc(0, -12, 34, 0, 7); c.fill();
  c.fillStyle = '#5a5060';
  for (let i = 0; i < 4; i++) c.fillRect(-130, 58 + i * 16, 240, 8);
  c.fillStyle = '#d9283a'; c.beginPath(); c.arc(0, -122, 10, 0, 7); c.fill();
  c.restore();
  c.save(); c.translate(1740, 240);
  Q.clock(c, 74, 8 + (o.min ?? 10) / 60, o.min ?? 10, { rim: '#5a4e68', sec: (t * 6) % 60 });
  c.restore();
  c.fillStyle = '#4e4858'; c.fillRect(0, 820, W, 260);
  c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(0, 820); c.lineTo(W, 820); c.stroke();
}

function diaryPage(c, t, dateStr, line1, line2, resultStr) {
  c.fillStyle = '#1f1b32'; c.fillRect(0, 0, W, H);
  glow(c, 960, 520, 780, '255,215,140', 0.28);
  c.save(); c.translate(960, 540); c.rotate(-0.02 + Math.sin(t * 1.4) * 0.008);
  c.fillStyle = '#2d2228'; c.strokeStyle = INK; c.lineWidth = 10;
  c.beginPath(); c.roundRect(-520, -390, 1040, 780, 22); c.fill(); c.stroke();
  c.fillStyle = '#fbf2da';
  c.beginPath(); c.roundRect(-485, -360, 970, 720, 12); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(120,145,195,0.45)'; c.lineWidth = 3;
  for (let y = -260; y <= 310; y += 56) { c.beginPath(); c.moveTo(-455, y); c.lineTo(455, y); c.stroke(); }
  c.strokeStyle = 'rgba(215,75,85,0.5)'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(0, -360); c.lineTo(0, 360); c.stroke();
  text(c, dateStr, 0, -280, 56, '#241840');
  text(c, line1, 0, -145, 44, '#2c2238');
  text(c, line2, 0, -35, 44, '#2c2238');
  c.strokeStyle = '#d92438'; c.lineWidth = 12; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-390, -135); c.lineTo(390, -155); c.stroke();
  text(c, resultStr, 0, 155, 46, '#c61f34');
  c.restore();
}

function act1_opening(c, t) {
  if (t < 3.2) {
    c.fillStyle = '#e8cfa8'; c.fillRect(0, 0, W, H);
    glow(c, 1580, 220, 650, '255,226,155', 0.45);
    c.save(); c.translate(820, 420); c.scale(0.86, 0.86);
    Q.bed(c, t, { exp: 'neutral', blink: t < 0.75 ? 0.06 : 1, yaw: lerp(0, 0.35, ramp(t, 1, 2)), press: 0 });
    c.restore();
    const ring = t < 1.35 ? Math.sin(t * 55) * 8 : 0;
    c.save(); c.translate(1450 + ring, 425); Q.clock(c, 92, 6.5, 30, { rim: '#e03e4a', sec: (t * 6) % 60 }); c.restore();
  } else if (t < 33.8) {
    const u = t - 3.2;
    const close = t >= 12.8 && t < 25.0;
    const cm = cam({
      x: close ? 0.12 : lerp(-0.25, 0.1, ramp(u, 0, 25)),
      y: close ? 1.46 : 1.24, z: close ? 2.35 : 1.25,
      yaw: 0.04, pitch: close ? 0.15 : 0.06, f: close ? 1.36 : 1.22, ...hand(t, 0.6),
    });
    Q.kitchen(c, cm, t);
    const X = place(c, cm, 'maa', { x: 0.18, z: 3.65 }, {
      exp: t > 25 ? 'worried' : 'soft', yaw: t > 25 ? -0.45 : -0.25, bodyYaw: -0.4,
      bob: 2 * Math.sin(t * 2), blink: blink(t % 3.2, [1.5]),
    }, { sun: 0.6, shade: 0.12 });
    if (t >= 12.0) {
      const p = toScreen(X, [0, -1155]);
      floatNum(c, p[0], p[1], '14', t, { pop: ramp(t, 12.0, 12.9), scale: X.s * 1.6, size: 88, glow: '200,242,255', seed: 1 });
    }
    if (!close) {
      const hx = t > 29.6 ? lerp(-0.4, 1.4, ramp(t, 29.6, 33.6)) : -0.52;
      place(c, cm, 'hero', { x: hx, z: 2.2 }, {
        exp: t > 6 ? 'shock' : 'neutral', pack: t > 29.6 ? 1 : 0, yaw: 0.65, bodyYaw: 0.55, blink: blink(t % 2.8, [1.2]),
      }, { sun: 0.5, shade: 0.15 });
    }
  } else if (t < 53.8) {
    const u = t - 33.8;
    streetBg(c, t, u * 75, 0);
    Q.fig(c, 'hero', 380, 1020, 0.78, { exp: 'shock', pack: 1, yaw: 0.72, bodyYaw: 0.55, bob: 3 * Math.sin(t * 3), blink: blink(t % 3, [1.5]) });
    if (t < 44.8) {
      Q.fig(c, 'uncle', 1120, 915, 0.62, { exp: 'neutral', yaw: -0.6, bodyYaw: -0.7, prop: (cc, ink, w) => { if (w === 'mid') Q.paper(cc, -90, -510, 250, 210, ink, t); } });
      floatNum(c, 1120, 210, '0', t, { scale: 1.35, size: 100, col: '#f2f4ff', glow: '200,220,255', seed: 10 });
    } else if (t < 47.4) {
      Q.fig(c, 'bhaiya', 1140, 915, 0.62, { exp: 'smile', yaw: -0.5, bodyYaw: -0.6 });
      floatNum(c, 1140, 210, '0', t, { scale: 1.35, size: 100, col: '#f2f4ff', glow: '200,220,255', seed: 11 });
    } else if (t < 50.4) {
      Q.fig(c, 'guard', 1140, 920, 0.64, { exp: 'neutral', yaw: -0.35, bodyYaw: -0.25 });
      floatNum(c, 1140, 165, '1', t, { scale: 1.38, size: 104, col: '#fff5b8', glow: '255,225,130', seed: 12 });
    } else {
      Q.busSide(c, lerp(2000, 1200, ramp(t, 50.4, 53.4, 'out')), 865, 0.76, t, { 0: ['meera', 0, 'smile', 0.2], 2: ['rohan', 0, 'smile', -0.2] });
    }
  } else if (t < 65.0) {
    const cm = cam({ x: 0, y: 1.38, z: -0.85, yaw: 0.04, pitch: 0.04, f: 1.24, ...hand(t, 0.7) });
    Q.bus(c, cm, t);
    const X = place(c, cm, 'papa', { x: 0.42, z: 1.35 }, { sit: 1, exp: 'neutral', yaw: -0.25, bob: Q.SIT.tall + 3 * Math.sin(t * 7) }, { sun: 0.4 });
    const p = toScreen(X, [0, -1120]);
    floatNum(c, p[0], p[1], '1', t, { scale: X.s * 1.55, size: 90, col: '#eef6ff', glow: '185,225,255', seed: 14 });
    place(c, cm, 'hero', { x: -0.58, z: 0.42 }, { exp: 'worried', pack: 1, yaw: 0.65, bodyYaw: 0.45 }, { sun: 0.35 });
  } else if (t < 103.0) {
    const cm = cam({ x: -0.1, y: 1.05, z: 0.3 + (t - 65) * 0.03, yaw: 0.02, pitch: 0.04, f: 1.18, ...hand(t, 0.7) });
    S.corridor(c, cm, { farR: 380 });
    const rx = t < 88 ? 0.55 : 1.15;
    const XR = place(c, cm, 'rohan', { x: rx, z: 2.55 }, { exp: t > 78 && t < 85 ? 'smile' : 'neutral', yaw: -0.45, bodyYaw: -0.35, bob: 2 * Math.sin(t * 2.4), blink: blink(t % 2.9, [1.2]) }, { sun: 0.5 });
    const pr = toScreen(XR, [0, -1040]);
    floatNum(c, pr[0], pr[1], '2', t, { scale: XR.s * 1.65, size: 94, col: '#7dff9e', glow: '80,255,140', seed: 20 });
    if (t >= 88) {
      const X2 = place(c, cm, 'sir', { x: -1.1, z: 3.4 }, { exp: 'neutral', yaw: 0.4 }, { sun: 0.4 });
      const p2 = toScreen(X2, [0, -1160]);
      floatNum(c, p2[0], p2[1], '0', t, { scale: X2.s * 1.4, size: 84, col: '#eef2ff', glow: '200,220,255', seed: 21 });
    }
    place(c, cm, 'hero', { x: -0.45, z: 2.45 }, { exp: 'worried', pack: 1, yaw: 0.55, bodyYaw: 0.4, blink: blink(t % 3.1, [1.4]) }, { sun: 0.6 });
  } else if (t < 182.0) {
    const u = t - 103.0;
    const zoomK = (t >= 122 && t < 155);
    const cm = cam({ x: zoomK ? 0.9 : lerp(0.1, 0.5, ramp(u, 0, 15)), y: 1.38, z: zoomK ? 3.2 : 1.5, yaw: zoomK ? 0.12 : 0.05, pitch: 0.04, f: zoomK ? 1.55 : 1.15, ...hand(t, 0.6) });
    Q.classroom(c, cm, t);
    const XK = place(c, cm, 'kabirDark', { x: 1.45, z: 5.2 }, { sit: 1, exp: 'angry', yaw: -0.35, bodyYaw: -0.25, bob: Q.SIT.tall, blink: blink(t % 4, [2.1]) }, { shade: 0.35 });
    const pk = toScreen(XK, [0, -1150]);
    floatNum(c, pk[0], pk[1], '482', t, { pop: ramp(t, 118, 124), scale: XK.s * 2.1, size: 112, col: '#ff3b4e', glow: '255,40,65', ga: 0.95, seed: 482 });
    if (!zoomK) {
      place(c, cm, 'hero', { x: -0.35, z: 3.1 }, { sit: 1, exp: 'scared', yaw: 1.25, bodyYaw: 0.5, bob: Q.SIT.hero }, { sun: 0.4 });
      place(c, cm, 'rohan', { x: -1.45, z: 3.2 }, { sit: 1, exp: 'neutral', yaw: 0.2, bob: Q.SIT.kid }, { sun: 0.4 });
    }
  } else {
    const cm = cam({ x: -0.1, y: 1.25, z: -2.4, yaw: 0.04, pitch: 0.02, f: 1.25, ...hand(t, 0.7) });
    Q.canteen(c, cm, t);
    const choke = t >= 194 && t < 206;
    const pat = t >= 202 && t < 209;
    place(c, cm, 'hero', { x: -0.45, z: -0.8 }, { exp: choke ? 'scared' : 'worried', yaw: 0.4, bodyYaw: 0.3, headY: choke ? Math.sin(t * 24) * 14 : 0, armL: { hand: choke ? [-40, -560] : [-90, -320], bend: 1 }, armR: { hand: choke ? [40, -560] : [90, -320], bend: -1 } }, { sun: 0.4 });
    const XR = place(c, cm, 'rohan', { x: pat ? 0.15 : 0.65, z: -0.85 }, { exp: pat ? 'worried' : 'smile', yaw: -0.55, bodyYaw: -0.45, armL: { hand: pat ? [-170, -450 + Math.sin(t * 22) * 35] : [-90, -320], bend: 1 } }, { sun: 0.4 });
    const pr = toScreen(XR, [0, -1040]);
    floatNum(c, pr[0], pr[1], '2', t, { scale: XR.s * 1.55, size: 92, col: '#7dff9e', glow: '80,255,140', seed: 25 });
  }
  F.motes(c, t, 16);
}

function act2_van(c, t) {
  if (t < 295.0) {
    const cm = cam({ x: t > 270 ? 0.45 : -0.1, y: 1.28, z: -2.2, yaw: t > 270 ? 0.15 : 0.02, pitch: 0.04, f: 1.28, ...hand(t, 0.6) });
    Q.canteen(c, cm, t);
    if (t < 270) {
      const flash = ramp(t, 216.2, 218.5);
      const XR = place(c, cm, 'rohan', { x: 0.45, z: -0.85 }, { exp: 'soft', yaw: -0.45, bodyYaw: -0.35 }, { sun: 0.4 });
      const pr = toScreen(XR, [0, -1040]);
      floatNum(c, pr[0], pr[1], flash > 0.5 ? '3' : '2', t, { scale: XR.s * 1.75, size: 102, col: '#ffffff', glow: '160,255,190', ga: 0.95, seed: 30 });
      place(c, cm, 'hero', { x: -0.55, z: -0.8 }, { exp: 'shock', yaw: 0.65, bodyYaw: 0.5 }, { sun: 0.4 });
      if (t < 220) { c.fillStyle = `rgba(255,255,255,${0.5 * (1 - ramp(t, 216.5, 220))})`; c.fillRect(0, 0, W, H); }
    } else {
      const XK = place(c, cm, 'kabirDark', { x: 0.95, z: 0.1 }, { exp: 'angry', yaw: -0.35, bodyYaw: -0.2 }, { shade: 0.3 });
      const pk = toScreen(XK, [0, -1160]);
      floatNum(c, pk[0], pk[1], '482', t, { scale: XK.s * 1.9, size: 106, col: '#ff3b4e', glow: '255,40,65', ga: 0.95, seed: 482 });
      place(c, cm, 'hero', { x: -0.85, z: -0.95 }, { exp: 'shock', yaw: 0.72, bodyYaw: 0.55 }, { sun: 0.4 });
    }
  } else if (t < 365.0) {
    const cm = cam({ x: -0.2, y: 1.05, z: 1.2, yaw: 0.08, pitch: 0.04, f: 1.22, ...hand(t, 0.8) });
    S.corridor(c, cm, { farR: 350 });
    const XK = place(c, cm, 'kabirDark', { x: 0.65, z: 3.1 }, { exp: 'angry', yaw: -0.65, bodyYaw: -0.5, armL: { hand: [-140, -420], pose: 'fist' } }, { shade: 0.25 });
    const pk = toScreen(XK, [0, -1150]);
    floatNum(c, pk[0], pk[1], '482', t, { scale: XK.s * 1.8, size: 100, col: '#ff3b4e', glow: '255,40,65', seed: 482 });
    place(c, cm, 'hero', { x: -0.55, z: 2.95 }, { exp: 'sad', yaw: 0.65, bodyYaw: 0.5, lean: t > 315 && t < 335 ? -0.22 : 0 }, { sun: 0.5 });
    c.fillStyle = 'rgba(130,85,45,0.16)'; c.fillRect(0, 0, W, H);
  } else {
    const u = t - 365.0;
    const yank = ramp(t, 386, 389, 'out');
    const vanPass = ramp(t, 398, 405, 'lin');
    streetBg(c, t, 400 + u * 25, 0.3);
    c.fillStyle = 'rgba(255,255,255,0.75)';
    for (let i = 0; i < 6; i++) c.fillRect(720 + i * 95, 835, 58, 220);
    const hx = lerp(840, 520, yank);
    Q.fig(c, 'hero', hx, lerp(920, 815, yank), 0.72, { exp: yank > 0.2 ? 'shock' : 'angry', pack: 1, yaw: 0.65, bodyYaw: 0.45, lean: yank > 0.2 && yank < 0.9 ? -0.35 : 0 });
    Q.fig(c, 'kabirDark', hx - 165, 815, 0.72, { exp: 'angry', yaw: 0.45, bodyYaw: 0.35, armR: { hand: [160, -490], bend: -1, pose: 'grip' } });
    floatNum(c, hx - 165, 815 - 1150 * 0.72, '482', t, { scale: 1.3, size: 96, col: '#ff3b4e', glow: '255,40,65', seed: 482 });
    if (vanPass > 0.01 && vanPass < 0.99) {
      const vx = lerp(2400, -700, vanPass);
      c.save(); c.translate(vx, 930);
      c.fillStyle = '#e8ecf4'; c.strokeStyle = INK; c.lineWidth = 10;
      c.beginPath(); c.roundRect(-280, -240, 560, 220, 22); c.fill(); c.stroke();
      c.fillStyle = '#d93848'; c.fillRect(-275, -130, 550, 36);
      c.fillStyle = '#8ecae6'; c.fillRect(-260, -220, 140, 90);
      for (const wx of [-170, 170]) { c.fillStyle = '#232030'; c.beginPath(); c.arc(wx, 0, 56, 0, 7); c.fill(); c.stroke(); }
      c.restore();
    }
  }
}

function act3_surveillance_bridge(c, t) {
  if (t < 450.0) {
    streetBg(c, t, 600, 0.35);
    const flip = ramp(t, 441, 444);
    const kx = lerp(880, 1320, ramp(t, 434, 449));
    Q.fig(c, 'kabirDark', kx, 835, 0.72, { exp: 'neutral', yaw: 0.9, bodyYaw: 0.85 });
    floatNum(c, kx, 835 - 1150 * 0.72, flip > 0.5 ? '483' : '482', t, { scale: 1.38, size: 102, col: '#ff3b4e', glow: '255,40,65', ga: 0.95, seed: 483 });
    Q.fig(c, 'hero', 480, 945, 0.76, { exp: 'shock', pack: 1, yaw: 0.7, bodyYaw: 0.5 });
  } else if (t < 485.0) {
    if (t < 465.0) {
      Q.nightSky(c, t);
      c.save(); c.translate(960, 480); c.scale(0.95, 0.95);
      Q.bed(c, t, { exp: 'worried', yaw: Math.sin(t) * 0.2, blink: blink(t % 3.5, [1.8]), press: 0 });
      c.restore();
      c.fillStyle = 'rgba(18,16,58,0.34)'; c.fillRect(0, 0, W, H);
    } else {
      const cm = cam({ x: 0, y: 1.15, z: 0.8, yaw: 0, pitch: 0.04, f: 1.24, ...hand(t, 0.6) });
      S.corridor(c, cm, { farR: 350 });
      place(c, cm, 'hero', { x: -0.5, z: 2.6 }, { exp: 'worried', yaw: 0.65, bodyYaw: 0.5, pack: 1 }, { sun: 0.5 });
      const XR = place(c, cm, 'rohan', { x: 0.55, z: 2.6 }, { exp: 'shock', yaw: -0.65, bodyYaw: -0.5 }, { sun: 0.5 });
      const pr = toScreen(XR, [0, -1040]);
      floatNum(c, pr[0], pr[1], '3', t, { scale: XR.s * 1.5, size: 88, col: '#7dff9e', glow: '80,255,140', seed: 33 });
    }
  } else if (t < 593.0) {
    const cm = cam({ x: 0.1, y: 1.25, z: 1.2, yaw: 0.05, pitch: 0.04, f: 1.24, ...hand(t, 0.6) });
    if (t < 535) {
      Q.classroom(c, cm, t);
      const XK = place(c, cm, 'kabirDark', { x: 1.15, z: 4.5 }, { sit: 1, exp: 'worried', yaw: -0.35, bob: Q.SIT.tall }, { shade: 0.3 });
      const pk = toScreen(XK, [0, -1150]);
      floatNum(c, pk[0], pk[1], '483', t, { scale: XK.s * 1.9, size: 100, col: '#ff3b4e', glow: '255,40,65', seed: 483 });
      place(c, cm, 'hero', { x: -0.8, z: 3.1 }, { sit: 1, exp: 'worried', yaw: 0.8, bob: Q.SIT.hero }, { sun: 0.4 });
    } else {
      S.corridor(c, cm, { farR: 350 });
      c.fillStyle = 'rgba(20,18,52,0.22)'; c.fillRect(0, 0, W, H);
      place(c, cm, 'rohan', { x: 0.52, z: 2.5 }, { exp: 'scared', yaw: -0.7, bodyYaw: -0.55 }, { shade: 0.2 });
      place(c, cm, 'hero', { x: -0.52, z: 2.5 }, { exp: 'scared', yaw: 0.7, bodyYaw: 0.55, pack: 1 }, { shade: 0.2 });
    }
  } else {
    const u = t - 593.0;
    bridgeBg(c, t, ramp(u, 0, 65) * 0.55, 0);
    const bend = ramp(t, 650, 662);
    Q.fig(c, 'hero', 880, 910, 0.74, { exp: t > 635 ? 'sad' : 'worried', pack: 1, yaw: lerp(0.5, -0.35, ramp(u, 15, 45)), lean: bend * 0.35, bob: bend * 65, armL: { hand: [lerp(-90, 165, bend), lerp(-250, -420, bend)], bend: 1, pose: 'flat' } });
  }
}

function act4_rescue_diary(c, t) {
  if (t < 755.0) {
    const sparkOn = ramp(t, 666, 706);
    const shove = ramp(t, 698, 706, 'out');
    const num484 = ramp(t, 738, 742);
    bridgeBg(c, t, 0.65, sparkOn);
    if (t >= 705 && t < 712) { c.fillStyle = `rgba(140,230,255,${0.7 * (1 - ramp(t, 706, 712))})`; c.fillRect(0, 0, W, H); }
    const hx = lerp(880, 520, shove);
    Q.fig(c, 'hero', hx, 920, 0.72, { exp: 'scared', pack: 1, yaw: 0.7, lean: shove > 0.2 ? -0.25 : 0 });
    if (t >= 690) {
      const kx = lerp(1550, 980, ramp(t, 690, 705, 'out'));
      Q.fig(c, 'kabirDark', kx, 915, 0.74, { exp: 'angry', yaw: -0.65, bodyYaw: -0.5, armL: { hand: [-150, -490], pose: 'flat' } });
      floatNum(c, kx, 915 - 1150 * 0.74, num484 > 0.5 ? '484' : '483', t, { scale: 1.4, size: 104, col: '#ff3b4e', glow: '255,40,65', ga: 0.98, seed: 484 });
    }
  } else if (t < 890.0) {
    if (t < 790) diaryPage(c, t, '14 AUGUST — 07:10 AM', 'Mussoorie Bus #2 Brake Fail (Seat 12)', 'Action: Hide his permission form', 'Result: He hates me, but he is SAFE.');
    else if (t < 825) diaryPage(c, t, '09 OCTOBER — 02:40 PM', 'Locker #44 Heavy Ceiling Panel Fall', 'Action: Trip him 4 seconds early', 'Result: 3-day suspension. He survived.');
    else if (t < 855) diaryPage(c, t, '19 NOVEMBER — 12:15 PM', 'Canteen Bottle — Severe Contamination', 'Action: Knock & smash bottle from hand', 'Result: Everyone calls me crazy. Alive.');
    else diaryPage(c, t, 'TODAY — 05:40 PM', 'Old Railway Bridge — Snapped Live Wire', 'Missed bus. Running 4 km...', 'PLEASE DON\'T BE LATE!');
  } else {
    if (t < 912) {
      streetBg(c, t, (t - 890) * 180, 1);
      const hw = walkSide((t - 890) * 420, 1, 200, C.BODY.hero);
      Q.fig(c, 'hero', 840, 950, 0.76, { exp: 'sad', tear: 1, pack: 1, yaw: 0.85, bodyYaw: 0.95, ...hw });
    } else {
      garageBg(c, t, { min: 5 });
      Q.fig(c, 'hero', 420, 1020, 0.78, { exp: 'shock', tear: 1, yaw: 0.45, bodyYaw: 0.35, lookY: -0.5 });
    }
  }
}

function act5_climax_ending(c, t) {
  if (t < 983.0) {
    c.fillStyle = '#181424'; c.fillRect(0, 0, W, H);
    glow(c, 960, 540, 760, '255,165,90', 0.32);
    c.save(); c.translate(960, 540);
    c.fillStyle = '#ede0be'; c.strokeStyle = INK; c.lineWidth = 10;
    c.beginPath(); c.roundRect(-520, -390, 1040, 780, 14); c.fill(); c.stroke();
    text(c, 'HIGHWAY CAR FIRE — 2 YEARS AGO', 0, -315, 48, '#281e30');
    c.fillStyle = '#382032'; c.fillRect(-450, -255, 900, 420); c.strokeRect(-450, -255, 900, 420);
    glow(c, 150, -50, 320, '255,120,40', 0.75);
    Q.fig(c, 'papa', -90, 150, 0.56, { exp: 'worried', yaw: -0.35 });
    Q.fig(c, 'tinni', 35, 110, 0.36, { exp: 'scared', tear: 1, yaw: 0.2 });
    text(c, 'Brave father saved 6-year-old girl,', 0, 235, 42, '#2a2034');
    text(c, 'ran back into flames... never returned.', 0, 295, 42, '#b02436');
    c.restore();
  } else if (t < 1110.5) {
    garageBg(c, t, { min: 8 });
    const show485 = t >= 1068;
    Q.fig(c, 'kabirDark', 1240, 1015, 0.78, { exp: 'sad', yaw: -0.55, bodyYaw: -0.45, tear: 0.5, armR: { hand: show485 ? [-140, -420] : [90, -280], bend: 1, pose: 'grip' } });
    floatNum(c, 1240, 1015 - 1150 * 0.78, '484', t, { scale: 1.32, size: 96, col: '#ff3b4e', glow: '255,40,65', seed: 484 });
    Q.fig(c, 'hero', 580, 1020, 0.78, { exp: show485 ? 'shock' : 'sad', tear: 1, yaw: 0.6, bodyYaw: 0.5 });
    if (show485) {
      c.save(); c.translate(960, 490); c.rotate(-0.04);
      c.fillStyle = '#ffe066'; c.strokeStyle = INK; c.lineWidth = 10;
      c.fillRect(-190, -170, 380, 340); c.strokeRect(-190, -170, 380, 340);
      text(c, '#485', 0, -65, 92, '#c81e32');
      text(c, 'TONIGHT', 0, 28, 48, '#241838');
      text(c, '8:15 PM', 0, 95, 62, '#241838');
      c.restore();
    }
  } else if (t < 1189.7) {
    garageBg(c, t, { min: 10 + ramp(t, 1110, 1189) * 2 });
    const lock = ramp(t, 1142, 1154);
    Q.fig(c, 'hero', lerp(620, 920, lock), 1020, 0.80, { exp: 'angry', yaw: 0.45, bodyYaw: 0.35, armL: { hand: [-140, -450], pose: 'flat' }, armR: { hand: [140, -450], pose: 'flat' } });
    Q.fig(c, 'kabirDark', 1320, 1015, 0.78, { exp: 'shock', yaw: -0.65, bodyYaw: -0.5 });
    floatNum(c, 1320, 1015 - 1150 * 0.78, '484', t, { scale: 1.32, size: 96, col: '#ff3b4e', glow: '255,40,65', seed: 484 });
  } else if (t < 1276.8) {
    const mins = lerp(12, 16, ramp(t, 1205, 1255, 'lin'));
    const gold = ramp(t, 1260, 1274);
    garageBg(c, t, { min: mins });
    Q.fig(c, 'hero', 640, 1020, 0.78, { exp: gold > 0.3 ? 'soft' : 'worried', yaw: 0.55, bodyYaw: 0.45 });
    Q.fig(c, 'kabirDark', 1240, 1015, 0.78, { exp: gold > 0.3 ? 'soft' : 'sad', yaw: -0.55, bodyYaw: -0.45 });
    floatNum(c, 1240, 1015 - 1150 * 0.78, '484', t, { scale: 1.38, size: 100, col: Q.mix('#ff3b4e', '#ffd966', gold), glow: gold > 0.5 ? '255,215,90' : '255,40,65', ga: 0.98, seed: 484 });
    if (t >= 1205 && t < 1258) text(c, `8:${String(Math.min(16, Math.floor(mins))).padStart(2, '0')} PM`, 960, 165, 84, '#fff6d6', { st: 12 });
  } else {
    garageBg(c, t, { min: 16 });
    const cross = ramp(t, 1304, 1314);
    Q.fig(c, 'kabirDark', 1260, 1015, 0.78, { exp: 'shock', tear: 1, yaw: -0.65, bodyYaw: -0.5, armL: { hand: [-210, -640], bend: 1, pose: 'point' } });
    floatNum(c, 1260, 1015 - 1150 * 0.78, '484', t, { scale: 1.35, size: 98, col: '#ffd966', glow: '255,215,90', ga: 0.95, seed: 484 });
    Q.fig(c, 'hero', 620, 1020, 0.80, { exp: 'smile', blush: 0.6, yaw: 0.55, bodyYaw: 0.45 });
    floatNum(c, 620, 1020 - 820 * 0.80, '1', t, { pop: ramp(t, 1280, 1286), scale: 1.5, size: 112, col: '#ffe57f', glow: '255,220,100', ga: 1.0, seed: 1 });
    if (cross > 0.05) {
      c.save(); c.translate(960, 490);
      c.fillStyle = '#ffe066'; c.strokeStyle = INK; c.lineWidth = 10;
      c.fillRect(-170, -145, 340, 290); c.strokeRect(-170, -145, 340, 290);
      text(c, '#485', 0, -20, 92, '#241838');
      c.strokeStyle = '#d92438'; c.lineWidth = 18; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-130, 55); c.lineTo(lerp(-130, 130, cross), lerp(55, -85, cross)); c.stroke();
      c.restore();
    }
    F.motes(c, t, 32, '255,232,145', 0.8);
  }
}

const SHOTS = [
  [0.00, act1_opening],
  [216.13, act2_van],
  [424.50, act3_surveillance_bridge],
  [665.29, act4_rescue_diary],
  [935.80, act5_climax_ending, { bloom: 0.14 }],
];

function draw(cv, c, f) {
  const fps = Number(process.env.RENDER_FPS || 30);
  const t = f / fps;
  let s = SHOTS[0];
  for (const q of SHOTS) if (t >= q[0] - 1e-6) s = q;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalAlpha = 1;
  c.filter = 'none';
  c.clearRect(0, 0, W, H);
  s[1](c, t);
  F.grade(cv, c, f, s[2]);
}

module.exports = { DUR, SHOTS, draw };

// Floating Number 482 — 100% Voice-to-Action Synced 22:03 Film (1323.00s)
// Every scene, prop, pose, number reveal & physical action timed directly to vo_exact_timestamps.json!
const Q = require('../../library/world5.js');
const { W, H, INK, Camera, clamp, lerp, ease, ramp, kf, kick, noise, hash, layer, poly, seg, vgrad, rgba, glow, text } = Q;
const { C, S, F, CAST } = Q;
const { place, xform, toScreen, figure, blend, blink, walkFront, walkSide } = C;

const DUR = 1323.00;
const hand = (t, k = 1) => ({ sx: noise(t * 1.1, 1) * 4 * k, sy: noise(t * 0.9, 2) * 3.5 * k, roll: noise(t * 0.6, 3) * 0.003 * k });
const cam = o => new Camera(o);

const talkExp = (base, t, active = 1) => {
  const e = typeof base === 'string' ? { ...C.EXP[base] } : { ...base };
  if (active) e.mo = Math.max(e.mo, 0.14 + 0.24 * Math.abs(Math.sin(t * 11.5)) * (0.5 + 0.5 * Math.sin(t * 3.7)));
  return e;
};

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
  const bob = Math.sin(t * 3.2 + (o.seed || 0)) * 7 * sc;
  const col = o.col || '#ffffff';
  const glowCol = o.glow || '210,240,255';
  c.save();
  c.translate(x, y + bob);
  c.scale(sc, sc);
  glow(c, 0, 0, 130, glowCol, (o.ga ?? 0.85) * (0.85 + 0.15 * Math.sin(t * 5 + (o.seed || 0))));
  c.globalAlpha = clamp(pop * 1.4) * (o.alpha ?? 1);
  text(c, String(num), 0, 0, o.size || 86, col, { st: 14, sc: o.stroke || INK });
  c.restore();
}

function drawCup(c, x, y, sc = 1) {
  c.save(); c.translate(x, y); c.scale(sc, sc);
  c.fillStyle = '#fff5e4'; c.strokeStyle = INK; c.lineWidth = 5;
  c.beginPath(); c.roundRect(-24, -20, 48, 42, 8); c.fill(); c.stroke();
  c.beginPath(); c.arc(24, 0, 12, -1.3, 1.3); c.stroke();
  c.fillStyle = '#9c5a2c'; c.fillRect(-18, -14, 36, 10);
  c.restore();
}

function drawPhone(c, x, y, ang = 0, sc = 1) {
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(sc, sc);
  c.fillStyle = '#242234'; c.strokeStyle = INK; c.lineWidth = 5;
  c.beginPath(); c.roundRect(-20, -36, 40, 72, 7); c.fill(); c.stroke();
  c.fillStyle = '#8ad8ff'; c.fillRect(-14, -28, 28, 52);
  c.restore();
}

function drawBottle(c, x, y, ang = 0, broken = 0) {
  c.save(); c.translate(x, y); c.rotate(ang);
  if (!broken) {
    c.fillStyle = '#2ec4b6'; c.strokeStyle = INK; c.lineWidth = 5;
    c.beginPath(); c.roundRect(-16, -42, 32, 84, 10); c.fill(); c.stroke();
    c.fillStyle = '#e71d36'; c.fillRect(-16, -12, 32, 24);
    c.fillStyle = '#1b1b28'; c.fillRect(-10, -54, 20, 14);
  } else {
    for (let i = 0; i < 6; i++) {
      c.fillStyle = i % 2 ? '#2ec4b6' : '#a8f0e8'; c.strokeStyle = INK; c.lineWidth = 3;
      const a = i * 1.1; c.beginPath(); c.moveTo(Math.cos(a) * 18, Math.sin(a) * 18);
      c.lineTo(Math.cos(a + 0.4) * 44, Math.sin(a + 0.4) * 44);
      c.lineTo(Math.cos(a + 0.8) * 20, Math.sin(a + 0.8) * 20); c.closePath(); c.fill(); c.stroke();
    }
  }
  c.restore();
}

function drawDiary(c, x, y, ang = 0, sc = 1) {
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(sc, sc);
  c.fillStyle = '#261e2a'; c.strokeStyle = INK; c.lineWidth = 5;
  c.beginPath(); c.roundRect(-34, -44, 68, 88, 6); c.fill(); c.stroke();
  c.fillStyle = '#f8ecd0'; c.fillRect(26, -38, 10, 76);
  c.strokeStyle = '#d9283a'; c.lineWidth = 4; c.beginPath(); c.moveTo(-18, -44); c.lineTo(-18, 44); c.stroke();
  c.restore();
}

function drawBandage(c, x, y, bloody = 0) {
  c.save(); c.translate(x, y);
  c.fillStyle = '#f5f2ea'; c.strokeStyle = INK; c.lineWidth = 4;
  c.beginPath(); c.roundRect(-24, -14, 48, 28, 6); c.fill(); c.stroke();
  if (bloody) { c.fillStyle = 'rgba(205,30,45,0.82)'; c.beginPath(); c.arc(4, 2, 10, 0, 7); c.fill(); }
  c.restore();
}

function streetBg(c, t, panX = 0, evening = 0) {
  const g = c.createLinearGradient(0, 0, 0, 620);
  g.addColorStop(0, evening ? '#252158' : '#78bde8');
  g.addColorStop(0.55, evening ? '#8a4c7a' : '#c2e4f0');
  g.addColorStop(1, evening ? '#f0925a' : '#ffe6be');
  c.fillStyle = g; c.fillRect(-300, -100, W + 600, 740);
  glow(c, 1620 - (panX * 0.08) % 600, evening ? 390 : 170, 420, evening ? '255,175,110' : '255,235,175', 0.72);
  c.fillStyle = evening ? '#ffd89e' : '#fff6cf';
  c.beginPath(); c.arc(1620 - (panX * 0.08) % 600, evening ? 390 : 170, 64, 0, 7); c.fill();
  for (let i = 0; i < 6; i++) {
    const cx = ((i * 420 + t * 14 - panX * 0.12) % (W + 500) + (W + 500)) % (W + 500) - 220;
    const cy = 110 + (i % 3) * 60;
    c.fillStyle = evening ? 'rgba(255,210,190,0.45)' : 'rgba(255,255,255,0.88)';
    for (let k = -2; k <= 2; k++) { c.beginPath(); c.arc(cx + k * 34, cy + Math.abs(k) * 8, 42 - Math.abs(k) * 8, 0, 7); c.fill(); }
  }
  const houses = [
    [-200, 310, 360, '#f3d1a8', '#c66a54'], [140, 350, 420, '#e8c4c0', '#8f525c'],
    [520, 320, 340, '#f5e1b6', '#c87846'], [870, 360, 440, '#cfe0e6', '#567890'],
    [1260, 330, 380, '#f0cda2', '#b8624a'], [1620, 360, 410, '#e6d6c8', '#7e6258'],
    [2000, 330, 370, '#f3d5ad', '#c46c52'],
  ];
  for (let i = 0; i < houses.length; i++) {
    const [bx, bw, bh, col, roof] = houses[i];
    const x = bx - ((panX * 0.35) % 2200);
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
    const tx = 80 + i * 410 - ((panX * 0.55) % 2400);
    c.fillStyle = '#7a4d34'; c.strokeStyle = INK; c.lineWidth = 6;
    c.fillRect(tx - 18, 490, 36, 155); c.strokeRect(tx - 18, 490, 36, 155);
    S.foliage(c, tx, 450, 108, i + 2);
  }
  c.fillStyle = '#e7cfa9'; c.strokeStyle = INK; c.lineWidth = 6; c.fillRect(-200, 580, W + 400, 105);
  const sw = c.createLinearGradient(0, 680, 0, 825);
  sw.addColorStop(0, '#d9c5b2'); sw.addColorStop(1, '#b8a296');
  c.fillStyle = sw; c.fillRect(-200, 680, W + 400, 150);
  c.strokeStyle = INK; c.lineWidth = 7;
  c.beginPath(); c.moveTo(-200, 682); c.lineTo(W + 200, 682); c.moveTo(-200, 825); c.lineTo(W + 200, 825); c.stroke();
  const rd = c.createLinearGradient(0, 825, 0, H + 60);
  rd.addColorStop(0, '#625d76'); rd.addColorStop(1, '#443f58');
  c.fillStyle = rd; c.fillRect(-200, 825, W + 400, 340);
  c.fillStyle = '#f7e6b6';
  for (let i = -2; i < 12; i++) c.fillRect(i * 220 - (((panX % 220) + 220) % 220), 955, 110, 16);
  if (evening) { c.fillStyle = 'rgba(30,15,65,0.22)'; c.fillRect(0, 0, W, H); }
}

function bridgeBg(c, t, dark = 0.45, sparkOn = 0, zoom = 1) {
  c.save();
  c.translate(W / 2, H / 2); c.scale(zoom, zoom); c.translate(-W / 2, -H / 2);
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, Q.mix('#2a3168', '#0c0d28', dark));
  g.addColorStop(0.5, Q.mix('#8f4c6a', '#1e1d4a', dark));
  g.addColorStop(1, Q.mix('#e68e58', '#2a2248', dark));
  c.fillStyle = g; c.fillRect(-100, -100, W + 200, H + 200);
  c.fillStyle = '#25213a'; c.fillRect(-100, 760, W + 200, 400);
  c.strokeStyle = '#5a5574'; c.lineWidth = 6;
  for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-100, 840 + i * 55); c.lineTo(W + 100, 840 + i * 55); c.stroke(); }
  c.fillStyle = '#6c687e'; c.strokeStyle = INK; c.lineWidth = 8;
  c.fillRect(-100, 760, W + 200, 400); c.strokeRect(-100, 760, W + 200, 400);
  c.strokeStyle = '#4a3538'; c.lineWidth = 18;
  c.beginPath(); c.moveTo(-100, 560); c.lineTo(W + 100, 560); c.moveTo(-100, 758); c.lineTo(W + 100, 758); c.stroke();
  for (let x = -40; x < W + 100; x += 140) {
    c.lineWidth = 12; c.beginPath(); c.moveTo(x, 560); c.lineTo(x, 760); c.stroke();
    c.lineWidth = 6; c.beginPath(); c.moveTo(x, 560); c.lineTo(x + 140, 760); c.stroke();
  }
  c.strokeStyle = '#332d44'; c.lineWidth = 16;
  c.beginPath(); c.moveTo(1680, 760); c.lineTo(1680, 140); c.lineTo(1540, 140); c.stroke();
  glow(c, 1540, 165, 380, '255,220,120', 0.45 + 0.25 * dark);
  c.fillStyle = '#ffe99a'; c.beginPath(); c.arc(1540, 155, 22, 0, 7); c.fill();
  if (sparkOn > 0) {
    const sw = Math.sin(t * 16) * 38;
    c.strokeStyle = '#181826'; c.lineWidth = 12;
    c.beginPath(); c.moveTo(1180, -40); c.quadraticCurveTo(1140 + sw, 280, 1080 + sw * 1.4, lerp(160, 565, clamp(sparkOn))); c.stroke();
    const sx = 1080 + sw * 1.4, sy = lerp(160, 565, clamp(sparkOn));
    glow(c, sx, sy, 300, '110,220,255', 0.96);
    for (let i = 0; i < 12; i++) {
      const a = t * 22 + i * 0.55, l = 45 + 85 * hash(i + Math.floor(t * 30));
      c.strokeStyle = i % 2 ? '#ffffff' : '#66e0ff'; c.lineWidth = 6;
      c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + Math.cos(a) * l, sy + Math.sin(a) * l); c.stroke();
    }
  }
  c.restore();
}

function garageBg(c, t, o = {}) {
  const z = o.zoom || 1, px = o.px || 0, py = o.py || 0;
  c.save();
  c.translate(W / 2 + px, H / 2 + py); c.scale(z, z); c.translate(-W / 2, -H / 2);
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#3a3242'); g.addColorStop(1, '#241e2c');
  c.fillStyle = g; c.fillRect(-200, -200, W + 400, H + 400);
  c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(960, -100); c.lineTo(960, 95); c.stroke();
  Q.bulb(c, 960, 120, 0.72, 1);
  glow(c, 960, 200, 950, '255,215,130', 0.34);
  c.fillStyle = '#4c4252'; c.fillRect(80, 120, 1760, 700);
  c.strokeStyle = INK; c.lineWidth = 8; c.strokeRect(80, 120, 1760, 700);
  for (let r = 0; r < 10; r++) for (let k = 0; k < 22; k++) {
    if (k >= 9 && k <= 12 && r >= 1 && r <= 4) continue;
    const x = 110 + k * 78 + (hash(r * 31 + k) - 0.5) * 6;
    const y = 148 + r * 64 + (hash(k * 17 + r) - 0.5) * 5;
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
  c.fillStyle = '#5a5060'; for (let i = 0; i < 4; i++) c.fillRect(-130, 58 + i * 16, 240, 8);
  c.fillStyle = '#d9283a'; c.beginPath(); c.arc(0, -122, 10, 0, 7); c.fill();
  c.restore();
  if (o.door !== undefined) {
    const open = o.door;
    c.fillStyle = '#2d303d'; c.strokeStyle = INK; c.lineWidth = 8;
    c.fillRect(90, 210, lerp(310, 140, open), 610); c.strokeRect(90, 210, lerp(310, 140, open), 610);
    if (open < 0.2) {
      c.fillStyle = '#d93848'; c.fillRect(340, 505, 85, 24); c.strokeRect(340, 505, 85, 24);
    }
  }
  c.save(); c.translate(1740, 240);
  Q.clock(c, 74, 8 + (o.min ?? 10) / 60, o.min ?? 10, { rim: '#5a4e68', sec: (t * 6) % 60 });
  c.restore();
  c.fillStyle = '#4e4858'; c.fillRect(-200, 820, W + 400, 400);
  c.strokeStyle = INK; c.lineWidth = 8; c.beginPath(); c.moveTo(-200, 820); c.lineTo(W + 200, 820); c.stroke();
  c.restore();
}

function diaryPage(c, t, dateStr, line1, line2, resultStr, u = 0.5, tears = 0) {
  c.fillStyle = '#19152b'; c.fillRect(0, 0, W, H);
  glow(c, 960, 520, 820, '255,215,140', 0.30);
  const sc = lerp(0.96, 1.07, u);
  c.save(); c.translate(960, 540); c.scale(sc, sc); c.rotate(-0.02 + Math.sin(t * 1.4) * 0.008);
  c.fillStyle = '#2d2228'; c.strokeStyle = INK; c.lineWidth = 10;
  c.beginPath(); c.roundRect(-520, -390, 1040, 780, 22); c.fill(); c.stroke();
  c.fillStyle = '#fbf2da';
  c.beginPath(); c.roundRect(-485, -360, 970, 720, 12); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(120,145,195,0.45)'; c.lineWidth = 3;
  for (let y = -260; y <= 310; y += 56) { c.beginPath(); c.moveTo(-455, y); c.lineTo(455, y); c.stroke(); }
  c.strokeStyle = 'rgba(215,75,85,0.5)'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -360); c.lineTo(0, 360); c.stroke();
  text(c, dateStr, 0, -280, 54, '#241840');
  text(c, line1, 0, -145, 42, '#2c2238');
  text(c, line2, 0, -35, 42, '#2c2238');
  const slash = ramp(u, 0.25, 0.65);
  c.strokeStyle = '#d92438'; c.lineWidth = 12; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-390, -135); c.lineTo(lerp(-390, 390, slash), lerp(-135, -155, slash)); c.stroke();
  text(c, resultStr, 0, 155, 44, '#c61f34');
  if (tears) {
    for (let i = 0; i < 3; i++) {
      const ty = ((t * 160 + i * 240) % 520) - 240;
      c.fillStyle = 'rgba(120,195,255,0.55)';
      c.beginPath(); c.arc(-220 + i * 210, ty, 12, 0, 7); c.fill();
    }
  }
  c.restore();
}

function act1_opening(c, t) {
  if (t < 3.64) {
    c.fillStyle = '#e8cfa8'; c.fillRect(0, 0, W, H);
    glow(c, 1580, 220, 650, '255,226,155', 0.45);
    c.save(); c.translate(820, 420); c.scale(lerp(0.84, 0.92, t / 3.64), lerp(0.84, 0.92, t / 3.64));
    Q.bed(c, t, { exp: 'neutral', blink: t < 1.1 ? 0.05 : 1, yaw: lerp(0, 0.45, ramp(t, 1.2, 2.8)), press: ramp(t, 1.4, 2.2) });
    c.restore();
    const ring = t < 1.8 ? Math.sin(t * 58) * 9 : 0;
    c.save(); c.translate(1450 + ring, 425); Q.clock(c, 92, 6.5, 30, { rim: '#e03e4a', sec: (t * 6) % 60 }); c.restore();
  } else if (t < 33.80) {
    const rub = t < 5.70;
    const lookNum = t >= 13.00 && t < 19.12;
    const shutEyes = t >= 19.12 && t < 23.32;
    const teaCup = t >= 25.04 && t < 29.80;
    const leave = t >= 30.30;
    const cm = cam(lookNum
      ? { x: 0.14, y: 1.46, z: lerp(1.9, 2.48, ramp(t, 13.0, 18.8)), yaw: 0.02, pitch: 0.16, f: 1.38, ...hand(t, 0.5) }
      : shutEyes
        ? { x: -0.05, y: 1.08, z: lerp(0.85, 1.08, ramp(t, 19.1, 23.2)), yaw: 0, pitch: 0.04, f: 1.48, ...hand(t, 0.7) }
        : { x: lerp(-0.22, 0.10, ramp(t, 3.6, 33.8)), y: 1.24, z: lerp(1.05, 1.36, ramp(t, 3.6, 33.8)), yaw: 0.04, pitch: 0.07, f: 1.22, ...hand(t, 0.6) }
    );
    Q.kitchen(c, cm, t);
    if (!shutEyes) {
      const X = place(c, cm, 'maa', { x: 0.18, z: 3.65 }, {
        exp: teaCup ? talkExp('worried', t, 1) : 'soft',
        yaw: teaCup ? -0.55 : -0.22 + 0.08 * Math.sin(t), bodyYaw: teaCup ? -0.5 : -0.35,
        bob: 2.5 * Math.sin(t * 2.2), blink: blink(t % 3.1, [1.4]),
        armL: { hand: teaCup ? [-220, -450] : [-125, -470 + 12 * Math.sin(t * 3.5)], bend: 1, pose: 'grip' },
      }, { sun: 0.65, shade: 0.12 });
      if (teaCup) {
        const cp = toScreen(X, [-220, -450]);
        drawCup(c, cp[0], cp[1], X.s * 1.1);
      }
      if (t >= 16.2) {
        const p = toScreen(X, [0, -1155]);
        floatNum(c, p[0], p[1], '14', t, { pop: ramp(t, 16.2, 18.2), scale: X.s * 1.65, size: 90, glow: '200,242,255', seed: 1 });
      }
    }
    if (!lookNum) {
      const hx = shutEyes ? 0 : (rub ? lerp(-1.1, -0.52, ramp(t, 3.64, 5.7)) : (leave ? lerp(-0.52, 1.45, ramp(t, 30.3, 33.8)) : -0.52));
      const hw = (rub || leave) ? walkSide((hx + 1.1) / C.UNIT, 1, 180, C.BODY.hero) : {};
      place(c, cm, 'hero', { x: hx, z: shutEyes ? 2.0 : 2.25 }, {
        exp: shutEyes ? 'worried' : (t >= 13 ? 'shock' : 'neutral'),
        pack: leave ? 1 : 0, yaw: shutEyes ? Math.sin(t * 8) * 0.1 : 0.65, bodyYaw: shutEyes ? 0 : 0.55,
        blink: (shutEyes && t < 21.8) ? 0.03 : blink(t % 2.8, [1.2]),
        ...((rub || shutEyes) ? { armL: { hand: [-95, -660], bend: -1, pose: 'flat', ang: -1.1 }, armR: { hand: [95, -660], bend: 1, pose: 'flat', ang: Math.PI + 1.1 }, front: { armL: 'over', armR: 'over' } } : {}),
        ...hw,
      }, { sun: 0.55, shade: 0.14 });
    }
  } else if (t < 53.82) {
    const u = t - 33.80;
    streetBg(c, t, u * 85, 0);
    const hw = walkFront(u * 2.4, 0.75);
    Q.fig(c, 'hero', 380, 1020, 0.78, { exp: 'shock', pack: 1, yaw: 0.72, bodyYaw: 0.55, ...hw, blink: blink(t % 3, [1.5]) });
    if (t >= 39.0 && t < 45.10) {
      const ux = lerp(1420, 980, ramp(t, 39.0, 45.1));
      const uw = walkSide((1420 - ux) * 1.4, -1, 210);
      Q.fig(c, 'uncle', ux, 915, 0.62, { exp: 'neutral', yaw: -0.6, bodyYaw: -0.7, ...uw, prop: (cc, ink, w) => { if (w === 'mid') Q.paper(cc, -90, -510, 250, 210, ink, t); } });
      floatNum(c, ux, 200, '0', t, { pop: ramp(t, 42.4, 43.2), scale: 1.4, size: 102, col: '#f2f4ff', glow: '200,220,255', seed: 10 });
    } else if (t >= 45.10 && t < 47.00) {
      Q.fig(c, 'bhaiya', 1140, 915, 0.62, { exp: 'smile', yaw: -0.5, bodyYaw: -0.6, bob: 3 * Math.sin(t * 4) });
      floatNum(c, 1140, 200, '0', t, { pop: ramp(t, 45.2, 45.8), scale: 1.4, size: 102, col: '#f2f4ff', glow: '200,220,255', seed: 11 });
    } else if (t >= 47.00 && t < 50.30) {
      Q.fig(c, 'guard', 1140, 920, 0.64, { exp: 'neutral', yaw: -0.35, bodyYaw: -0.25, bob: 2 * Math.sin(t * 2) });
      floatNum(c, 1140, 160, '1', t, { pop: ramp(t, 48.8, 49.5), scale: 1.44, size: 104, col: '#fff5b8', glow: '255,225,130', seed: 12 });
    } else if (t >= 50.30) {
      Q.busSide(c, lerp(2050, 1160, ramp(t, 50.3, 53.5, 'out')), 865, 0.76, t, { 0: ['meera', 0, 'smile', 0.2], 2: ['rohan', 0, 'smile', -0.2] });
    }
  } else if (t < 65.40) {
    const cm = cam({ x: lerp(-0.18, 0.1, ramp(t, 53.8, 65.4)), y: 1.38, z: lerp(-1.1, -0.55, ramp(t, 53.8, 65.4)), yaw: 0.04, pitch: 0.04, f: 1.24, ...hand(t, 0.7) });
    Q.bus(c, cm, t);
    const X = place(c, cm, 'papa', { x: 0.42, z: 1.35 }, { sit: 1, exp: 'neutral', yaw: -0.25, bob: Q.SIT.tall + 3 * Math.sin(t * 7) }, { sun: 0.4 });
    const p = toScreen(X, [0, -1120]);
    floatNum(c, p[0], p[1], '1', t, { pop: ramp(t, 56.8, 58.0), scale: X.s * 1.55, size: 90, col: '#eef6ff', glow: '185,225,255', seed: 14 });
    place(c, cm, 'hero', { x: -0.58, z: 0.42 }, { exp: 'worried', pack: 1, yaw: 0.65, bodyYaw: 0.45, bob: 2 * Math.sin(t * 7) }, { sun: 0.35 });
  } else if (t < 103.20) {
    const ask = t >= 74.5 && t < 79.4;
    const laugh = t >= 79.4 && t < 83.5;
    const walkHall = t >= 91.9;
    const cm = cam(laugh
      ? { x: 0.32, y: 1.12, z: 1.45, yaw: 0.14, pitch: 0.06, f: 1.45, ...hand(t, 0.5) }
      : ask
        ? { x: -0.32, y: 1.05, z: 1.35, yaw: -0.10, pitch: 0.04, f: 1.4, ...hand(t, 0.6) }
        : { x: lerp(-0.15, 0.15, ramp(t, 65.4, 103.2)), y: 1.06, z: lerp(0.35, 1.05, ramp(t, 65.4, 103.2)), yaw: 0.02, pitch: 0.04, f: 1.2, ...hand(t, 0.7) }
    );
    S.corridor(c, cm, { farR: 380 });
    if (!walkHall) {
      const XR = place(c, cm, 'rohan', { x: 0.62, z: 2.55 }, {
        exp: laugh ? talkExp('smile', t, 1) : 'neutral',
        yaw: -0.5, bodyYaw: -0.35, bob: laugh ? 6 * Math.abs(Math.sin(t * 10)) : 2.5 * Math.sin(t * 2.5), blink: blink(t % 2.8, [1.2]),
      }, { sun: 0.5 });
      const pr = toScreen(XR, [0, -1040]);
      floatNum(c, pr[0], pr[1], '2', t, { pop: ramp(t, 69.0, 70.2), scale: XR.s * 1.65, size: 94, col: '#7dff9e', glow: '80,255,140', seed: 20 });
      place(c, cm, 'hero', { x: -0.48, z: 2.45 }, { exp: ask ? talkExp('worried', t, 1) : 'worried', pack: 1, yaw: 0.58, bodyYaw: 0.4, blink: blink(t % 3.1, [1.4]) }, { sun: 0.6 });
    } else {
      const hw = walkFront((t - 91.9) * 2.2, 0.6);
      place(c, cm, 'hero', { x: -0.42, z: 2.25 }, { exp: 'worried', pack: 1, yaw: 0.5, bodyYaw: 0.3, ...hw }, { sun: 0.5 });
      if (t < 99.0) {
        const XS = place(c, cm, 'arjun', { x: 0.65, z: 2.8 }, { exp: 'neutral', yaw: -0.4 }, { sun: 0.4 });
        const ps = toScreen(XS, [0, -1060]);
        floatNum(c, ps[0], ps[1], t < 97.9 ? '0' : '1', t, { scale: XS.s * 1.55, size: 88, col: '#eef2ff', glow: '200,220,255', seed: 21 });
      } else if (t < 101.3) {
        const XT = place(c, cm, 'sir', { x: 0.65, z: 2.8 }, { exp: 'neutral', yaw: -0.4 }, { sun: 0.4 });
        const pt = toScreen(XT, [0, -1160]);
        floatNum(c, pt[0], pt[1], '0', t, { scale: XT.s * 1.55, size: 90, col: '#eef2ff', glow: '200,220,255', seed: 22 });
      } else {
        const XN = place(c, cm, 'meera', { x: 0.65, z: 2.8 }, { exp: 'soft', yaw: -0.4 }, { sun: 0.4 });
        const pn = toScreen(XN, [0, -1060]);
        floatNum(c, pn[0], pn[1], '2', t, { scale: XN.s * 1.55, size: 90, col: '#7dff9e', glow: '80,255,140', seed: 23 });
      }
    }
  } else if (t < 151.10) {
    if (t >= 135.3 && t < 137.4) {
      F.eyeShot(c, {
        zoom: lerp(1.0, 1.35, (t - 135.3) / 2.1), open: 1.08, brow: 0.75,
        reflect: q => { text(q, '482', 12, 24, 96, '#ff3b4e', { st: 8 }); },
      });
      return;
    }
    const pushKabir = t >= 110.0 && t < 135.3;
    const period1 = t >= 137.4;
    const cm = cam(pushKabir
      ? { x: lerp(0.5, 1.15, ramp(t, 110.0, 134.5)), y: 1.36, z: lerp(2.1, 3.55, ramp(t, 110.0, 134.5)), yaw: 0.14, pitch: 0.08, f: 1.5, ...hand(t, 0.5) }
      : { x: lerp(-0.25, 0.35, ramp(t, 137.4, 151.1)), y: 1.42, z: lerp(0.95, 1.55, ramp(t, 137.4, 151.1)), yaw: 0.06, pitch: 0.03, f: 1.18, ...hand(t, 0.6) }
    );
    Q.classroom(c, cm, t);
    Q.seats(c, cm, t, { r0: 2, r1: 4 });
    const XK = place(c, cm, 'kabirDark', { x: 1.48, z: 5.2 }, {
      sit: 1, exp: 'angry', yaw: -0.35 + 0.08 * Math.sin(t * 0.9), bodyYaw: -0.25,
      lean: period1 ? 0.22 : 0, bob: Q.SIT.tall + 2 * Math.sin(t * 2), blink: blink(t % 3.8, [2.1]),
    }, { shade: 0.35 });
    const pk = toScreen(XK, [0, -1160]);
    if (t >= 132.8) {
      floatNum(c, pk[0], pk[1], '482', t, { pop: ramp(t, 132.8, 135.2), scale: XK.s * 2.15, size: 112, col: '#ff3b4e', glow: '255,40,65', ga: 0.98, seed: 482 });
    }
    if (!pushKabir) {
      const lookBack = period1 ? Math.sin(t * 1.4) > -0.2 : false;
      place(c, cm, 'hero', { x: -0.38, z: 2.8 }, { sit: 1, exp: 'scared', yaw: lookBack ? 1.25 : 0.2, bodyYaw: lookBack ? 0.55 : 0, bob: Q.SIT.hero + 2 * Math.sin(t * 3) }, { sun: 0.4 });
      place(c, cm, 'rohan', { x: -1.45, z: 2.9 }, { sit: 1, exp: 'neutral', yaw: 0.25, bob: Q.SIT.kid }, { sun: 0.4 });
    }
    Q.beam(c, cm, 0.28);
  } else if (t < 181.90) {
    const cm = cam({ x: lerp(-0.15, 0.15, ramp(t, 151.1, 181.9)), y: 1.08, z: lerp(0.7, 1.1, ramp(t, 151.1, 181.9)), yaw: 0.03, pitch: 0.04, f: 1.24, ...hand(t, 0.6) });
    S.corridor(c, cm, { farR: 380 });
    place(c, cm, 'hero', { x: -0.52, z: 2.45 }, { exp: talkExp('worried', t, 1), yaw: 0.65, bodyYaw: 0.45 }, { sun: 0.55 });
    const XR = place(c, cm, 'rohan', { x: 0.55, z: 2.55 }, { exp: 'worried', yaw: -0.55, bodyYaw: -0.4 }, { sun: 0.5 });
    const pr = toScreen(XR, [0, -1040]);
    floatNum(c, pr[0], pr[1], '2', t, { scale: XR.s * 1.55, size: 90, col: '#7dff9e', glow: '80,255,140', seed: 24 });
    if (t >= 161.5 && t < 172.0) {
      const X3 = place(c, cm, t < 166.5 ? 'arjun' : 'kabir', { x: 0.05, z: 3.9 }, { exp: 'smile', yaw: 0.1 }, { sun: 0.4 });
      const p3 = toScreen(X3, [0, -1080]);
      floatNum(c, p3[0], p3[1], '0', t, { scale: X3.s * 1.65, size: 94, col: '#eef2ff', glow: '200,220,255', seed: 29 });
    }
  } else {
    const choke = t >= 193.6 && t < 206.7;
    const pat = t >= 202.6 && t < 206.9;
    const relief = t >= 206.9;
    const cm = cam(choke
      ? { x: -0.22, y: 1.18, z: lerp(-2.1, -1.55, ramp(t, 193.6, 203.0)), yaw: -0.05, pitch: 0.04, f: 1.44, ...hand(t, 1.2) }
      : { x: lerp(-0.15, 0.12, ramp(t, 181.9, 216.1)), y: 1.25, z: lerp(-2.45, -1.9, ramp(t, 181.9, 216.1)), yaw: 0.04, pitch: 0.03, f: 1.26, ...hand(t, 0.6) }
    );
    Q.canteen(c, cm, t); Q.counter(c, cm, t); Q.displayCase(c, cm, -0.8, 0.35, { t });
    place(c, cm, 'hero', { x: -0.45, z: -0.8 }, {
      exp: choke ? 'scared' : (relief ? 'shock' : 'worried'), tear: t >= 198.5 && t < 208.5 ? 1 : 0,
      yaw: relief ? 0.65 : 0.4, bodyYaw: 0.3,
      headY: choke ? Math.sin(t * 26) * 16 : 0,
      lean: choke ? 0.25 : 0,
      armL: { hand: choke ? [-45, -565] : [-90, -320], bend: 1 },
      armR: { hand: choke ? [45, -565] : [90, -320], bend: -1 },
    }, { sun: 0.4 });
    const patSwing = pat ? Math.sin((t - 202.6) * 15) * 45 : 0;
    const XR = place(c, cm, 'rohan', { x: pat ? 0.12 : 0.65, z: -0.85 }, {
      exp: pat ? 'worried' : (relief ? 'soft' : 'smile'), yaw: -0.55, bodyYaw: -0.45,
      armL: { hand: pat ? [-185, -455 + patSwing] : [-90, -320], bend: 1 },
    }, { sun: 0.4 });
    const pr = toScreen(XR, [0, -1040]);
    floatNum(c, pr[0], pr[1], '2', t, { scale: XR.s * 1.62, size: 94, col: '#7dff9e', glow: '80,255,140', seed: 25 });
    if (t >= 210.0) {
      c.fillStyle = `rgba(255,255,255,${0.48 * Math.sin(ramp(t, 210.0, 215.8) * Math.PI)})`;
      c.fillRect(0, 0, W, H);
    }
  }
  F.motes(c, t, 16);
}

function act2_van(c, t) {
  if (t < 236.41) {
    const cm = cam({ x: 0.25, y: 1.32, z: lerp(-1.95, -1.45, ramp(t, 216.1, 236.4)), yaw: 0.1, pitch: 0.08, f: 1.46, ...hand(t, 0.5) });
    Q.canteen(c, cm, t); Q.counter(c, cm, t);
    const XR = place(c, cm, 'rohan', { x: 0.45, z: -0.85 }, { exp: 'soft', yaw: -0.45, bodyYaw: -0.35, bob: 2 * Math.sin(t * 2) }, { sun: 0.4 });
    const pr = toScreen(XR, [0, -1040]);
    floatNum(c, pr[0], pr[1], t > 217.5 ? '3' : '2', t, { scale: XR.s * 1.82, size: 104, col: '#ffffff', glow: '160,255,190', ga: 0.98, seed: 30 });
    place(c, cm, 'hero', { x: -0.55, z: -0.8 }, { exp: 'shock', yaw: 0.65, bodyYaw: 0.5 }, { sun: 0.4 });
    if (t < 219.5) { c.fillStyle = `rgba(255,255,255,${0.6 * (1 - ramp(t, 216.2, 219.5))})`; c.fillRect(0, 0, W, H); }
  } else if (t < 270.13) {
    Q.voidBg(c, t);
    const who = t < 253.8 ? 'maa' : (t < 260.7 ? 'papa' : (t < 266.3 ? 'meera' : 'rohan'));
    const num = t < 253.8 ? '14' : (t < 260.7 ? '1' : (t < 266.3 ? '2' : '3'));
    Q.fig(c, who, 960, 980, 0.80, { exp: 'soft', yaw: Math.sin(t) * 0.25, bob: 3 * Math.sin(t * 2.5) });
    floatNum(c, 960, 125, num, t, { scale: 1.55, size: 112, col: '#ffffff', glow: '185,235,255', seed: 40 });
    F.motes(c, t, 28, '200,235,255', 0.7);
  } else if (t < 296.77) {
    const cm = cam({ x: lerp(0.35, 0.72, ramp(t, 270.1, 296.7)), y: 1.32, z: lerp(-2.1, -1.35, ramp(t, 270.1, 296.7)), yaw: 0.14, pitch: 0.08, f: 1.44, ...hand(t, 0.5) });
    Q.canteen(c, cm, t); Q.counter(c, cm, t);
    const XK = place(c, cm, 'kabirDark', { x: 0.95, z: 0.1 }, { exp: 'angry', yaw: -0.35, bodyYaw: -0.2, bob: 2 * Math.sin(t * 2) }, { shade: 0.3 });
    const pk = toScreen(XK, [0, -1160]);
    floatNum(c, pk[0], pk[1], '482', t, { scale: XK.s * 1.98, size: 108, col: '#ff3b4e', glow: '255,40,65', ga: 0.98, seed: 482 });
    place(c, cm, 'hero', { x: -0.85, z: -0.95 }, { exp: 'shock', yaw: 0.72, bodyYaw: 0.55 }, { sun: 0.4 });
  } else if (t < 309.21) {
    const hit = ramp(t, 300.5, 303.0, 'out');
    const cm = cam({ x: 0.1, y: 1.24, z: -1.9, yaw: 0.04, pitch: 0.04, f: 1.32, ...hand(t, 0.9) });
    Q.canteen(c, cm, t); Q.counter(c, cm, t);
    const XH = place(c, cm, 'hero', { x: -0.45, z: -0.8 }, { exp: hit > 0.3 ? 'shock' : 'smile', yaw: 0.5, lean: hit > 0.2 ? -0.18 : 0 }, { sun: 0.4 });
    place(c, cm, 'kabirDark', { x: lerp(0.85, -0.05, hit), z: -0.75 }, { exp: 'angry', yaw: -0.7, bodyYaw: -0.6 }, { shade: 0.3 });
    const bp = toScreen(XH, [110, -430]);
    drawBottle(c, bp[0] + hit * 180, bp[1] + hit * hit * 320, hit * 3.5, hit > 0.85 ? 1 : 0);
    c.fillStyle = 'rgba(130,85,45,0.18)'; c.fillRect(0, 0, W, H);
  } else if (t < 322.29) {
    const trip = ramp(t, 314.0, 317.2, 'out');
    const cm = cam({ x: 0.1, y: 1.02, z: 1.25, yaw: 0.05, pitch: 0.06, f: 1.3, ...hand(t, 0.9) });
    S.corridor(c, cm, { farR: 350 });
    place(c, cm, 'kabirDark', { x: 0.45, z: 2.85 }, { exp: 'angry', yaw: -0.65, bodyYaw: -0.5 }, { shade: 0.25 });
    place(c, cm, 'hero', { x: lerp(-0.55, 0.05, trip), z: 2.7 }, { exp: 'scared', yaw: 0.65, lean: trip * 0.55, bob: trip * 120 }, { sun: 0.5 });
    if (t >= 318.0) place(c, cm, 'sir', { x: -1.1, z: 3.8 }, { exp: 'angry', yaw: 0.5 }, { sun: 0.4 });
    c.fillStyle = 'rgba(130,85,45,0.18)'; c.fillRect(0, 0, W, H);
  } else if (t < 362.07) {
    const cm = cam({ x: 0, y: 1.06, z: lerp(1.1, 1.45, ramp(t, 322.3, 362.0)), yaw: 0.04, pitch: 0.05, f: 1.32, ...hand(t, 0.7) });
    S.corridor(c, cm, { farR: 350 });
    const XK = place(c, cm, 'kabirDark', { x: 0.65, z: 3.0 }, { exp: 'angry', yaw: -0.6, bodyYaw: -0.45, armL: { hand: [-120, -440], pose: 'grip' }, armR: { hand: [80, -440], pose: 'grip' } }, { shade: 0.28 });
    const pk = toScreen(XK, [0, -1150]);
    floatNum(c, pk[0], pk[1], '482', t, { scale: XK.s * 1.88, size: 102, col: '#ff3b4e', glow: '255,40,65', seed: 482 });
    place(c, cm, 'hero', { x: -0.55, z: 2.85 }, { exp: t < 337.4 ? 'sad' : 'angry', tear: t < 337.4 ? 1 : 0, yaw: 0.65, bodyYaw: 0.5 }, { sun: 0.5 });
    if (t < 335.0) {
      const pf = toScreen(XK, [-20, -430]);
      for (let i = 0; i < 6; i++) {
        c.save(); c.translate(pf[0] + (i - 2.5) * 28 + Math.sin(t * 5 + i) * 16, pf[1] + ((t - 322.3) * 45 + i * 30) % 260);
        c.rotate(t * 2 + i); c.fillStyle = '#fffdf5'; c.strokeStyle = INK; c.lineWidth = 3;
        c.fillRect(-16, -12, 32, 24); c.strokeRect(-16, -12, 32, 24); c.restore();
      }
      c.fillStyle = 'rgba(130,85,45,0.18)'; c.fillRect(0, 0, W, H);
    }
  } else {
    const u = t - 362.07;
    const yank = ramp(t, 383.0, 388.5, 'out');
    const vanPass = ramp(t, 400.5, 408.5, 'lin');
    const zoom = t >= 382.5 && t < 411.0 ? lerp(1.02, 1.16, ramp(t, 382.5, 402.0)) : 1.02;
    c.save(); c.translate(W / 2, H / 2); c.scale(zoom, zoom); c.translate(-W / 2, -H / 2);
    streetBg(c, t, 400 + Math.min(u, 22) * 32, 0.32);
    c.fillStyle = 'rgba(255,255,255,0.78)';
    for (let i = 0; i < 6; i++) c.fillRect(720 + i * 95, 835, 58, 220);
    const hx = lerp(860, 520, yank);
    const hy = lerp(930, 815, yank);
    const hw = t < 382.5 ? walkFront(u * 2.4, 0.65) : {};
    Q.fig(c, 'hero', hx, hy, 0.72, {
      exp: t >= 394.8 && t < 401 ? 'angry' : (yank > 0.15 ? 'shock' : 'angry'),
      pack: 1, yaw: 0.65, bodyYaw: 0.45, lean: yank > 0.15 && yank < 0.92 ? -0.36 : 0, ...hw,
    });
    if (t >= 391.5) {
      const dp = ramp(t, 391.5, 394.5, 'out');
      drawPhone(c, lerp(hx + 60, hx + 165, dp), lerp(hy - 220, 865, dp), dp * 1.1, 0.9);
    }
    if (t >= 382.5) {
      Q.fig(c, 'kabirDark', hx - 165, 815, 0.72, { exp: 'angry', yaw: 0.45, bodyYaw: 0.35, armR: { hand: yank < 0.95 ? [165, -490] : [90, -280], bend: -1, pose: 'grip' } });
      floatNum(c, hx - 165, 115, '482', t, { scale: 1.32, size: 96, col: '#ff3b4e', glow: '255,40,65', seed: 482 });
    }
    if (vanPass > 0.01 && vanPass < 0.99) {
      const vx = lerp(2400, -750, vanPass);
      c.save(); c.translate(vx, 930);
      c.fillStyle = '#e8ecf4'; c.strokeStyle = INK; c.lineWidth = 10;
      c.beginPath(); c.roundRect(-280, -240, 560, 220, 22); c.fill(); c.stroke();
      c.fillStyle = '#d93848'; c.fillRect(-275, -130, 550, 36);
      c.fillStyle = '#8ecae6'; c.fillRect(-260, -220, 140, 90);
      for (const wx of [-170, 170]) { c.fillStyle = '#232030'; c.beginPath(); c.arc(wx, 0, 56, 0, 7); c.fill(); c.stroke(); }
      c.restore();
    }
    c.restore();
  }
}

function act3_surveillance_bridge(c, t) {
  if (t < 449.66) {
    streetBg(c, t, 600, 0.35);
    const handPhone = t >= 427.5 && t < 434.5;
    const walkAway = ramp(t, 435.3, 449.5);
    const kx = lerp(820, 1360, walkAway);
    const kw = t >= 435.3 ? walkSide((kx - 820) * 1.4, 1, 210) : {};
    Q.fig(c, 'kabirDark', kx, 835, 0.72, {
      exp: handPhone ? talkExp('angry', t, 1) : 'neutral',
      yaw: t >= 435.3 ? 0.9 : -0.55, bodyYaw: t >= 435.3 ? 0.85 : -0.4,
      armL: handPhone ? { hand: [-180, -420], bend: 1, pose: 'grip' } : undefined, ...kw,
    });
    if (handPhone) drawPhone(c, kx - 135, 530, -0.2, 0.95);
    floatNum(c, kx, 115, t >= 445.7 ? '483' : '482', t, { scale: 1.42, size: 104, col: '#ff3b4e', glow: '255,40,65', ga: 0.98, seed: 483 });
    Q.fig(c, 'hero', 480, 945, 0.76, { exp: 'shock', pack: 1, yaw: 0.7, bodyYaw: 0.5 });
  } else if (t < 465.34) {
    Q.nightSky(c, t);
    c.save(); c.translate(960, 480); c.scale(lerp(0.92, 1.0, ramp(t, 449.6, 465.3)), lerp(0.92, 1.0, ramp(t, 449.6, 465.3)));
    Q.bed(c, t, { exp: 'worried', yaw: Math.sin(t) * 0.25, blink: blink(t % 3.5, [1.8]), press: 0 });
    c.restore();
    c.fillStyle = 'rgba(18,16,58,0.34)'; c.fillRect(0, 0, W, H);
  } else if (t < 493.86) {
    const cm = cam({ x: 0.05, y: 1.15, z: lerp(0.85, 1.25, ramp(t, 465.3, 493.8)), yaw: 0.03, pitch: 0.04, f: 1.28, ...hand(t, 0.6) });
    S.corridor(c, cm, { farR: 350 });
    place(c, cm, 'hero', { x: -0.5, z: 2.6 }, { exp: talkExp('worried', t, 1), yaw: 0.65, bodyYaw: 0.5, pack: 1 }, { sun: 0.5 });
    const XR = place(c, cm, 'rohan', { x: 0.55, z: 2.6 }, { exp: t > 479 ? 'shock' : 'neutral', yaw: -0.65, bodyYaw: -0.5 }, { sun: 0.5 });
    const pr = toScreen(XR, [0, -1040]);
    floatNum(c, pr[0], pr[1], '3', t, { scale: XR.s * 1.55, size: 90, col: '#7dff9e', glow: '80,255,140', seed: 33 });
  } else if (t < 505.54) {
    streetBg(c, t, 200, 0);
    c.strokeStyle = '#181826'; c.lineWidth = 10;
    c.beginPath(); c.moveTo(-40, 180); c.quadraticCurveTo(640, 290, 1960, 160); c.stroke();
    Q.fig(c, 'hero', 620, 960, 0.74, { exp: 'worried', yaw: 0.6, bodyYaw: 0.3 });
    Q.fig(c, 'kabirDark', 1220, 930, 0.72, { exp: 'worried', yaw: -0.55, lookY: -0.85, bodyYaw: -0.4 });
    floatNum(c, 1220, 130, '483', t, { scale: 1.38, size: 98, col: '#ff3b4e', glow: '255,40,65', seed: 483 });
  } else if (t < 522.54) {
    const cm = cam({ x: 0.35, y: 1.3, z: lerp(1.5, 2.2, ramp(t, 505.5, 522.5)), yaw: 0.1, pitch: 0.06, f: 1.36, ...hand(t, 0.5) });
    Q.classroom(c, cm, t); Q.seats(c, cm, t, { r0: 2, r1: 3 });
    const showDiary = t >= 514.1;
    const XK = place(c, cm, 'kabirDark', { x: 1.15, z: 4.5 }, {
      sit: 1, exp: 'worried', yaw: -0.35, lookY: 0.45, bob: Q.SIT.tall + 2 * Math.sin(t * 2),
      armL: { hand: [-110, -390], pose: 'grip' },
    }, { shade: 0.3 });
    const pk = toScreen(XK, [0, -1150]);
    floatNum(c, pk[0], pk[1], '483', t, { scale: XK.s * 1.95, size: 102, col: '#ff3b4e', glow: '255,40,65', seed: 483 });
    if (showDiary) {
      const dp = toScreen(XK, [-120, -380]);
      drawDiary(c, dp[0], dp[1], -0.15, XK.s * 1.4);
    }
    place(c, cm, 'hero', { x: -0.8, z: 3.1 }, { sit: 1, exp: 'worried', yaw: 0.85, bob: Q.SIT.hero }, { sun: 0.4 });
  } else if (t < 531.66) {
    const cm = cam({ x: 0.35, y: 1.24, z: lerp(1.5, 1.95, ramp(t, 522.5, 531.6)), yaw: 0.1, pitch: 0.08, f: 1.5, ...hand(t, 0.5) });
    S.corridor(c, cm, { farR: 350 });
    const XK = place(c, cm, 'kabirDark', { x: 0.55, z: 2.9 }, { exp: 'angry', yaw: -0.35, armR: { hand: [120, -420], pose: 'flat' } }, { shade: 0.25 });
    const hp = toScreen(XK, [120, -420]);
    drawBandage(c, hp[0], hp[1], 0);
    const bp = toScreen(XK, [-55, -830]);
    c.fillStyle = 'rgba(70,85,180,0.55)'; c.beginPath(); c.ellipse(bp[0], bp[1], 24, 14, -0.2, 0, 7); c.fill();
    const pk = toScreen(XK, [0, -1150]);
    floatNum(c, pk[0], pk[1], '483', t, { scale: XK.s * 1.78, size: 96, col: '#ff3b4e', glow: '255,40,65', seed: 483 });
  } else if (t < 567.62) {
    const grab = t >= 550.6;
    const cm = cam({ x: 0, y: 1.15, z: lerp(0.9, 1.35, ramp(t, 531.6, 567.6)), yaw: 0, pitch: 0.04, f: 1.35, ...hand(t, 0.7) });
    S.corridor(c, cm, { farR: 350 });
    c.fillStyle = 'rgba(20,18,52,0.28)'; c.fillRect(0, 0, W, H);
    place(c, cm, 'rohan', { x: grab ? 0.36 : 0.52, z: 2.5 }, {
      exp: talkExp('scared', t, 1), yaw: -0.7, bodyYaw: -0.55,
      armL: grab ? { hand: [-210, -490], pose: 'grip' } : undefined,
    }, { shade: 0.2 });
    place(c, cm, 'hero', { x: -0.52, z: 2.5 }, { exp: 'scared', yaw: 0.7, bodyYaw: 0.55, pack: 1 }, { shade: 0.2 });
  } else if (t < 593.21) {
    Q.nightSky(c, t);
    c.save(); c.translate(960, 480); c.scale(lerp(0.94, 1.04, ramp(t, 567.6, 593.2)), lerp(0.94, 1.04, ramp(t, 567.6, 593.2)));
    Q.bed(c, t, { exp: 'angry', yaw: Math.sin(t * 2.2) * 0.45, blink: blink(t % 3.2, [1.5]), press: 0 });
    c.restore();
    c.fillStyle = 'rgba(18,16,58,0.34)'; c.fillRect(0, 0, W, H);
  } else if (t < 618.75) {
    const u = t - 593.21;
    streetBg(c, t, 900 + u * 120, 0.55);
    const hw = walkSide(u * 260, 1, 200, C.BODY.hero);
    Q.fig(c, 'hero', 780, 955, 0.76, { exp: 'worried', pack: 1, yaw: 0.75, bodyYaw: 0.85, ...hw });
  } else {
    const u = t - 618.75;
    const bend = ramp(t, 652.0, 661.0);
    bridgeBg(c, t, lerp(0.25, 0.65, ramp(u, 0, 45)), 0, lerp(1.0, 1.08, ramp(u, 0, 45)));
    Q.fig(c, 'hero', 880, 910, 0.74, {
      exp: t > 642 ? 'sad' : 'worried', pack: 1,
      yaw: lerp(0.45, -0.35, ramp(u, 12, 32)), lean: bend * 0.38, bob: bend * 68,
      armL: { hand: [lerp(-90, 175, bend), lerp(-250, -430, bend)], bend: 1, pose: 'flat' },
    });
  }
}

function act4_rescue_diary(c, t) {
  if (t < 758.61) {
    const sparkOn = ramp(t, 668.0, 714.5);
    const shove = ramp(t, 706.9, 713.8, 'out');
    const explode = t >= 714.0 && t < 720.0;
    const shake = explode ? Math.sin(t * 72) * 16 : 0;
    const limpAway = ramp(t, 753.0, 758.6);
    c.save(); c.translate(shake, shake * 0.6);
    bridgeBg(c, t, 0.68, sparkOn, explode ? 1.12 : 1.0);
    if (explode) { c.fillStyle = `rgba(140,230,255,${0.8 * (1 - ramp(t, 714.0, 720.0))})`; c.fillRect(0, 0, W, H); }
    const hx = lerp(880, 480, shove);
    Q.fig(c, 'hero', hx, lerp(915, 960, shove), 0.72, { exp: 'scared', pack: 1, yaw: 0.72, lean: shove > 0.2 ? -0.35 : 0 });
    if (t >= 696.5) {
      const kx = lerp(1620, 960, ramp(t, 696.5, 713.5, 'out')) + limpAway * 620;
      const kw = t >= 753.0 ? walkSide(limpAway * 420, 1, 180) : {};
      Q.fig(c, 'kabirDark', kx, 915, 0.74, {
        exp: t >= 724 ? 'sad' : 'angry', yaw: t >= 753 ? 0.85 : -0.65, bodyYaw: t >= 753 ? 0.8 : -0.5,
        armL: t >= 724 ? { hand: [-70, -520], pose: 'grip' } : { hand: [-155, -490], pose: 'flat' }, ...kw,
      });
      if (t >= 727.5 && t < 756.0) {
        c.fillStyle = 'rgba(205,25,40,0.88)'; c.beginPath(); c.ellipse(kx - 45, 585, 22, 34, 0.2, 0, 7); c.fill();
      }
      floatNum(c, kx, 125, t >= 749.4 ? '484' : '483', t, { scale: 1.45, size: 106, col: '#ff3b4e', glow: '255,40,65', ga: 0.98, seed: 484 });
    }
    c.restore();
  } else if (t < 788.77) {
    bridgeBg(c, t, 0.74, 0, lerp(1.0, 1.12, ramp(t, 758.6, 788.7)));
    const pick = ramp(t, 772.0, 776.0);
    Q.fig(c, 'hero', 780, 945, 0.76, { exp: 'shock', pack: 1, yaw: 0.4, lookY: 0.5, armL: { hand: [95, lerp(-220, -420, pick)], pose: 'grip' } });
    drawDiary(c, lerp(960, 865, pick), lerp(915, 625, pick), lerp(0.35, -0.08, pick), lerp(1.0, 1.35, pick));
  } else if (t < 811.89) {
    diaryPage(c, t, '14 AUGUST — 07:10 AM', 'Mussoorie Bus #2 Brake Fail (Seat 12)', 'Action: Hide his permission form', 'Result: He hates me, but he is SAFE.', (t - 788.77) / 23.12);
  } else if (t < 832.53) {
    diaryPage(c, t, '09 OCTOBER — 02:40 PM', 'Locker #44 Heavy Ceiling Panel Fall', 'Action: Trip him 4 seconds early', 'Result: 3-day suspension. He survived.', (t - 811.89) / 20.64);
  } else if (t < 853.77) {
    diaryPage(c, t, '19 NOVEMBER — 12:15 PM', 'Canteen Bottle — Severe Contamination', 'Action: Knock & smash bottle from hand', 'Result: Everyone calls me crazy. Alive.', (t - 832.53) / 21.24, t > 850.5 ? 1 : 0);
  } else if (t < 868.57) {
    diaryPage(c, t, 'TODAY — 05:40 PM', 'Old Railway Bridge — Snapped Live Wire', 'Missed bus. Running 4 km...', 'PLEASE DON\'T BE LATE!', (t - 853.77) / 14.8, 1);
  } else if (t < 892.77) {
    bridgeBg(c, t, 0.78, 0, 1.05);
    Q.fig(c, 'hero', 860, 980, 0.78, { exp: 'sad', tear: 1, pack: 1, lean: 0.2, yaw: 0.2 });
    if (t >= 884.0) {
      c.save(); c.translate(960, 420);
      c.fillStyle = '#fbf2da'; c.strokeStyle = INK; c.lineWidth = 8;
      c.beginPath(); c.roundRect(-340, -110, 680, 220, 14); c.fill(); c.stroke();
      text(c, 'RAILWAY COLONY', 0, -28, 52, '#241840');
      text(c, 'QUARTER NO. 18', 0, 44, 58, '#c81e32');
      c.restore();
    }
  } else if (t < 914.05) {
    streetBg(c, t, (t - 892.77) * 210, 1);
    const hw = walkSide((t - 892.77) * 480, 1, 200, C.BODY.hero);
    Q.fig(c, 'hero', 840, 950, 0.76, { exp: 'sad', tear: 1, pack: 1, yaw: 0.85, bodyYaw: 0.95, ...hw });
    drawDiary(c, 895, 620, 0.15, 0.9);
  } else {
    garageBg(c, t, { min: 5, door: 0.8, zoom: lerp(1.0, 1.16, ramp(t, 914.0, 935.8)) });
    Q.fig(c, 'hero', 420, 1020, 0.78, { exp: 'shock', tear: 1, yaw: 0.45, bodyYaw: 0.35, lookY: -0.5 });
  }
}

function act5_climax_ending(c, t) {
  if (t < 984.08) {
    c.fillStyle = '#181424'; c.fillRect(0, 0, W, H);
    glow(c, 960, 540, 780, '255,165,90', 0.35);
    const z = lerp(0.96, 1.15, (t - 935.8) / 48.28);
    c.save(); c.translate(960, 540); c.scale(z, z);
    c.fillStyle = '#ede0be'; c.strokeStyle = INK; c.lineWidth = 10;
    c.beginPath(); c.roundRect(-520, -390, 1040, 780, 14); c.fill(); c.stroke();
    text(c, 'HIGHWAY CAR FIRE — 2 YEARS AGO', 0, -315, 48, '#281e30');
    c.fillStyle = '#382032'; c.fillRect(-450, -255, 900, 420); c.strokeRect(-450, -255, 900, 420);
    glow(c, 150, -50, 340, '255,120,40', 0.8);
    Q.fig(c, 'papa', -90, 155, 0.36, { exp: 'worried', yaw: -0.35 });
    Q.fig(c, 'tinni', 40, 155, 0.26, { exp: 'scared', tear: 1, yaw: 0.2 });
    text(c, 'Brave father saved 6-year-old girl,', 0, 235, 42, '#2a2034');
    text(c, 'ran back into flames... never returned.', 0, 295, 42, '#b02436');
    c.restore();
  } else if (t < 1069.80) {
    const z = t >= 1008.8 ? lerp(1.0, 1.09, ramp(t, 1008.8, 1069.8)) : 1.0;
    garageBg(c, t, { min: 8, door: 0.6, zoom: z });
    Q.fig(c, 'kabirDark', 1240, 1015, 0.78, { exp: talkExp('sad', t, t >= 1012), yaw: -0.55, bodyYaw: -0.45, tear: 0.6, bob: 2 * Math.sin(t * 2) });
    drawBandage(c, 1192, 650, 1);
    floatNum(c, 1240, 125, '484', t, { scale: 1.35, size: 98, col: '#ff3b4e', glow: '255,40,65', seed: 484 });
    Q.fig(c, 'hero', 580, 1020, 0.78, { exp: 'sad', tear: 1, yaw: 0.6, bodyYaw: 0.5, bob: 2 * Math.sin(t * 2.3) });
    if (t >= 1023.0 && t < 1035.0) {
      c.save(); c.globalAlpha = 0.88;
      c.fillStyle = 'rgba(20,16,38,0.72)'; c.fillRect(620, 120, 680, 150);
      text(c, 'EVERY MORNING — 6:00 AM', 960, 195, 48, '#ffd966');
      c.restore();
    }
  } else if (t < 1094.80) {
    garageBg(c, t, { min: 9, door: 0.6, zoom: 1.06 });
    Q.fig(c, 'kabirDark', 1240, 1015, 0.78, { exp: 'sad', yaw: -0.55, bodyYaw: -0.45, armR: { hand: [-150, -430], bend: 1, pose: 'grip' } });
    floatNum(c, 1240, 125, '484', t, { scale: 1.35, size: 98, col: '#ff3b4e', glow: '255,40,65', seed: 484 });
    Q.fig(c, 'hero', 580, 1020, 0.78, { exp: 'shock', tear: 1, yaw: 0.6, bodyYaw: 0.5 });
    if (t >= 1076.0) {
      c.save(); c.translate(960, 490); c.rotate(-0.04 + Math.sin(t * 2) * 0.01);
      c.fillStyle = '#ffe066'; c.strokeStyle = INK; c.lineWidth = 10;
      c.fillRect(-190, -170, 380, 340); c.strokeRect(-190, -170, 380, 340);
      text(c, '#485', 0, -65, 92, '#c81e32'); text(c, 'TONIGHT', 0, 28, 48, '#241838'); text(c, '8:15 PM', 0, 95, 62, '#241838');
      c.restore();
    }
  } else if (t < 1110.47) {
    c.fillStyle = '#1b1726'; c.fillRect(0, 0, W, H);
    glow(c, 960, 520, 760, '255,220,150', 0.34);
    c.fillStyle = '#4e4858'; c.fillRect(160, 240, 1600, 620); c.strokeStyle = INK; c.lineWidth = 10; c.strokeRect(160, 240, 1600, 620);
    c.fillStyle = '#faf6ee'; c.beginPath(); c.roundRect(420, 360, 620, 360, 12); c.fill(); c.stroke();
    text(c, 'FOR MY LITTLE SISTER', 730, 540, 44, '#241838');
    c.fillStyle = '#2d5a8c'; c.beginPath(); c.roundRect(1120, 350, 320, 220, 10); c.fill(); c.stroke();
    text(c, 'PASSBOOK', 1280, 465, 36, '#ffe57f');
    c.fillStyle = '#e6c255'; c.beginPath(); c.arc(1210, 680, 34, 0, 7); c.fill(); c.stroke();
    c.fillRect(1240, 668, 120, 22); c.strokeRect(1240, 668, 120, 22);
  } else if (t < 1140.67) {
    streetBg(c, t, 1400, 1);
    const truckX = lerp(2350, 1080, ramp(t, 1122.0, 1137.0, 'out'));
    Q.fig(c, 'hero', 620, 860, 0.72, { exp: 'scared', yaw: 0.6 });
    Q.fig(c, 'kabirDark', 840, 865, 0.74, { exp: 'angry', yaw: -0.5, armL: { hand: [-150, -470], pose: 'flat' } });
    c.save(); c.translate(truckX, 890);
    glow(c, -260, -80, 360, '255,235,140', 0.85);
    c.fillStyle = '#b8323e'; c.strokeStyle = INK; c.lineWidth = 10;
    c.beginPath(); c.roundRect(-260, -320, 560, 300, 20); c.fill(); c.stroke();
    c.fillStyle = '#8ecae6'; c.fillRect(-240, -290, 160, 120);
    for (const wx of [-160, 180]) { c.fillStyle = '#1e1c28'; c.beginPath(); c.arc(wx, 0, 62, 0, 7); c.fill(); c.stroke(); }
    c.restore();
    c.fillStyle = 'rgba(20,15,45,0.28)'; c.fillRect(0, 0, W, H);
  } else if (t < 1147.57) {
    c.fillStyle = '#241e2c'; c.fillRect(0, 0, W, H);
    glow(c, 960, 480, 640, '255,215,130', 0.35);
    c.save(); c.translate(960, 460); Q.clock(c, 220, 8 + 10 / 60, 10, { rim: '#d93848', sec: (t * 6) % 60 }); c.restore();
    text(c, '8:10 PM — 5 MINUTES LEFT', 960, 820, 64, '#ffe57f', { st: 10 });
  } else if (t < 1189.74) {
    const bolt = ramp(t, 1162.5, 1167.5, 'out');
    garageBg(c, t, { min: 10 + ramp(t, 1147.5, 1189.7) * 2, door: lerp(0.7, 0.0, bolt) });
    const hx = lerp(680, 420, ramp(t, 1158.0, 1165.0));
    Q.fig(c, 'hero', hx, 1020, 0.80, {
      exp: talkExp('angry', t, t >= 1176.0), yaw: 0.55, bodyYaw: 0.45,
      armL: { hand: [-150, -460], pose: 'flat' }, armR: { hand: [150, -460], pose: 'flat' },
    });
    Q.fig(c, 'kabirDark', lerp(1280, 960, ramp(t, 1147.5, 1172.0)), 1015, 0.78, {
      exp: talkExp('shock', t, t >= 1169.0 && t < 1176.0), yaw: -0.65, bodyYaw: -0.5,
    });
    floatNum(c, lerp(1280, 960, ramp(t, 1147.5, 1172.0)), 125, '484', t, { scale: 1.35, size: 98, col: '#ff3b4e', glow: '255,40,65', seed: 484 });
  } else if (t < 1276.85) {
    const sitFloor = ramp(t, 1200.0, 1205.0);
    const mins = t < 1212 ? 11 : (t < 1216.9 ? 12 : (t < 1221.1 ? 13 : (t < 1225.5 ? 14 : (t < 1251.7 ? 15 : 16))));
    const crashShake = (t >= 1235.5 && t < 1243.5) ? Math.sin(t * 60) * 10 : 0;
    const gold = ramp(t, 1267.0, 1276.0);
    c.save(); c.translate(crashShake, crashShake * 0.5);
    garageBg(c, t, { min: mins, door: 0.0, zoom: lerp(1.0, 1.08, ramp(t, 1189.7, 1276.8)) });
    Q.fig(c, 'hero', 520, 1020, 0.78, { exp: gold > 0.3 ? 'soft' : 'worried', yaw: 0.55, bodyYaw: 0.45 });
    Q.fig(c, 'kabirDark', 1220, lerp(1015, 1105, sitFloor), 0.78, { exp: gold > 0.3 ? 'soft' : 'sad', yaw: -0.55, bodyYaw: -0.45 });
    floatNum(c, 1220, 130, '484', t, {
      scale: 1.44, size: 104,
      col: Q.mix('#ff3b4e', '#ffd966', gold),
      glow: gold > 0.5 ? '255,215,90' : '255,40,65', ga: 0.98, seed: 484,
    });
    if (t >= 1211.0 && t < 1255.0) {
      text(c, `8:${String(mins).padStart(2, '0')} PM`, 960, 165, 92, mins === 15 ? '#ff5263' : '#fff6d6', { st: 12 });
    }
    if (t >= 1246.0 && t < 1252.0) {
      c.fillStyle = Math.sin(t * 14) > 0 ? 'rgba(255,50,70,0.14)' : 'rgba(60,140,255,0.14)';
      c.fillRect(0, 0, W, H);
    }
    c.restore();
  } else {
    garageBg(c, t, { min: 16, door: 0.0, zoom: lerp(1.0, 1.08, (t - 1276.85) / 46.15) });
    const point = t >= 1291.0;
    const cross = ramp(t, 1313.0, 1318.5);
    Q.fig(c, 'kabirDark', 1260, 1015, 0.78, {
      exp: talkExp('shock', t, t >= 1295.0 && t < 1303.3), tear: t >= 1288.0 ? 1 : 0, yaw: -0.65, bodyYaw: -0.5,
      armL: point ? { hand: [-220, -650], bend: 1, pose: 'point' } : undefined,
    });
    floatNum(c, 1260, 130, '484', t, { scale: 1.38, size: 100, col: '#ffd966', glow: '255,215,90', ga: 0.98, seed: 484 });
    Q.fig(c, 'hero', 620, 1020, 0.80, { exp: 'smile', blush: 0.65, yaw: 0.55, bodyYaw: 0.45 });
    if (t >= 1296.5) {
      floatNum(c, 620, 270, '1', t, { pop: ramp(t, 1296.5, 1299.2), scale: 1.58, size: 116, col: '#ffe57f', glow: '255,220,100', ga: 1.0, seed: 1 });
    }
    if (t >= 1309.0) {
      c.save(); c.translate(960, 490);
      c.fillStyle = '#ffe066'; c.strokeStyle = INK; c.lineWidth = 10;
      c.fillRect(-170, -145, 340, 290); c.strokeRect(-170, -145, 340, 290);
      text(c, '#485', 0, -20, 92, '#241838');
      if (cross > 0.02) {
        c.strokeStyle = '#d92438'; c.lineWidth = 18; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-130, 55); c.lineTo(lerp(-130, 130, cross), lerp(55, -85, cross)); c.stroke();
      }
      c.restore();
    }
    F.motes(c, t, 34, '255,232,145', 0.85);
  }
}

const SHOTS = [
  [0.00, act1_opening],
  [216.13, act2_van],
  [424.48, act3_surveillance_bridge],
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

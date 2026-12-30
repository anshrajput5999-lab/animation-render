// Floating Number 482 — TOI-HISTOIRE NEXT-LEVEL CINEMA EDITION (100% Sub-Second Voice-to-Action Sync & Physical Logic)
// Multi-angle 2-4s cuts, shallow-DOF bokeh, ECU inserts (hands/watch/eyes), OTS reveals, ground shadows & physical logic!
const Q = require('../../library/world5.js');
const { W, H, INK, Camera, clamp, lerp, ease, ramp, kf, kick, noise, hash, layer, poly, seg, vgrad, rgba, glow, text } = Q;
const { C, S, F, CAST } = Q;
const { place, xform, toScreen, figure, blend, blink, walkFront, walkSide } = C;

const DUR = 1323.00;
const hand = (t, k = 1) => ({ sx: noise(t * 1.0, 1) * 4.5 * k, sy: noise(t * 0.85, 2) * 3.5 * k, roll: noise(t * 0.55, 3) * 0.0035 * k });
const cam = o => new Camera(o);
const shotCycle = (t, p = 3.2) => ({ idx: Math.floor(t / p) % 3, u: (t % p) / p });

// Realistic speaking + head-nod expression helper
const talkExp = (base, t, active = 1) => {
  const e = typeof base === 'string' ? { ...C.EXP[base] } : { ...base };
  if (active) e.mo = Math.max(e.mo, 0.14 + 0.25 * Math.abs(Math.sin(t * 11.8)) * (0.5 + 0.5 * Math.sin(t * 3.9)));
  return e;
};
const talkNod = (t, active = 1) => (active ? Math.sin(t * 5.2) * 0.06 : 0);

// Grounded 2D figure with soft contact shadow so nobody ever looks like they're floating!
function gfig(c, who, x, y, s, P = {}) {
  c.save();
  c.fillStyle = 'rgba(20,14,42,0.34)';
  c.beginPath(); c.ellipse(x, y + 4 * s, 96 * s, 22 * s, 0, 0, 7); c.fill();
  c.restore();
  Q.fig(c, who, x, y, s, P);
}

CAST.kabirDark = {
  ...CAST.kabir,
  top: 'hoodie',
  col: '#1e1f30', dk: '#10111d', lt: '#3c3f5c',
  trim: '#4e5274', pants: '#171725', pantsD: '#0e0e19',
  shoe: '#2a2a38', stripe: '#5e6280',
  hair: 'short', hairC: '#151320', hairL: '#3d3852', lids: 'flat',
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
  glow(c, 0, 0, 145, glowCol, (o.ga ?? 0.88) * (0.85 + 0.15 * Math.sin(t * 5 + (o.seed || 0))));
  if (pop > 0.05 && pop < 0.95) {
    Q.ring(c, 0, 0, lerp(30, 175, pop), 8 * (1 - pop), col, (1 - pop) * 0.85);
  }
  c.globalAlpha = clamp(pop * 1.4) * (o.alpha ?? 1);
  text(c, String(num), 0, 0, o.size || 88, col, { st: 15, sc: o.stroke || INK });
  if (o.sparks) {
    for (let i = 0; i < 4; i++) {
      const a = t * 1.6 + i * 1.57;
      Q.spark(c, Math.cos(a) * 85, Math.sin(a) * 48, 12 + 5 * Math.sin(t * 6 + i), t + i, col);
    }
  }
  c.restore();
}

function impactBurst(c, x, y, v, col = '#fff6dc') {
  if (v <= 0 || v >= 1) return;
  c.save(); c.translate(x, y); c.lineCap = 'round';
  for (let i = 0; i < 11; i++) {
    const an = (i / 11) * 6.283 + 0.25;
    const r0 = lerp(55, 145, ease.out(v)), r1 = lerp(80, 225, ease.out(Math.min(1, v * 1.35)));
    c.globalAlpha = 1 - v;
    for (const [w, cl] of [[16, INK], [7, col]]) {
      c.strokeStyle = cl; c.lineWidth = w * (1 - v * 0.5);
      c.beginPath(); c.moveTo(Math.cos(an) * r0, Math.sin(an) * r0); c.lineTo(Math.cos(an) * r1, Math.sin(an) * r1); c.stroke();
    }
  }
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
    for (let i = 0; i < 7; i++) {
      c.fillStyle = i % 2 ? '#2ec4b6' : '#a8f0e8'; c.strokeStyle = INK; c.lineWidth = 3;
      const a = i * 0.95; c.beginPath(); c.moveTo(Math.cos(a) * 18, Math.sin(a) * 18);
      c.lineTo(Math.cos(a + 0.35) * 48, Math.sin(a + 0.35) * 48);
      c.lineTo(Math.cos(a + 0.75) * 20, Math.sin(a + 0.75) * 20); c.closePath(); c.fill(); c.stroke();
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
  c.beginPath(); c.roundRect(-26, -15, 52, 30, 6); c.fill(); c.stroke();
  if (bloody) { c.fillStyle = 'rgba(205,28,44,0.85)'; c.beginPath(); c.arc(4, 2, 11, 0, 7); c.fill(); }
  c.restore();
}

function drawWatch(c, x, y, sc = 1) {
  c.save(); c.translate(x, y); c.scale(sc, sc);
  c.fillStyle = '#241e2c'; c.strokeStyle = INK; c.lineWidth = 4;
  c.fillRect(-16, -8, 32, 16);
  c.fillStyle = '#f6f2e8'; c.beginPath(); c.arc(0, 0, 12, 0, 7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -7); c.moveTo(0, 0); c.lineTo(6, 2); c.stroke();
  c.restore();
}

function streetBg(c, t, panX = 0, evening = 0, blurAmt = 0) {
  const drawLayer = (cc) => {
    const g = cc.createLinearGradient(0, 0, 0, 640);
    g.addColorStop(0, evening ? '#1d194a' : '#6cb6e8');
    g.addColorStop(0.52, evening ? '#7e4274' : '#bfe2f2');
    g.addColorStop(1, evening ? '#f29056' : '#ffe6bc');
    cc.fillStyle = g; cc.fillRect(-300, -100, W + 600, 760);
    const sx = 1580 - (panX * 0.06) % 500, sy = evening ? 380 : 165;
    glow(cc, sx, sy, 480, evening ? '255,165,95' : '255,235,170', 0.78);
    cc.fillStyle = evening ? '#ffd494' : '#fff8d4';
    cc.beginPath(); cc.arc(sx, sy, 68, 0, 7); cc.fill();
    for (let i = 0; i < 6; i++) {
      const cx = ((i * 420 + t * 14 - panX * 0.1) % (W + 500) + (W + 500)) % (W + 500) - 220;
      const cy = 110 + (i % 3) * 58;
      cc.fillStyle = evening ? 'rgba(255,205,180,0.42)' : 'rgba(255,255,255,0.88)';
      for (let k = -2; k <= 2; k++) { cc.beginPath(); cc.arc(cx + k * 34, cy + Math.abs(k) * 8, 42 - Math.abs(k) * 8, 0, 7); cc.fill(); }
    }
    cc.fillStyle = evening ? 'rgba(42,32,82,0.55)' : 'rgba(130,165,200,0.38)';
    for (let i = 0; i < 14; i++) {
      const fx = i * 190 - ((panX * 0.15) % 2600);
      const fh = 140 + (i * 53) % 160;
      cc.fillRect(fx, 610 - fh, 150, fh);
    }
    const houses = [
      [-200, 310, 360, '#f3d1a8', '#c66a54'], [140, 350, 420, '#e8c4c0', '#8f525c'],
      [520, 320, 340, '#f5e1b6', '#c87846'], [870, 360, 440, '#cfe0e6', '#567890'],
      [1260, 330, 380, '#f0cda2', '#b8624a'], [1620, 360, 410, '#e6d6c8', '#7e6258'],
      [2000, 330, 370, '#f3d5ad', '#c46c52'],
    ];
    for (let i = 0; i < houses.length; i++) {
      const [bx, bw, bh, col, roof] = houses[i];
      const x = bx - ((panX * 0.35) % 2200), y = 635 - bh;
      cc.fillStyle = col; cc.strokeStyle = INK; cc.lineWidth = 6;
      cc.fillRect(x, y, bw, bh); cc.strokeRect(x, y, bw, bh);
      cc.fillStyle = roof; cc.fillRect(x - 14, y - 24, bw + 28, 30); cc.strokeRect(x - 14, y - 24, bw + 28, 30);
      for (let r = 0; r < 2; r++) for (let k = 0; k < 2; k++) {
        cc.fillStyle = evening ? '#ffd88a' : '#a9d2e6';
        cc.fillRect(x + 48 + k * (bw * 0.44), y + 48 + r * 115, 76, 82);
        cc.strokeRect(x + 48 + k * (bw * 0.44), y + 48 + r * 115, 76, 82);
      }
    }
    for (let i = 0; i < 6; i++) {
      const tx = 80 + i * 410 - ((panX * 0.55) % 2400);
      cc.fillStyle = '#7a4d34'; cc.strokeStyle = INK; cc.lineWidth = 6;
      cc.fillRect(tx - 18, 490, 36, 155); cc.strokeRect(tx - 18, 490, 36, 155);
      S.foliage(cc, tx, 450, 112, i + 2);
    }
    cc.fillStyle = '#e7cfa9'; cc.strokeStyle = INK; cc.lineWidth = 6; cc.fillRect(-200, 580, W + 400, 105);
    const sw = cc.createLinearGradient(0, 680, 0, 825);
    sw.addColorStop(0, '#d9c5b2'); sw.addColorStop(1, '#b8a296');
    cc.fillStyle = sw; cc.fillRect(-200, 680, W + 400, 150);
    cc.strokeStyle = INK; cc.lineWidth = 7;
    cc.beginPath(); cc.moveTo(-200, 682); cc.lineTo(W + 200, 682); cc.moveTo(-200, 825); cc.lineTo(W + 200, 825); cc.stroke();
    const rd = cc.createLinearGradient(0, 825, 0, H + 60);
    rd.addColorStop(0, '#625d76'); rd.addColorStop(1, '#443f58');
    cc.fillStyle = rd; cc.fillRect(-200, 825, W + 400, 340);
    cc.fillStyle = '#f7e6b6';
    for (let i = -2; i < 12; i++) cc.fillRect(i * 220 - (((panX % 220) + 220) % 220), 955, 110, 16);
    if (evening) { cc.fillStyle = 'rgba(26,12,62,0.24)'; cc.fillRect(0, 0, W, H); }
  };
  if (blurAmt > 0) {
    const l = layer('stblur'); drawLayer(l.c);
    c.save(); c.filter = `blur(${blurAmt}px)`; c.drawImage(l.cv, 0, 0); c.restore();
  } else drawLayer(c);
}

function bridgeBg(c, t, dark = 0.45, sparkOn = 0, zoom = 1, blurAmt = 0) {
  const drawLayer = (cc) => {
    cc.save();
    cc.translate(W / 2, H / 2); cc.scale(zoom, zoom); cc.translate(-W / 2, -H / 2);
    const g = cc.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, Q.mix('#2a3168', '#0a0b24', dark));
    g.addColorStop(0.5, Q.mix('#8f4c6a', '#1b1a44', dark));
    g.addColorStop(1, Q.mix('#e68e58', '#261e44', dark));
    cc.fillStyle = g; cc.fillRect(-100, -100, W + 200, H + 200);
    if (dark > 0.4) Q.moon(cc, 260, 180, 0.72, 1);
    cc.fillStyle = '#25213a'; cc.fillRect(-100, 760, W + 200, 400);
    cc.strokeStyle = '#5a5574'; cc.lineWidth = 6;
    for (let i = 0; i < 4; i++) { cc.beginPath(); cc.moveTo(-100, 840 + i * 55); cc.lineTo(W + 100, 840 + i * 55); cc.stroke(); }
    cc.fillStyle = '#6c687e'; cc.strokeStyle = INK; cc.lineWidth = 8;
    cc.fillRect(-100, 760, W + 200, 400); cc.strokeRect(-100, 760, W + 200, 400);
    cc.strokeStyle = '#4a3538'; cc.lineWidth = 18;
    cc.beginPath(); cc.moveTo(-100, 560); cc.lineTo(W + 100, 560); cc.moveTo(-100, 758); cc.lineTo(W + 100, 758); cc.stroke();
    for (let x = -40; x < W + 100; x += 140) {
      cc.lineWidth = 12; cc.beginPath(); cc.moveTo(x, 560); cc.lineTo(x, 760); cc.stroke();
      cc.lineWidth = 6; cc.beginPath(); cc.moveTo(x, 560); cc.lineTo(x + 140, 760); cc.stroke();
    }
    cc.strokeStyle = '#332d44'; cc.lineWidth = 16;
    cc.beginPath(); cc.moveTo(1680, 760); cc.lineTo(1680, 140); cc.lineTo(1540, 140); cc.stroke();
    glow(cc, 1540, 165, 420, '255,220,120', 0.5 + 0.25 * dark);
    cc.fillStyle = '#ffe99a'; cc.beginPath(); cc.arc(1540, 155, 22, 0, 7); cc.fill();
    if (sparkOn > 0) {
      const sw = Math.sin(t * 16) * 38;
      cc.strokeStyle = '#181826'; cc.lineWidth = 12;
      cc.beginPath(); cc.moveTo(1180, -40); cc.quadraticCurveTo(1140 + sw, 280, 1080 + sw * 1.4, lerp(160, 565, clamp(sparkOn))); cc.stroke();
      const sx = 1080 + sw * 1.4, sy = lerp(160, 565, clamp(sparkOn));
      glow(cc, sx, sy, 320, '110,220,255', 0.98);
      Q.spark(cc, sx, sy, 68, t * 8, '#ffffff');
      Q.ring(cc, sx, sy, 45 + (t * 220) % 140, 8, '#7be6ff', 0.7);
      for (let i = 0; i < 12; i++) {
        const a = t * 22 + i * 0.55, l = 45 + 90 * hash(i + Math.floor(t * 30));
        cc.strokeStyle = i % 2 ? '#ffffff' : '#66e0ff'; cc.lineWidth = 6;
        cc.beginPath(); cc.moveTo(sx, sy); cc.lineTo(sx + Math.cos(a) * l, sy + Math.sin(a) * l); cc.stroke();
      }
    }
    cc.restore();
  };
  if (blurAmt > 0) {
    const l = layer('brblur'); drawLayer(l.c);
    c.save(); c.filter = `blur(${blurAmt}px)`; c.drawImage(l.cv, 0, 0); c.restore();
  } else drawLayer(c);
}

function garageBg(c, t, o = {}) {
  const z = o.zoom || 1, px = o.px || 0, py = o.py || 0;
  const drawLayer = (cc) => {
    cc.save();
    cc.translate(W / 2 + px, H / 2 + py); cc.scale(z, z); cc.translate(-W / 2, -H / 2);
    const g = cc.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#3a3242'); g.addColorStop(1, '#241e2c');
    cc.fillStyle = g; cc.fillRect(-200, -200, W + 400, H + 400);
    cc.strokeStyle = INK; cc.lineWidth = 6; cc.beginPath(); cc.moveTo(960, -100); cc.lineTo(960, 95); cc.stroke();
    Q.bulb(cc, 960, 120, 0.74, 1);
    glow(cc, 960, 210, 980, '255,215,130', 0.36);
    cc.fillStyle = '#4c4252'; cc.fillRect(80, 120, 1760, 700);
    cc.strokeStyle = INK; cc.lineWidth = 8; cc.strokeRect(80, 120, 1760, 700);
    for (let r = 0; r < 10; r++) for (let k = 0; k < 22; k++) {
      if (k >= 9 && k <= 12 && r >= 1 && r <= 4) continue;
      const x = 110 + k * 78 + (hash(r * 31 + k) - 0.5) * 6;
      const y = 148 + r * 64 + (hash(k * 17 + r) - 0.5) * 5;
      cc.save(); cc.translate(x, y); cc.rotate((hash(r * 13 + k) - 0.5) * 0.14);
      cc.fillStyle = (r + k) % 3 === 0 ? '#ffe57f' : '#ffd54f';
      cc.fillRect(-28, -24, 56, 48);
      cc.strokeStyle = 'rgba(40,20,50,0.55)'; cc.lineWidth = 2; cc.strokeRect(-28, -24, 56, 48);
      cc.strokeStyle = '#d9283a'; cc.lineWidth = 3.5;
      cc.beginPath(); cc.moveTo(-20, 8); cc.lineTo(20, -8); cc.stroke();
      cc.restore();
    }
    cc.save(); cc.translate(960, 320);
    cc.fillStyle = '#ece0c0'; cc.strokeStyle = INK; cc.lineWidth = 6;
    cc.fillRect(-155, -130, 310, 260); cc.strokeRect(-155, -130, 310, 260);
    cc.fillStyle = '#332838'; cc.fillRect(-130, -108, 260, 26);
    cc.fillStyle = '#b84038'; cc.fillRect(-130, -70, 260, 115);
    Q.flame(cc, 0, 22, 0.42, t, 1);
    cc.fillStyle = '#5a5060'; for (let i = 0; i < 4; i++) cc.fillRect(-130, 58 + i * 16, 240, 8);
    cc.fillStyle = '#d9283a'; cc.beginPath(); cc.arc(0, -122, 10, 0, 7); cc.fill();
    cc.restore();
    if (o.door !== undefined) {
      const open = o.door;
      cc.fillStyle = '#2d303d'; cc.strokeStyle = INK; cc.lineWidth = 8;
      cc.fillRect(90, 210, lerp(310, 140, open), 610); cc.strokeRect(90, 210, lerp(310, 140, open), 610);
      if (open < 0.2) {
        cc.fillStyle = '#d93848'; cc.fillRect(lerp(295, 340, 1 - open * 5), 505, 85, 24); cc.strokeRect(lerp(295, 340, 1 - open * 5), 505, 85, 24);
      }
    }
    cc.save(); cc.translate(1740, 240);
    Q.clock(cc, 74, 8 + (o.min ?? 10) / 60, o.min ?? 10, { rim: '#5a4e68', sec: (t * 6) % 60 });
    cc.restore();
    cc.fillStyle = '#4e4858'; cc.fillRect(-200, 820, W + 400, 400);
    cc.strokeStyle = INK; cc.lineWidth = 8; cc.beginPath(); cc.moveTo(-200, 820); cc.lineTo(W + 200, 820); cc.stroke();
    cc.restore();
  };
  if (o.blur > 0) {
    const l = layer('grblur'); drawLayer(l.c);
    c.save(); c.filter = `blur(${o.blur}px)`; c.drawImage(l.cv, 0, 0); c.restore();
  } else drawLayer(c);
}

function diaryPage(c, t, dateStr, line1, line2, resultStr, u = 0.5, tears = 0) {
  c.fillStyle = '#19152b'; c.fillRect(0, 0, W, H);
  glow(c, 960, 520, 860, '255,215,140', 0.34);
  const sc = lerp(0.95, 1.09, u);
  c.save(); c.translate(960, 540); c.scale(sc, sc); c.rotate(-0.02 + Math.sin(t * 1.4) * 0.008);
  c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 32; c.shadowOffsetY = 18;
  c.fillStyle = '#2d2228'; c.strokeStyle = INK; c.lineWidth = 10;
  c.beginPath(); c.roundRect(-520, -390, 1040, 780, 22); c.fill(); c.stroke();
  c.shadowColor = 'transparent';
  c.fillStyle = '#fbf2da';
  c.beginPath(); c.roundRect(-485, -360, 970, 720, 12); c.fill(); c.stroke();
  c.strokeStyle = 'rgba(120,145,195,0.45)'; c.lineWidth = 3;
  for (let y = -260; y <= 310; y += 56) { c.beginPath(); c.moveTo(-455, y); c.lineTo(455, y); c.stroke(); }
  c.strokeStyle = 'rgba(215,75,85,0.5)'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, -360); c.lineTo(0, 360); c.stroke();
  text(c, dateStr, 0, -280, 54, '#241840');
  text(c, line1, 0, -145, 42, '#2c2238');
  text(c, line2, 0, -35, 42, '#2c2238');
  const slash = ramp(u, 0.22, 0.62);
  const sx = lerp(-390, 390, slash), sy = lerp(-135, -155, slash);
  c.strokeStyle = '#d92438'; c.lineWidth = 12; c.lineCap = 'round';
  c.beginPath(); c.moveTo(-390, -135); c.lineTo(sx, sy); c.stroke();
  if (slash > 0.02 && slash < 0.98) Q.pen(c, sx + 12, sy - 10, 0.85, -0.5);
  text(c, resultStr, 0, 155, 44, '#c61f34');
  if (tears) {
    for (let i = 0; i < 4; i++) {
      const ty = ((t * 170 + i * 210) % 540) - 240;
      c.fillStyle = 'rgba(120,195,255,0.6)';
      c.beginPath(); c.arc(-250 + i * 165, ty, 12, 0, 7); c.fill();
    }
  }
  c.restore();
}

function drawCanteenTable(c, yTop = 790) {
  c.save();
  c.fillStyle = '#5a3a22'; c.strokeStyle = INK; c.lineWidth = 7;
  c.fillRect(260, yTop + 45, 36, 260); c.strokeRect(260, yTop + 45, 36, 260);
  c.fillRect(1624, yTop + 45, 36, 260); c.strokeRect(1624, yTop + 45, 36, 260);
  c.fillStyle = '#b87642';
  c.beginPath(); c.moveTo(190, yTop); c.lineTo(1730, yTop); c.lineTo(1810, yTop + 58); c.lineTo(110, yTop + 58); c.closePath();
  c.fill(); c.stroke();
  c.fillStyle = '#8d562c';
  c.fillRect(110, yTop + 58, 1700, 32); c.strokeRect(110, yTop + 58, 1700, 32);
  c.restore();
}

function drawLibraryBg(c, t) {
  const lg = c.createLinearGradient(0, 0, 0, H); lg.addColorStop(0, '#3a2b22'); lg.addColorStop(0.65, '#523b2c'); lg.addColorStop(1, '#2a1e18'); c.fillStyle = lg; c.fillRect(0, 0, W, H);
  const colors = ['#b83b3b', '#3a6ea5', '#4b8b5c', '#c89b3c', '#7a4e8c', '#d06a38', '#447a7a'];
  for (let bx = 80; bx < 1800; bx += 440) {
    c.fillStyle = '#472f20'; c.strokeStyle = INK; c.lineWidth = 7;
    c.fillRect(bx, 110, 380, 620); c.strokeRect(bx, 110, 380, 620);
    for (let row = 0; row < 4; row++) {
      const sy = 140 + row * 145;
      c.fillStyle = '#332015'; c.fillRect(bx + 12, sy + 95, 356, 18);
      let x = bx + 18;
      for (let k = 0; k < 10 && x < bx + 350; k++) {
        const bw = 24 + ((k * 13 + row * 7) % 14);
        const bh = 72 + ((k * 17 + row * 11) % 22);
        c.fillStyle = colors[(k + row * 3 + Math.floor(bx / 440)) % colors.length];
        c.fillRect(x, sy + 95 - bh, bw, bh);
        c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x, sy + 95 - bh, bw, bh);
        x += bw + 4;
      }
    }
  }
  glow(c, 960, 120, 720, '255,220,150', 0.25);
  c.fillStyle = '#3f2c20'; c.fillRect(0, 730, W, 350);
  c.strokeStyle = INK; c.lineWidth = 7; c.beginPath(); c.moveTo(0, 730); c.lineTo(W, 730); c.stroke();
}

const _dofCache = {};
function withBlurBg(c, px, drawFn) {
  if (px <= 0) { drawFn(); return; }
  const div = px >= 8 ? 6 : 4;
  const key = String(div);
  if (!_dofCache[key]) {
    const { createCanvas } = require('@napi-rs/canvas');
    const cv = createCanvas(Math.round(W / div), Math.round(H / div));
    _dofCache[key] = { cv, c: cv.getContext('2d') };
  }
  const off = _dofCache[key];
  off.c.setTransform(1 / div, 0, 0, 1 / div, 0, 0);
  off.c.clearRect(0, 0, W, H);
  drawFn();
  off.c.setTransform(1, 0, 0, 1, 0, 0);
  off.c.drawImage(c.canvas, 0, 0, off.cv.width, off.cv.height);
  c.save();
  c.imageSmoothingEnabled = true;
  c.imageSmoothingQuality = 'high';
  c.drawImage(off.cv, 0, 0, W, H);
  c.restore();
}

function drawTableGripInsert(c, t, shake = 0) {
  withBlurBg(c, 10, () => {
    const bg = c.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#2a8f88'); bg.addColorStop(0.6, '#1f6f6a'); bg.addColorStop(1, '#b85c34'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
  });
  c.save();
  c.translate(Math.sin(t * 32) * shake * 12, Math.cos(t * 28) * shake * 9);
  c.fillStyle = '#bd7b45'; c.strokeStyle = INK; c.lineWidth = 10;
  c.beginPath(); c.moveTo(-40, 520); c.lineTo(W + 40, 520); c.lineTo(W + 40, H + 40); c.lineTo(-40, H + 40); c.closePath();
  c.fill(); c.stroke();
  c.strokeStyle = 'rgba(90,50,20,0.35)'; c.lineWidth = 5;
  for (let y = 590; y < 1040; y += 85) {
    c.beginPath(); c.moveTo(0, y); c.quadraticCurveTo(960, y + 18, W, y - 10); c.stroke();
  }
  c.fillStyle = 'rgba(40,20,10,0.22)';
  c.beginPath(); c.ellipse(540, 740, 210, 55, 0, 0, 7); c.ellipse(1380, 740, 210, 55, 0, 0, 7); c.fill();
  for (const [cx, dir] of [[520, 1], [1400, -1]]) {
    c.save(); c.translate(cx, 690);
    c.fillStyle = '#1858d6'; c.strokeStyle = INK; c.lineWidth = 11;
    c.beginPath();
    if (dir > 0) {
      c.moveTo(-420, -760); c.lineTo(-140, -760); c.lineTo(120, -15); c.lineTo(-125, 20); c.closePath();
    } else {
      c.moveTo(140, -760); c.lineTo(420, -760); c.lineTo(125, 20); c.lineTo(-120, -15); c.closePath();
    }
    c.fill(); c.stroke();
    c.strokeStyle = '#0e3c9c'; c.lineWidth = 6;
    for (let k = 0; k < 4; k++) {
      const rx = (dir > 0 ? -150 : 120) + k * 24;
      c.beginPath(); c.moveTo(rx, -60); c.lineTo(rx, -18); c.stroke();
    }
    c.fillStyle = '#f5f4fb'; c.strokeStyle = INK; c.lineWidth = 10;
    c.beginPath(); c.ellipse(0, 10, 145, 92, dir * 0.12, 0, 7); c.fill(); c.stroke();
    for (let i = -1.5; i <= 1.5; i++) {
      c.fillStyle = '#eceaf8';
      c.beginPath(); c.roundRect(i * 58 - 26, 35, 52, 72, 24); c.fill(); c.stroke();
    }
    c.restore();
  }
  c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 6;
  for (const sx of [330, 1590]) {
    c.beginPath(); c.moveTo(sx, 560); c.lineTo(sx + (sx < 960 ? -45 : 45), 515); c.stroke();
    c.beginPath(); c.moveTo(sx, 620); c.lineTo(sx + (sx < 960 ? -55 : 55), 605); c.stroke();
  }
  c.restore();
}

function drawWatchECU(c, t, hour = 5, min = 35, dark = 0) {
  const bg = c.createLinearGradient(0, 0, 0, H);
  if (dark) { bg.addColorStop(0, '#1e2238'); bg.addColorStop(1, '#30344c'); }
  else { bg.addColorStop(0, '#4a3528'); bg.addColorStop(1, '#2b1e16'); }
  c.fillStyle = bg; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 8; i++) {
    c.fillStyle = dark ? 'rgba(255,220,140,0.12)' : 'rgba(255,215,150,0.14)';
    c.beginPath(); c.arc(180 + i * 230, 220 + ((i * 137) % 520), 65 + (i % 3) * 28, 0, 7); c.fill();
  }
  c.save();
  c.translate(0, Math.sin(t * 2.5) * 6);
  c.fillStyle = dark ? '#1858d6' : '#252634'; c.strokeStyle = INK; c.lineWidth = 11;
  c.beginPath(); c.roundRect(1040, 395, 960, 290, 48); c.fill(); c.stroke();
  c.fillStyle = '#f5f4fb';
  c.beginPath(); c.roundRect(560, 430, 520, 220, 75); c.fill(); c.stroke();
  for (let i = 0; i < 3; i++) {
    c.beginPath(); c.ellipse(545, 470 + i * 68, 68, 38, 0, 0, 7); c.fill(); c.stroke();
  }
  c.fillStyle = '#242230';
  c.fillRect(895, 405, 110, 270); c.strokeRect(895, 405, 110, 270);
  c.fillStyle = '#fffdf6';
  c.beginPath(); c.arc(950, 540, 128, 0, 7); c.fill(); c.stroke();
  c.strokeStyle = INK; c.lineWidth = 5;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    c.beginPath();
    c.moveTo(950 + Math.cos(a) * 95, 540 + Math.sin(a) * 95);
    c.lineTo(950 + Math.cos(a) * 112, 540 + Math.sin(a) * 112);
    c.stroke();
  }
  const ha = ((hour % 12) + min / 60) / 12 * Math.PI * 2 - Math.PI / 2;
  const ma = (min / 60) * Math.PI * 2 - Math.PI / 2;
  const sa = ((t * 6) % 60) / 60 * Math.PI * 2 - Math.PI / 2;
  c.lineWidth = 10; c.lineCap = 'round';
  c.beginPath(); c.moveTo(950, 540); c.lineTo(950 + Math.cos(ha) * 62, 540 + Math.sin(ha) * 62); c.stroke();
  c.lineWidth = 7;
  c.beginPath(); c.moveTo(950, 540); c.lineTo(950 + Math.cos(ma) * 88, 540 + Math.sin(ma) * 88); c.stroke();
  c.strokeStyle = '#d93848'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(950, 540); c.lineTo(950 + Math.cos(sa) * 96, 540 + Math.sin(sa) * 96); c.stroke();
  c.fillStyle = INK; c.beginPath(); c.arc(950, 540, 10, 0, 7); c.fill();
  c.restore();
}

function act1_opening(c, t) {
  const sc = shotCycle(t, 3.2);
  if (t < 3.64) {
    c.fillStyle = '#e8cfa8'; c.fillRect(0, 0, W, H);
    glow(c, 1580, 220, 680, '255,226,155', 0.48);
    const slap = ramp(t, 1.3, 1.9, 'out') * (1 - ramp(t, 2.2, 2.8));
    c.save(); c.translate(820, 420); c.scale(lerp(0.84, 0.95, t / 3.64), lerp(0.84, 0.95, t / 3.64));
    Q.bed(c, t, { exp: t > 2.1 ? 'neutral' : 'soft', blink: t < 1.2 ? 0.05 : 1, yaw: lerp(0, 0.55, ramp(t, 1.1, 2.7)), press: slap });
    c.restore();
    const ring = t < 1.75 ? Math.sin(t * 58) * 10 : 0;
    c.save(); c.translate(1450 + ring, 425); Q.clock(c, 96, 6.5, 30, { rim: '#e03e4a', sec: (t * 6) % 60 }); c.restore();
    if (t < 1.65) impactBurst(c, 1450, 425, (t * 2) % 1, '#ffd966');
  } else if (t < 33.80) {
    const rub = t < 5.70;
    const lookNum = t >= 13.00 && t < 19.12;
    const shutEyes = t >= 19.12 && t < 23.32;
    const splash = t >= 20.6 && t < 22.3;
    const teaCup = t >= 25.04 && t < 29.80;
    const leave = t >= 30.30;
    const cm = cam(lookNum
      ? { x: 0.16, y: 1.38, z: lerp(1.15, 1.72, ramp(t, 13.0, 18.8)), yaw: 0.02, pitch: 0.12, f: 1.24, ...hand(t, 0.5) }
      : shutEyes
        ? { x: -0.05, y: 1.08, z: lerp(0.82, 1.08, ramp(t, 19.1, 23.2)), yaw: 0, pitch: 0.04, f: 1.54, ...hand(t, 0.8) }
        : { x: lerp(-0.22, 0.10, ramp(t, 3.6, 33.8)), y: 1.24, z: lerp(1.05, 1.38, ramp(t, 3.6, 33.8)), yaw: 0.04, pitch: 0.07, f: 1.22, ...hand(t, 0.6) }
    );
    Q.kitchen(c, cm, t);
    if (!shutEyes) {
      const mx = teaCup ? lerp(0.18, -0.02, ramp(t, 25.0, 26.5)) : 0.18;
      const X = place(c, cm, 'maa', { x: mx, z: 3.65 }, {
        exp: teaCup ? talkExp('worried', t, 1) : 'soft',
        tilt: talkNod(t, teaCup ? 1 : 0),
        yaw: teaCup ? -0.62 : -0.22 + 0.08 * Math.sin(t), bodyYaw: teaCup ? -0.55 : -0.35,
        bob: 2.5 * Math.sin(t * 2.2), blink: blink(t % 3.1, [1.4]),
        armL: { hand: teaCup ? [-240, -450] : [-125, -470 + 14 * Math.sin(t * 4.2)], bend: 1, pose: 'grip' },
      }, { sun: 0.65, shade: 0.12 });
      if (teaCup) {
        const cp = toScreen(X, [-240, -450]);
        Q.tumbler(c, cp[0], cp[1] + 28, X.s * 0.45);
        Q.steam(c, cp[0], cp[1] - 32, 65, t, 3);
      }
      if (t >= 16.5) {
        const p = toScreen(X, [0, -1155]);
        floatNum(c, p[0], p[1], '14', t, { pop: ramp(t, 16.5, 18.2), scale: X.s * 1.65, size: 92, glow: '200,242,255', seed: 1, sparks: 1 });
      }
    }
    if (!lookNum) {
      const hx = shutEyes ? 0 : (rub ? lerp(-1.15, -0.52, ramp(t, 3.64, 5.7)) : (leave ? lerp(-0.52, 1.55, ramp(t, 31.2, 33.8)) : -0.52));
      const hw = (rub || (leave && t >= 31.2)) ? walkSide((hx + 1.15) / C.UNIT, 1, 185, C.BODY.hero) : {};
      const XH = place(c, cm, 'hero', { x: hx, z: shutEyes ? 2.0 : 2.25 }, {
        exp: shutEyes ? 'worried' : (t >= 13 ? 'shock' : 'neutral'),
        pack: t >= 30.8 ? 1 : 0, yaw: shutEyes ? Math.sin(t * 8) * 0.12 : 0.68, bodyYaw: shutEyes ? 0 : 0.55,
        lookY: t >= 12.5 && !shutEyes ? -0.65 : 0,
        blink: (shutEyes && t < 22.1) ? 0.03 : blink(t % 2.8, [1.2]),
        ...((rub || shutEyes) ? Q.headHold(Math.sin(t * 16) * 14) : {}),
        ...hw,
      }, { sun: 0.55, shade: 0.14 });
      if (splash) {
        const fp = toScreen(XH, [0, -650]);
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * 6.28 + t * 5, rr = 35 + ((t * 180 + i * 23) % 90);
          c.fillStyle = 'rgba(130,220,255,0.85)'; c.beginPath(); c.arc(fp[0] + Math.cos(a) * rr, fp[1] + Math.sin(a) * rr, 7, 0, 7); c.fill();
        }
      }
    }
  } else if (t < 53.82) {
    const u = t - 33.80;
    const isClose = sc.idx === 1 && t >= 35.5 && t < 39.0;
    const hurry = t >= 50.3;
    streetBg(c, t, u * (hurry ? 140 : 88), 0, isClose ? 5 : 0);
    const hw = walkFront(u * (hurry ? 3.8 : 2.4), hurry ? 1.0 : 0.78);
    if (!isClose) {
      gfig(c, 'hero', 380, 1020, 0.78, { exp: 'shock', pack: 1, yaw: 0.72, bodyYaw: 0.55, lean: hurry ? 0.14 : 0, string: Math.sin(t * 8) * 0.45, ...hw, blink: blink(t % 3, [1.5]) });
      if (hurry) Q.puffs(c, t, 4, 330, 1015, 70, 0.55, '#d8ccb8', 70);
    } else {
      gfig(c, 'hero', 560, 1360, 1.2, { exp: 'shock', pack: 1, yaw: 0.55, bodyYaw: 0.4, string: Math.sin(t * 9) * 0.5, bob: hw.bob, blink: blink(t % 3, [1.5]) });
      Q.ring(c, 560, 820, 40 + ((t * 190) % 140), 7, '#ff5a6e', 0.65);
    }
    if (t >= 39.0 && t < 45.10) {
      const ux = lerp(1460, 960, ramp(t, 39.0, 45.1));
      const uw = walkSide((1460 - ux) * 1.4, -1, 210);
      gfig(c, 'uncle', ux, 915, 0.64, { exp: 'neutral', yaw: -0.6, bodyYaw: -0.7, ...uw, prop: (cc, ink, w) => { if (w === 'mid') Q.paper(cc, -90, -510, 250, 210, ink, t); } });
      floatNum(c, ux, 200, '0', t, { pop: ramp(t, 42.4, 43.2), scale: 1.42, size: 102, col: '#f2f4ff', glow: '200,220,255', seed: 10 });
    } else if (t >= 45.10 && t < 47.00) {
      gfig(c, 'bhaiya', 1180, 915, 0.64, { exp: 'smile', yaw: -0.5, bodyYaw: -0.6, bob: 3 * Math.sin(t * 4), armL: { hand: [-130, -490 + Math.sin(t * 8) * 35], bend: 1, pose: 'open' } });
      floatNum(c, 1180, 200, '0', t, { pop: ramp(t, 45.2, 45.8), scale: 1.42, size: 102, col: '#f2f4ff', glow: '200,220,255', seed: 11 });
    } else if (t >= 47.00 && t < 50.30) {
      gfig(c, 'guard', 1180, 920, 0.66, { exp: 'neutral', yaw: -0.35, bodyYaw: -0.25, bob: 2 * Math.sin(t * 2) });
      floatNum(c, 1180, 160, '1', t, { pop: ramp(t, 48.8, 49.5), scale: 1.46, size: 104, col: '#fff5b8', glow: '255,225,130', seed: 12, sparks: 1 });
    } else if (t >= 50.30) {
      Q.busSide(c, lerp(2050, 1160, ramp(t, 50.3, 53.5, 'out')), 865, 0.78, t, { 0: ['meera', 0, 'smile', 0.2], 2: ['rohan', 0, 'smile', -0.2] });
    }
  } else if (t < 65.40) {
    const cm = cam({ x: lerp(-0.18, 0.1, ramp(t, 53.8, 65.4)), y: 1.38, z: lerp(-1.1, -0.55, ramp(t, 53.8, 65.4)), yaw: 0.04, pitch: 0.04, f: 1.24, ...hand(t, 0.8) });
    Q.bus(c, cm, t);
    const X = place(c, cm, 'papa', { x: 0.42, z: 1.35 }, {
      sit: 1, exp: 'neutral', yaw: -0.25, bob: Q.SIT.tall + 3 * Math.sin(t * 7),
      armL: { hand: [-95 + Math.sin(t * 2.5) * 18, -360], pose: 'grip' }, armR: { hand: [95 + Math.sin(t * 2.5) * 18, -360], pose: 'grip' },
    }, { sun: 0.4 });
    const p = toScreen(X, [0, -1120]);
    floatNum(c, p[0], p[1], '1', t, { pop: ramp(t, 56.8, 58.0), scale: X.s * 1.55, size: 90, col: '#eef6ff', glow: '185,225,255', seed: 14, sparks: 1 });
    place(c, cm, 'hero', { x: -0.58, z: 0.42 }, { exp: 'worried', pack: 1, yaw: 0.65, bodyYaw: 0.45, lookY: -0.45, bob: 2 * Math.sin(t * 7) }, { sun: 0.35 });
  } else if (t < 103.20) {
    const ask = t >= 74.5 && t < 79.4;
    const laugh = t >= 79.4 && t < 83.5;
    const walkHall = t >= 91.9;
    const ots = ask || laugh || (sc.idx === 1 && !walkHall);
    const cm = cam(laugh
      ? { x: 0.22, y: 1.10, z: 0.65, yaw: 0.10, pitch: 0.05, f: 1.22, ...hand(t, 0.5) }
      : ask
        ? { x: -0.18, y: 1.08, z: 0.65, yaw: -0.08, pitch: 0.04, f: 1.22, ...hand(t, 0.5) }
        : { x: lerp(-0.08, 0.08, ramp(t, 65.4, 103.2)), y: 1.04, z: lerp(-0.15, 0.35, ramp(t, 65.4, 103.2)), yaw: 0.02, pitch: 0.05, f: 1.12, ...hand(t, 0.5) }
    );
    S.corridor(c, cm, { farR: 380, blur: ots ? 7 : 0 });
    if (!ots) {
      for (const [nm, xx, zz, s] of [['sana', -1.55, 5.2, 1], ['zoya', 1.65, 4.8, -1], ['dev', -1.38, 4.0, 1]]) {
        place(c, cm, nm, { x: xx, z: zz, blur: zz > 4.6 ? 1.8 : 0 }, { exp: 'neutral', yaw: s * 0.5, bodyYaw: s * 0.35, bob: 2 * Math.sin(t * 2.2 + zz), blink: blink(t % 3.2, [1.1]) }, { shade: 0.2, sun: 0.25 });
      }
    }
    if (!walkHall) {
      const XR = place(c, cm, 'rohan', { x: 0.62, z: 2.55, blur: ask ? 9 : 0 }, {
        exp: laugh ? talkExp('smile', t, 1) : 'neutral',
        tilt: laugh ? Math.sin(t * 10) * 0.12 : 0,
        yaw: -0.5, bodyYaw: -0.35, bob: laugh ? 9 * Math.abs(Math.sin(t * 10)) : 2.5 * Math.sin(t * 2.5),
        armL: laugh ? { hand: [-140, -470 + Math.sin(t * 12) * 35], bend: 1, pose: 'open' } : undefined,
        blink: blink(t % 2.8, [1.2]),
      }, { sun: 0.55 });
      const pr = toScreen(XR, [0, -1040]);
      if (!ask) floatNum(c, pr[0], pr[1], '2', t, { pop: ramp(t, 69.0, 70.2), scale: XR.s * 1.65, size: 94, col: '#7dff9e', glow: '80,255,140', seed: 20, sparks: 1 });
      place(c, cm, 'hero', { x: -0.48, z: 2.45, blur: laugh ? 10 : 0 }, {
        exp: ask ? talkExp('worried', t, 1) : 'worried', tilt: talkNod(t, ask ? 1 : 0),
        pack: 1, yaw: 0.58, bodyYaw: 0.4, lookY: t < 74.5 ? -0.6 : 0,
        armR: ask ? { hand: [90, -690], bend: 1, pose: 'point' } : undefined,
        blink: blink(t % 3.1, [1.4]),
      }, { sun: 0.6 });
    } else {
      const hw = walkFront((t - 91.9) * 2.2, 0.65);
      place(c, cm, 'hero', { x: -0.42, z: 2.25 }, { exp: 'worried', pack: 1, yaw: 0.5, bodyYaw: 0.3, lookY: -0.5, ...hw }, { sun: 0.55 });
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
        floatNum(c, pn[0], pn[1], '2', t, { scale: XN.s * 1.55, size: 90, col: '#7dff9e', glow: '80,255,140', seed: 23, sparks: 1 });
      }
    }
  } else if (t < 151.10) {
    if (t >= 135.3 && t < 137.4) {
      const eu = t - 135.3;
      F.eyeShot(c, {
        zoom: lerp(1.0, 1.42, eu / 2.1), open: 1.08, brow: 0.78, rot: lerp(0.015, -0.012, eu / 2.1),
        reflect: q => { text(q, '482', 12, 24, 96, '#ff3b4e', { st: 8 }); },
      });
      Q.ring(c, W / 2, H * 0.52, 260 + eu * 900, 14, '#ff4d63', (1 - eu / 2.1) * 0.7);
      return;
    }
    const pushKabir = t >= 110.0 && t < 135.3;
    const period1 = t >= 137.4;
    const recoil = kick(t, 135.0, 1, 9, 8);
    const cm = cam(pushKabir
      ? { x: lerp(0.45, 1.18, ramp(t, 110.0, 134.5)), y: lerp(1.2, 1.38, ramp(t, 110.0, 134.5)), z: lerp(2.0, 3.65, ramp(t, 110.0, 134.5)), yaw: 0.14, pitch: 0.10, roll: lerp(0, -0.04, ramp(t, 125.0, 135.0)), f: 1.54, ...hand(t, 0.5), sx: recoil * 18, sy: recoil * 14 }
      : { x: lerp(-0.25, 0.35, ramp(t, 137.4, 151.1)), y: 1.42, z: lerp(0.95, 1.55, ramp(t, 137.4, 151.1)), yaw: 0.06, pitch: 0.03, f: 1.18, ...hand(t, 0.6) }
    );
    Q.classroom(c, cm, t);
    Q.seats(c, cm, t, { r0: 2, r1: 4 });
    const XK = place(c, cm, 'kabirDark', { x: 1.48, z: 5.2 }, {
      sit: 1, exp: 'angry', lidTilt: 0.2, yaw: -0.35 + 0.08 * Math.sin(t * 0.9), bodyYaw: -0.25,
      lean: period1 ? 0.24 : 0, bob: Q.SIT.tall + 2 * Math.sin(t * 2),
      armR: period1 ? { hand: [90 + Math.sin(t * 10) * 18, -320], pose: 'grip' } : undefined,
      blink: blink(t % 3.8, [2.1]),
    }, { shade: 0.38 });
    const pk = toScreen(XK, [0, -1160]);
    if (t >= 132.8) {
      floatNum(c, pk[0], pk[1], '482', t, { pop: ramp(t, 132.8, 135.2), scale: XK.s * 2.2, size: 114, col: '#ff3b4e', glow: '255,40,65', ga: 0.98, seed: 482, sparks: 1 });
    }
    if (!pushKabir) {
      const lookBack = period1 ? Math.sin(t * 1.4) > -0.2 : false;
      place(c, cm, 'hero', { x: -0.38, z: 2.8 }, { sit: 1, exp: 'scared', yaw: lookBack ? 1.25 : 0.2, bodyYaw: lookBack ? 0.55 : 0, bob: Q.SIT.hero + 2 * Math.sin(t * 3) }, { sun: 0.45 });
      place(c, cm, 'rohan', { x: -1.45, z: 2.9 }, { sit: 1, exp: 'neutral', yaw: 0.25, bob: Q.SIT.kid }, { sun: 0.4 });
    }
    Q.beam(c, cm, 0.30);
  } else if (t < 181.90) {
    const cm = cam({ x: lerp(-0.15, 0.15, ramp(t, 151.1, 181.9)), y: 1.08, z: lerp(0.7, 1.15, ramp(t, 151.1, 181.9)), yaw: 0.03, pitch: 0.04, f: 1.26, ...hand(t, 0.6) });
    S.corridor(c, cm, { farR: 380, blur: sc.idx === 1 ? 6 : 0 });
    const XH = place(c, cm, 'hero', { x: -0.52, z: 2.45 }, {
      exp: talkExp('worried', t, 1), tilt: talkNod(t, 1), yaw: 0.65, bodyYaw: 0.45,
      armR: { hand: [125, -420 + Math.sin(t * 5) * 28], bend: 1, pose: 'open' },
    }, { sun: 0.55 });
    const ph = toScreen(XH, [-95, -990]);
    if (t >= 158.0 && t < 180.0) {
      F.bubble(c, ph[0], ph[1], XH.s * 1.4, 1, t < 166 ? 'zero' : (t < 173 ? 'samosa' : 'heart'), 1, t);
    }
    const XR = place(c, cm, 'rohan', { x: 0.55, z: 2.55 }, { exp: 'worried', yaw: -0.55, bodyYaw: -0.4 }, { sun: 0.5 });
    const pr = toScreen(XR, [0, -1040]);
    floatNum(c, pr[0], pr[1], '2', t, { scale: XR.s * 1.55, size: 90, col: '#7dff9e', glow: '80,255,140', seed: 24 });
    if (t >= 161.5 && t < 172.0) {
      const X3 = place(c, cm, t < 166.5 ? 'arjun' : 'dev', { x: 0.05, z: 3.9 }, { exp: 'smile', yaw: 0.1 }, { sun: 0.4 });
      const p3 = toScreen(X3, [0, -1080]);
      floatNum(c, p3[0], p3[1], '0', t, { scale: X3.s * 1.65, size: 94, col: '#eef2ff', glow: '200,220,255', seed: 29 });
    }
  } else {
    const drawCanteenBg = (cm, blurPx = 0) => {
      withBlurBg(c, blurPx, () => {
        Q.canteen(c, cm, t); Q.counter(c, cm, t); Q.displayCase(c, cm, -0.8, 0.35, { t });
        for (const [nm, xx] of [['meera', -2.0], ['sana', 1.95], ['zoya', 2.6]]) {
          place(c, cm, nm, { x: xx, z: 1.4, blur: 2.5 }, { exp: 'smile', yaw: xx < 0 ? 0.5 : -0.5, bob: 2 * Math.sin(t * 3 + xx) }, { shade: 0.2 });
        }
      });
    };

    if (t < 188.35) {
      const u = ramp(t, 181.90, 188.35);
      const cm = cam({ x: 0, y: 1.18, z: lerp(-3.70, -3.45, u), yaw: 0.01, pitch: 0.04, f: 1.15 });
      drawCanteenBg(cm, 0);
      const bite = Math.max(0, Math.sin((t - 185.0) * 1.8));
      gfig(c, 'hero', 630, 985, 0.72, {
        exp: 'worried', yaw: 0.42, bodyYaw: 0.32,
        armL: { hand: [-85, -310], bend: 1 },
        armR: { hand: [lerp(135, 38, bite), lerp(-270, -545, bite)], bend: -1, pose: 'grip' },
      });
      if (bite > 0.15) Q.samosa(c, 630 + lerp(135, 38, bite) * 0.72, 985 + lerp(-270, -545, bite) * 0.72, 0.46);
      gfig(c, 'rohan', 1290, 985, 0.72, { exp: 'smile', yaw: -0.55, bodyYaw: -0.45, bob: 2 * Math.sin(t * 2.2) });
      drawCanteenTable(c, 815);
      Q.plate(c, 960, 812, 0.78); Q.samosa(c, 935, 795, 0.58); Q.samosa(c, 985, 798, 0.56); Q.steam(c, 960, 760, 70, t, 3);
      floatNum(c, 1290, 220, '2', t, { scale: 1.24, size: 92, col: '#7dff9e', glow: '80,255,140', seed: 25 });

    } else if (t < 191.80) {
      const u = ramp(t, 188.35, 191.80);
      const cm = cam({ x: -0.25, y: 1.24, z: lerp(-3.15, -2.90, u), yaw: -0.04, pitch: 0.05, f: 1.24 });
      drawCanteenBg(cm, 8);
      const a482 = Math.sin(u * Math.PI);
      c.save(); c.globalAlpha = a482 * 0.85;
      floatNum(c, 960, 215, '482', t, { scale: lerp(1.15, 1.38, u), size: 98, col: '#ff4b5e', glow: '255,40,65', seed: 482 });
      c.restore();
      const bite = Math.max(0, Math.sin((t - 188.35) * 2.0));
      const sc = lerp(1.02, 1.08, u);
      gfig(c, 'hero', 960, 1185, sc, {
        exp: 'worried', yaw: 0.18, bodyYaw: 0.12, blink: blink(t % 3.2, [1.5]),
        armL: { hand: [-95, -330], bend: 1 },
        armR: { hand: [lerp(135, 36, bite), lerp(-300, -555, bite)], bend: -1, pose: 'grip' },
      });
      if (bite > 0.15) Q.samosa(c, 960 + lerp(135, 36, bite) * sc, 1185 + lerp(-300, -555, bite) * sc, 0.56);

    } else if (t < 195.62) {
      const u = ramp(t, 191.80, 195.62);
      const cm = cam({ x: -0.10, y: 1.20, z: lerp(-3.35, -3.15, u), yaw: 0.02, pitch: 0.04, f: 1.18 });
      drawCanteenBg(cm, 3);
      const bite = Math.max(0, Math.sin((t - 191.80) * 3.1));
      gfig(c, 'hero', 680, 995, 0.78, {
        exp: talkExp('worried', t, 1), tilt: talkNod(t, 1), yaw: 0.52, bodyYaw: 0.38,
        armL: { hand: [-70, -350 + Math.sin(t * 9) * 28], bend: 1, pose: 'open' },
        armR: { hand: [lerp(130, 32, bite), lerp(-295, -555, bite)], bend: -1, pose: 'grip' },
      });
      if (bite > 0.12) Q.samosa(c, 680 + lerp(130, 32, bite) * 0.78, 995 + lerp(-295, -555, bite) * 0.78, 0.52);
      gfig(c, 'rohan', 1310, 1005, 0.80, { exp: 'smile', yaw: -0.58, bodyYaw: -0.45, bob: 2 * Math.sin(t * 2.5) });
      drawCanteenTable(c, 835);
      Q.plate(c, 980, 832, 0.80); Q.samosa(c, 960, 814, 0.58);
      floatNum(c, 1310, 200, '2', t, { scale: 1.26, size: 92, col: '#7dff9e', glow: '80,255,140', seed: 25 });

    } else if (t < 199.06) {
      const u = ramp(t, 195.62, 199.06);
      const hit = kick(t, 195.62, 0.65, 14, 9);
      const cm = cam({ x: -0.25, y: 1.24, z: -2.85, yaw: -0.04, pitch: 0.05, f: 1.28 });
      drawCanteenBg(cm, 10);
      c.save(); c.translate(hit * 18, hit * 14);
      const sc = lerp(1.06, 1.15, u);
      gfig(c, 'hero', 960, 1210, sc, {
        exp: 'scared', yaw: Math.sin(t * 24) * 0.06, headY: Math.sin(t * 28) * 14, lean: 0.08,
        armL: { hand: [-42, -575], bend: 1, pose: 'grip' },
        armR: { hand: [42, -575], bend: -1, pose: 'grip' },
      });
      c.strokeStyle = 'rgba(255,255,255,0.7)'; c.lineWidth = 6;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.3;
        c.beginPath(); c.moveTo(960 + Math.cos(a) * 310, 440 + Math.sin(a) * 240); c.lineTo(960 + Math.cos(a) * 390, 440 + Math.sin(a) * 300); c.stroke();
      }
      c.restore();

    } else if (t < 200.64) {
      const u = ramp(t, 199.06, 200.64);
      F.eyeShot(c, { zoom: lerp(1.02, 1.18, u), open: 0.92, brow: 0.65, rot: 0.01 });
      for (const [ex, ey] of [[680, 620], [1240, 620]]) {
        c.fillStyle = 'rgba(130,210,255,0.78)';
        c.beginPath(); c.ellipse(ex, ey, 58, 22, 0, 0, 7); c.fill();
        c.beginPath(); c.arc(ex + (ex < 960 ? -25 : 25), ey + u * 160, 18, 0, 7); c.fill();
      }

    } else if (t < 202.80) {
      drawTableGripInsert(c, t, 1.0);

    } else if (t < 204.25) {
      const u = ramp(t, 202.80, 204.25, 'out');
      const cm = cam({ x: 0.25, y: 1.16, z: lerp(-3.15, -2.95, u), yaw: 0.06, pitch: 0.04, f: 1.22 });
      drawCanteenBg(cm, 6);
      const rx = lerp(1120, 780, u);
      const ry = lerp(1080, 995, u) - Math.sin(u * Math.PI) * 55;
      gfig(c, 'rohan', rx, ry, 0.92, {
        exp: 'worried', yaw: -0.68, bodyYaw: -0.58, lean: -0.18,
        armL: { hand: [-175, -520], bend: 1, pose: 'flat' },
        armR: { hand: [120, -340], bend: -1 },
      });
      floatNum(c, rx, Math.max(175, ry - 800), '2', t, { scale: 1.32, size: 96, col: '#7dff9e', glow: '80,255,140', seed: 25 });

    } else if (t < 206.86) {
      const patHit1 = kick(t, 204.60, 0.75, 12, 9);
      const patHit2 = kick(t, 205.75, 0.75, 12, 9);
      const patHit = patHit1 + patHit2;
      const swing1 = t >= 204.25 && t < 205.35 ? Math.sin(ramp(t, 204.25, 205.10) * Math.PI) : 0;
      const swing2 = t >= 205.40 && t < 206.75 ? Math.sin(ramp(t, 205.40, 206.35) * Math.PI) : 0;
      const swing = Math.max(swing1, swing2);
      const cm = cam({ x: -0.05, y: 1.20, z: -3.25, yaw: 0.02, pitch: 0.04, f: 1.20, sx: -patHit * 24, sy: patHit * 16 });
      drawCanteenBg(cm, 4);
      const hx = 775 - patHit * 38;
      gfig(c, 'hero', hx, 1020, 0.84, {
        exp: 'scared', tear: 1, yaw: -0.78, bodyYaw: -0.88, lean: -0.26 - patHit * 0.14, headY: patHit * 18,
        armL: { hand: [-135, -245], bend: -1, pose: 'grip' },
        armR: { hand: [-65, -245], bend: -1, pose: 'grip' },
      });
      gfig(c, 'rohan', 1045, 965, 0.84, {
        exp: 'worried', yaw: -0.72, bodyYaw: -0.62, lean: -0.16 - swing * 0.14,
        armL: { hand: [lerp(-125, -255, swing), lerp(-585, -455, swing)], bend: 1, pose: 'flat' },
        armR: { hand: [85, -320], bend: -1 },
      });
      if (t >= 204.55 && t < 205.25) impactBurst(c, hx + 68, 575, (t - 204.55) / 0.70, '#fff4cc');
      if (t >= 205.70 && t < 206.45) impactBurst(c, hx + 68, 575, (t - 205.70) / 0.75, '#fff4cc');
      drawCanteenTable(c, 855);
      Q.plate(c, 540, 852, 0.76); Q.samosa(c, 525, 836, 0.54);
      floatNum(c, 1045, 165, '2', t, { scale: 1.30, size: 94, col: '#7dff9e', glow: '80,255,140', seed: 25 });

    } else if (t < 210.04) {
      const spitOut = t < 208.14;
      const breath = !spitOut ? Math.sin(ramp(t, 208.14, 210.04) * Math.PI) : 0;
      const cm = cam({ x: -0.20, y: 1.22, z: lerp(-3.05, -2.90, ramp(t, 206.86, 210.04)), yaw: -0.02, pitch: 0.04, f: 1.24 });
      drawCanteenBg(cm, 8);
      gfig(c, 'hero', 920, 1170 - breath * 22, 1.02, {
        exp: spitOut ? 'shock' : 'soft', tear: spitOut ? 1 : 0, yaw: 0.35, bodyYaw: 0.25,
        blink: !spitOut ? 0.06 : 1,
        armL: { hand: [-95, -330], bend: 1 }, armR: { hand: [105, -330], bend: -1 },
      });
      if (spitOut) {
        const sp = ramp(t, 206.86, 208.05, 'out');
        c.fillStyle = '#e09a36'; c.strokeStyle = INK; c.lineWidth = 5;
        c.beginPath(); c.arc(lerp(990, 1340, sp), lerp(560, 860, sp) - Math.sin(sp * Math.PI) * 120, 18, 0, 7); c.fill(); c.stroke();
      }

    } else if (t < 214.04) {
      const fp = ramp(t, 210.04, 214.04);
      F.eyeShot(c, { zoom: lerp(1.04, 1.22, fp), open: 1.06, brow: 0.45, rot: lerp(-0.01, 0.01, fp) });
      const sx = lerp(-360, W + 360, fp);
      const g = c.createLinearGradient(sx - 260, 0, sx + 260, H);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.5, `rgba(255,255,255,${0.65 * Math.sin(fp * Math.PI)})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      c.fillStyle = g; c.fillRect(0, 0, W, H);

    } else {
      const u = ramp(t, 214.04, 216.13, 'out');
      const cm = cam({ x: -0.18, y: 1.15, z: -3.05, yaw: -0.02, pitch: lerp(0.02, 0.08, u), f: 1.22 });
      drawCanteenBg(cm, 7);
      gfig(c, 'hero', 840, 1155, 0.98, {
        exp: 'shock', yaw: lerp(0.25, 0.62, u), bodyYaw: 0.40, lookY: lerp(0, -0.72, u),
        armL: { hand: [-85, -340], bend: 1 }, armR: { hand: [95, -340], bend: -1 },
      });
    }
  }
  F.motes(c, t, 20);
}

function act2_van(c, t) {
  if (t < 221.25) {
    const morph = t >= 218.30;
    const u = ramp(t, 216.13, 221.25);
    const cm = cam({ x: 0.20, y: 1.22, z: lerp(-3.35, -2.95, u), yaw: 0.05, pitch: lerp(0.04, 0.08, u), f: 1.20 });
    withBlurBg(c, 4, () => { Q.canteen(c, cm, t); Q.counter(c, cm, t); });
    gfig(c, 'rohan', 1180, 1025, 0.82, { exp: 'soft', yaw: -0.42, bodyYaw: -0.32, bob: 2 * Math.sin(t * 2) });
    floatNum(c, 1180, 205, morph ? '3' : '2', t, {
      pop: morph ? ramp(t, 218.30, 219.25) : 1,
      scale: morph ? 1.54 : 1.32, size: 108,
      col: morph ? '#ffffff' : '#7dff9e',
      glow: morph ? '170,255,200' : '80,255,140',
      ga: 0.98, seed: 30, sparks: 1,
    });
    c.save(); c.globalAlpha = 0.94;
    gfig(c, 'hero', 340, 1280, 1.18, { exp: 'shock', yaw: 0.78, bodyYaw: 0.65, lookY: -0.55 });
    c.restore();
    if (t >= 218.20 && t < 220.40) {
      const fp = ramp(t, 218.20, 220.40);
      glow(c, 1180, 205, lerp(140, 680, fp), '255,255,255', (1 - fp) * 0.95);
      c.fillStyle = `rgba(255,255,255,${0.58 * (1 - fp)})`; c.fillRect(0, 0, W, H);
    }
  } else if (t < 236.41) {
    const u = ramp(t, 221.25, 236.41);
    const cm = cam({ x: -0.15, y: 1.22, z: lerp(-3.20, -2.75, u), yaw: -0.02, pitch: 0.04, f: 1.24 });
    withBlurBg(c, 9, () => { Q.canteen(c, cm, t); Q.counter(c, cm, t); });
    const sc = lerp(0.96, 1.14, u);
    gfig(c, 'hero', 960, 1190, sc, {
      exp: 'shock', yaw: 0.15, bodyYaw: 0.10, lookY: lerp(-0.35, 0, u),
      armL: { hand: [-70, -400], bend: 1 }, armR: { hand: [70, -400], bend: -1 },
    });
  } else if (t < 270.13) {
    Q.voidBg(c, t);
    const who = t < 253.8 ? 'maa' : (t < 260.7 ? 'papa' : (t < 266.3 ? 'meera' : 'rohan'));
    const num = t < 253.8 ? '14' : (t < 260.7 ? '1' : (t < 266.3 ? '2' : '3'));
    F.hearing(c, 960, 520, 210, t, 0.75);
    gfig(c, who, 960, 980, 0.82, { exp: 'soft', yaw: Math.sin(t) * 0.25, bob: 3 * Math.sin(t * 2.5) });
    floatNum(c, 960, 125, num, t, { scale: 1.58, size: 114, col: '#ffffff', glow: '185,235,255', seed: 40, sparks: 1 });
    F.motes(c, t, 30, '200,235,255', 0.75);
  } else if (t < 296.77) {
    if (t < 279.0) {
      const cm = cam({ x: 0.12, y: 1.22, z: lerp(-3.55, -3.25, ramp(t, 270.1, 279.0)), yaw: 0.04, pitch: 0.04, f: 1.16 });
      Q.canteen(c, cm, t); Q.counter(c, cm, t);
      gfig(c, 'kabirDark', 1280, 960, 0.74, { exp: 'angry', lidTilt: 0.2, yaw: -0.35, bodyYaw: -0.2, bob: 2 * Math.sin(t * 2) });
      floatNum(c, 1280, 180, '482', t, { scale: 1.44, size: 104, col: '#ff3b4e', glow: '255,40,65', ga: 0.98, seed: 482, sparks: 1 });
      gfig(c, 'hero', 490, 995, 0.76, { exp: 'shock', yaw: 0.72, bodyYaw: 0.55 });
    } else if (t < 288.0) {
      const cm = cam({ x: 0.24, y: 1.24, z: lerp(-3.20, -2.90, ramp(t, 279.0, 288.0)), yaw: 0.06, pitch: 0.05, f: 1.20 });
      withBlurBg(c, 4, () => { Q.canteen(c, cm, t); Q.counter(c, cm, t); });
      gfig(c, 'kabirDark', 1190, 1005, 0.84, { exp: 'angry', lidTilt: 0.22, yaw: -0.40, bodyYaw: -0.25, bob: 2 * Math.sin(t * 2) });
      floatNum(c, 1190, 175, '482', t, { scale: 1.52, size: 108, col: '#ff3b4e', glow: '255,40,65', ga: 0.98, seed: 482, sparks: 1 });
      c.save(); c.globalAlpha = 0.94;
      gfig(c, 'hero', 340, 1270, 1.16, { exp: 'shock', yaw: 0.78, bodyYaw: 0.65 });
      c.restore();
    } else {
      const u = ramp(t, 288.0, 296.77);
      const cm = cam({ x: 0.30, y: 1.26, z: lerp(-3.0, -2.7, u), yaw: 0.06, pitch: 0.05, f: 1.26 });
      withBlurBg(c, 9, () => { Q.canteen(c, cm, t); Q.counter(c, cm, t); });
      gfig(c, 'kabirDark', 960, 1185, lerp(1.02, 1.12, u), { exp: 'angry', lidTilt: 0.24, yaw: -0.18, bodyYaw: -0.10 });
      floatNum(c, 960, 185, '482', t, { scale: lerp(1.48, 1.64, u), size: 112, col: '#ff3b4e', glow: '255,40,65', ga: 1.0, seed: 482, sparks: 1 });
    }
  } else if (t < 309.21) {
    const hit = ramp(t, 300.5, 303.0, 'out');
    const rk = kick(t, 302.5, 1, 11, 8);
    const cm = cam({ x: 0, y: 1.20, z: -3.45, yaw: 0.02, pitch: 0.04, f: 1.16, ...hand(t, 0.8), sx: rk * 20, sy: rk * 16 });
    Q.canteen(c, cm, t); Q.counter(c, cm, t);
    gfig(c, 'hero', 680 - hit * 90, 955, 0.72, { exp: hit > 0.25 ? 'shock' : 'smile', yaw: 0.5, lean: hit > 0.2 ? -0.26 : 0 });
    gfig(c, 'kabirDark', lerp(1280, 860, hit), 955, 0.74, { exp: 'angry', lidTilt: 0.22, yaw: -0.7, bodyYaw: -0.6, armL: { hand: [-180, -440], pose: 'flat' } });
    const bx = 760 + hit * 220, by = 600 + hit * hit * 320;
    drawBottle(c, bx, by, hit * 3.8, hit > 0.85 ? 1 : 0);
    if (t >= 302.4 && t < 303.2) impactBurst(c, bx, by, (t - 302.4) / 0.8, '#88f0e8');
    c.fillStyle = 'rgba(130,85,45,0.20)'; c.fillRect(0, 0, W, H);
  } else if (t < 322.29) {
    const trip = ramp(t, 314.0, 317.2, 'out');
    const rk = kick(t, 315.5, 1, 10, 8);
    const cm = cam({ x: 0.1, y: 1.02, z: 1.25, yaw: 0.05, pitch: 0.06, f: 1.32, ...hand(t, 0.9), sx: rk * 16, sy: rk * 20 });
    S.corridor(c, cm, { farR: 350, blur: 1.6 });
    place(c, cm, 'kabirDark', { x: 0.45, z: 2.85 }, { exp: 'angry', lidTilt: 0.2, yaw: -0.65, bodyYaw: -0.5 }, { shade: 0.28 });
    place(c, cm, 'hero', { x: lerp(-0.55, 0.05, trip), z: 2.7 }, { exp: 'scared', yaw: 0.65, lean: trip * 0.58, bob: trip * 125 }, { sun: 0.5 });
    if (t >= 318.0) place(c, cm, 'sir', { x: -1.1, z: 3.8 }, { exp: 'angry', yaw: 0.5 }, { sun: 0.4 });
    c.fillStyle = 'rgba(130,85,45,0.20)'; c.fillRect(0, 0, W, H);
  } else if (t < 362.07) {
    const cm = cam({ x: 0, y: 1.06, z: lerp(1.1, 1.48, ramp(t, 322.3, 362.0)), yaw: 0.04, pitch: 0.05, f: 1.34, ...hand(t, 0.7) });
    S.corridor(c, cm, { farR: 350, blur: 2.4 });
    const XK = place(c, cm, 'kabirDark', { x: 0.65, z: 3.0 }, { exp: 'angry', lidTilt: 0.2, yaw: -0.6, bodyYaw: -0.45, armL: { hand: [-120, -440], pose: 'grip' }, armR: { hand: [80, -440], pose: 'grip' } }, { shade: 0.28 });
    const pk = toScreen(XK, [0, -1150]);
    floatNum(c, pk[0], pk[1], '482', t, { scale: XK.s * 1.9, size: 102, col: '#ff3b4e', glow: '255,40,65', seed: 482 });
    place(c, cm, 'hero', { x: -0.55, z: 2.85 }, { exp: t < 337.4 ? 'sad' : 'angry', tear: t < 337.4 ? 1 : 0, yaw: 0.65, bodyYaw: 0.5 }, { sun: 0.5 });
    if (t < 335.0) {
      const pf = toScreen(XK, [-20, -430]);
      for (let i = 0; i < 8; i++) {
        c.save(); c.translate(pf[0] + (i - 3.5) * 28 + Math.sin(t * 5 + i) * 18, pf[1] + ((t - 322.3) * 48 + i * 28) % 280);
        c.rotate(t * 2.4 + i); c.fillStyle = '#fffdf5'; c.strokeStyle = INK; c.lineWidth = 3;
        c.fillRect(-16, -12, 32, 24); c.strokeRect(-16, -12, 32, 24); c.restore();
      }
      c.fillStyle = 'rgba(130,85,45,0.20)'; c.fillRect(0, 0, W, H);
    }
  } else {
    const u = t - 362.07;
    const yank = ramp(t, 383.0, 388.5, 'out');
    const vanPass = ramp(t, 400.5, 408.5, 'lin');
    const rk = kick(t, 383.5, 1, 11, 8) + kick(t, 402.0, 1.3, 12, 7);
    const zoom = t >= 382.5 && t < 411.0 ? lerp(1.02, 1.18, ramp(t, 382.5, 402.0)) : 1.02;
    c.save(); c.translate(W / 2 + rk * 18, H / 2 + rk * 12); c.scale(zoom, zoom); c.translate(-W / 2, -H / 2);
    streetBg(c, t, 400 + Math.min(u, 22) * 32, 0.34, t >= 413.7 ? 3 : 0);
    c.fillStyle = 'rgba(255,255,255,0.8)';
    for (let i = 0; i < 6; i++) c.fillRect(720 + i * 95, 835, 58, 220);
    const hx = lerp(860, 520, yank), hy = lerp(930, 815, yank);
    const hw = t < 382.5 ? walkFront(u * 2.4, 0.65) : {};
    gfig(c, 'hero', hx, hy, 0.72, {
      exp: t >= 394.8 && t < 401 ? 'angry' : (yank > 0.15 ? 'shock' : 'angry'),
      pack: 1, yaw: t < 389 ? 0.75 : -0.55, bodyYaw: t < 389 ? 0.82 : -0.45,
      lean: yank > 0.15 && yank < 0.92 ? -0.38 : 0, string: yank > 0.1 && yank < 0.9 ? 1.2 : 0, ...hw,
    });
    if (t >= 383.2 && t < 384.0) impactBurst(c, hx - 40, hy - 420, (t - 383.2) / 0.8, '#ffe57f');
    if (t >= 391.5) {
      const dp = ramp(t, 391.5, 394.5, 'out');
      drawPhone(c, lerp(hx + 60, hx + 165, dp), lerp(hy - 220, 865, dp), dp * 1.1, 0.9);
    }
    if (t >= 382.5) {
      gfig(c, 'kabirDark', hx - 165, 815, 0.72, { exp: 'angry', lidTilt: 0.2, yaw: 0.45, bodyYaw: 0.35, armR: { hand: yank < 0.95 ? [165, -490] : [90, -280], bend: -1, pose: 'grip' } });
      floatNum(c, hx - 165, 205, '482', t, { scale: 1.32, size: 96, col: '#ff3b4e', glow: '255,40,65', seed: 482 });
    }
    if (vanPass > 0.01 && vanPass < 0.99) {
      const vx = lerp(2400, -750, vanPass);
      c.save(); c.translate(vx, 930);
      c.strokeStyle = 'rgba(255,255,255,0.65)'; c.lineWidth = 8;
      for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(290, -200 + i * 52); c.lineTo(520 + i * 40, -200 + i * 52); c.stroke(); }
      c.fillStyle = '#e8ecf4'; c.strokeStyle = INK; c.lineWidth = 10;
      c.beginPath(); c.roundRect(-280, -240, 560, 220, 22); c.fill(); c.stroke();
      c.fillStyle = '#d93848'; c.fillRect(-275, -130, 550, 36);
      c.fillStyle = '#8ecae6'; c.fillRect(-260, -220, 140, 90);
      for (const wx of [-170, 170]) { c.fillStyle = '#232030'; c.beginPath(); c.arc(wx, 0, 56, 0, 7); c.fill(); c.stroke(); }
      c.restore();
      Q.puffs(c, t, 5, vx + 280, 935, 90, 0.75, '#cbbba8', 110);
    }
    c.restore();
  }
}

function act3_surveillance_bridge(c, t) {
  if (t < 449.66) {
    streetBg(c, t, 600, 0.36, t >= 440 ? 4 : 0);
    const bendPick = t >= 427.0 && t < 429.2;
    const handPhone = t >= 429.2 && t < 434.8;
    const walkAway = ramp(t, 435.3, 449.5);
    const kx = lerp(820, 1360, walkAway);
    const kw = t >= 435.3 ? walkSide((kx - 820) * 1.4, 1, 210) : {};
    gfig(c, 'kabirDark', kx, 835, 0.72, {
      exp: handPhone ? talkExp('angry', t, 1) : 'neutral',
      lean: bendPick ? 0.32 : 0,
      yaw: t >= 435.3 ? 0.9 : -0.55, bodyYaw: t >= 435.3 ? 0.85 : -0.4,
      armL: bendPick ? { hand: [-120, -140], pose: 'grip' } : (handPhone ? { hand: [-195, -410], bend: 1, pose: 'grip' } : undefined), ...kw,
    });
    if (handPhone) drawPhone(c, kx - 140, 535, -0.2, 0.95);
    floatNum(c, kx, 165, t >= 445.7 ? '483' : '482', t, { pop: t >= 445.7 ? ramp(t, 445.7, 446.8) : 1, scale: 1.44, size: 106, col: '#ff3b4e', glow: '255,40,65', ga: 0.98, seed: 483, sparks: 1 });
    Q.groundSit(c, 'hero', 480, 955, 0.74, { exp: 'shock', pack: 1, yaw: 0.7, lookY: t >= 439 ? -0.65 : 0 });
  } else if (t < 465.34) {
    Q.nightSky(c, t); Q.moon(c, 1620, 180, 0.8, 1);
    c.save(); c.translate(960, 480); c.scale(lerp(0.92, 1.02, ramp(t, 449.6, 465.3)), lerp(0.92, 1.02, ramp(t, 449.6, 465.3)));
    Q.bed(c, t, { exp: 'worried', yaw: Math.sin(t) * 0.25, blink: blink(t % 3.5, [1.8]), press: 0 });
    c.restore();
    c.fillStyle = 'rgba(18,16,58,0.34)'; c.fillRect(0, 0, W, H);
  } else if (t < 493.86) {
    const cm = cam({ x: 0.05, y: 1.15, z: lerp(0.85, 1.32, ramp(t, 465.3, 493.8)), yaw: 0.03, pitch: 0.04, f: 1.32, ...hand(t, 0.6) });
    S.corridor(c, cm, { farR: 350, blur: t > 479 ? 6 : 1.5 });
    place(c, cm, 'hero', { x: -0.5, z: 2.6 }, { exp: talkExp('worried', t, 1), tilt: talkNod(t, 1), yaw: 0.65, bodyYaw: 0.5, pack: 1, armR: { hand: [120, -430 + Math.sin(t * 5) * 24], bend: 1, pose: 'open' } }, { sun: 0.5 });
    const XR = place(c, cm, 'rohan', { x: 0.55, z: 2.6 }, { exp: t > 479 ? 'shock' : 'neutral', yaw: -0.65, bodyYaw: -0.5 }, { sun: 0.5 });
    const pr = toScreen(XR, [0, -1040]);
    floatNum(c, pr[0], pr[1], '3', t, { scale: XR.s * 1.55, size: 90, col: '#7dff9e', glow: '80,255,140', seed: 33 });
  } else if (t < 505.54) {
    Q.yard(c, t);
    c.strokeStyle = '#181826'; c.lineWidth = 10;
    c.beginPath(); c.moveTo(-40, 170); c.quadraticCurveTo(640, 290 + Math.sin(t * 3) * 14, 1960, 155); c.stroke();
    for (const [nm, xx, yy] of [['meera', 320, 920], ['sana', 460, 930], ['dev', 920, 925], ['arjun', 1480, 935]]) {
      gfig(c, nm, xx, yy, 0.64, { exp: 'neutral', yaw: 0.1, bob: 2 * Math.sin(t * 2 + xx) });
    }
    gfig(c, 'hero', 660, 965, 0.74, { exp: 'worried', yaw: 0.6, bodyYaw: 0.3 });
    gfig(c, 'kabirDark', 1200, 935, 0.72, { exp: 'worried', yaw: -0.55, lookY: -0.92, pitch: 0.18, bodyYaw: -0.4 });
    floatNum(c, 1200, 130, '483', t, { scale: 1.38, size: 98, col: '#ff3b4e', glow: '255,40,65', seed: 483 });
  } else if (t < 522.54) {
    if (t < 510.5) {
      drawLibraryBg(c, t);
      gfig(c, 'hero', 360, 965, 0.70, { exp: 'worried', pack: 1, yaw: 0.72, bodyYaw: 0.55 });
      gfig(c, 'kabirDark', 1240, 955, 0.72, { exp: 'worried', yaw: -0.35, lookY: 0.48, armL: { hand: [-125, -365], bend: 1, pose: 'grip' } });
      c.fillStyle = '#7c4c2a'; c.strokeStyle = INK; c.lineWidth = 7;
      c.fillRect(940, 770, 620, 48); c.strokeRect(940, 770, 620, 48);
      c.fillRect(980, 818, 32, 260); c.strokeRect(980, 818, 32, 260);
      c.fillRect(1490, 818, 32, 260); c.strokeRect(1490, 818, 32, 260);
      floatNum(c, 1240, 175, '483', t, { scale: 1.40, size: 102, col: '#ff3b4e', glow: '255,40,65', seed: 483 });
    } else if (t < 514.5) {
      drawWatchECU(c, t, 2, 15, 0);
    } else {
      const u = ramp(t, 514.5, 522.54);
      withBlurBg(c, 8, () => drawLibraryBg(c, t));
      gfig(c, 'kabirDark', 960, 1150, lerp(0.96, 1.05, u), {
        exp: 'worried', yaw: -0.15, lookY: 0.55,
        armL: { hand: [-120, -370], bend: 1, pose: 'grip' },
        armR: { hand: [90, -365], bend: -1, pose: 'grip' },
      });
      c.fillStyle = '#7c4c2a'; c.strokeStyle = INK; c.lineWidth = 9;
      c.fillRect(360, 840, 1200, 62); c.strokeRect(360, 840, 1200, 62);
      drawDiary(c, 960, 810, -0.06, 1.65);
      floatNum(c, 960, 185, '483', t, { scale: 1.46, size: 104, col: '#ff3b4e', glow: '255,40,65', seed: 483 });
    }
  } else if (t < 531.66) {
    const cm = cam({ x: 0.35, y: 1.24, z: lerp(1.55, 2.0, ramp(t, 522.5, 531.6)), yaw: 0.1, pitch: 0.08, f: 1.54, ...hand(t, 0.5) });
    S.corridor(c, cm, { farR: 350, blur: 9 });
    const XK = place(c, cm, 'kabirDark', { x: 0.55, z: 2.9 }, { exp: 'angry', yaw: -0.35, armR: { hand: [120, -420], pose: 'flat' } }, { shade: 0.25 });
    const hp = toScreen(XK, [120, -420]);
    drawBandage(c, hp[0], hp[1], 0);
    const bp = toScreen(XK, [-55, -830]);
    c.fillStyle = 'rgba(70,85,180,0.58)'; c.beginPath(); c.ellipse(bp[0], bp[1], 24, 14, -0.2, 0, 7); c.fill();
    const pk = toScreen(XK, [0, -1150]);
    floatNum(c, pk[0], pk[1], '483', t, { scale: XK.s * 1.78, size: 96, col: '#ff3b4e', glow: '255,40,65', seed: 483 });
  } else if (t < 567.62) {
    const grab = t >= 550.6;
    const cm = cam({ x: 0, y: 1.10, z: lerp(0.05, 0.48, ramp(t, 531.6, 567.6)), yaw: 0, pitch: 0.04, f: 1.14, ...hand(t, 0.7) });
    S.corridor(c, cm, { farR: 350, blur: grab ? 8 : 3 });
    c.fillStyle = 'rgba(18,14,48,0.34)'; c.fillRect(0, 0, W, H);
    if (t >= 555.0) Q.monster(c, 960, 430, 0.68, t, ramp(t, 555.0, 560.0) * 0.45);
    gfig(c, 'rohan', grab ? 1135 : 1245, 965, 0.74, {
      exp: talkExp('scared', t, 1), tilt: talkNod(t, 1), yaw: -0.7, bodyYaw: -0.55,
      armL: grab ? { hand: [-265, -485], bend: 1, pose: 'grip' } : undefined,
    });
    gfig(c, 'hero', 745, 965, 0.74, { exp: 'scared', yaw: 0.7, bodyYaw: 0.55, pack: 1 });
  } else if (t < 593.21) {
    Q.nightSky(c, t); Q.moon(c, 1620, 180, 0.8, 1);
    c.save(); c.translate(960, 480); c.scale(lerp(0.94, 1.05, ramp(t, 567.6, 593.2)), lerp(0.94, 1.05, ramp(t, 567.6, 593.2)));
    Q.bed(c, t, { exp: 'angry', yaw: Math.sin(t * 2.2) * 0.45, blink: blink(t % 3.2, [1.5]), press: 0 });
    c.restore();
    c.fillStyle = 'rgba(18,16,58,0.34)'; c.fillRect(0, 0, W, H);
  } else if (t < 618.75) {
    const u = t - 593.21;
    streetBg(c, t, 900 + u * 135, 0.58);
    const hw = walkSide(u * 290, 1, 200, C.BODY.hero);
    gfig(c, 'hero', 780, 955, 0.76, { exp: 'worried', pack: 1, lean: 0.12, yaw: 0.75, bodyYaw: 0.85, ...hw });
    Q.puffs(c, t, 3, 730, 955, 55, 0.45, '#b8a898', 55);
  } else {
    const u = t - 618.75;
    if (t >= 634.0 && t < 639.5) {
      drawWatchECU(c, t, 5, 38, 1);
      return;
    }
    const bend = ramp(t, 652.0, 661.0);
    bridgeBg(c, t, lerp(0.25, 0.65, ramp(u, 0, 45)), 0, lerp(1.0, 1.08, ramp(u, 0, 45)));
    gfig(c, 'hero', 880, 910, 0.74, {
      exp: t > 642 ? 'sad' : 'worried', pack: 1,
      yaw: lerp(0.45, -0.35, ramp(u, 12, 32)), lean: bend * 0.38, bob: bend * 68,
      armL: { hand: [lerp(-90, 175, bend), lerp(-250, -430, bend)], bend: 1, pose: 'flat' },
    });
  }
}

function act4_rescue_diary(c, t) {
  if (t < 758.61) {
    const sparkOn = ramp(t, 668.0, 714.5);
    if (t >= 686.0 && t < 695.0) {
      const eu = ramp(t, 686.0, 695.0);
      F.eyeShot(c, { zoom: lerp(1.02, 1.24, eu), open: 1.12, brow: 0.8, rot: -0.01 });
      if (Math.sin(t * 28) > 0.3) {
        c.fillStyle = 'rgba(130,225,255,0.28)'; c.fillRect(0, 0, W, H);
      }
      return;
    }
    if (t >= 723.0 && t < 746.5) {
      const u = ramp(t, 723.0, 746.5);
      bridgeBg(c, t, 0.74, 0, lerp(1.06, 1.14, u), 8);
      gfig(c, 'kabirDark', 960, 1170, lerp(0.98, 1.06, u), {
        exp: 'sad', yaw: -0.25, bodyYaw: -0.15, tear: 0.6,
        armL: { hand: [-70, -520], bend: 1, pose: 'grip' },
      });
      if (t >= 727.5) {
        c.fillStyle = 'rgba(205,25,40,0.92)'; c.beginPath(); c.ellipse(910, 685, 34, 52, 0.2, 0, 7); c.fill();
      }
      floatNum(c, 960, 185, '483', t, { scale: 1.48, size: 108, col: '#ff3b4e', glow: '255,40,65', ga: 0.98, seed: 483, sparks: 1 });
      return;
    }
    const shove = ramp(t, 706.9, 713.8, 'out');
    const explode = t >= 714.0 && t < 720.0;
    const rk = kick(t, 707.0, 1.1, 10, 8) + kick(t, 714.1, 1.8, 14, 7);
    const limpAway = ramp(t, 753.0, 758.6);
    c.save(); c.translate(rk * 22, rk * 14);
    bridgeBg(c, t, 0.68, sparkOn, explode ? 1.14 : 1.0);
    if (explode) {
      c.fillStyle = `rgba(140,230,255,${0.82 * (1 - ramp(t, 714.0, 720.0))})`; c.fillRect(0, 0, W, H);
      impactBurst(c, 1080, 565, ramp(t, 714.0, 715.2), '#7be6ff');
    }
    const hx = lerp(880, 480, shove);
    gfig(c, 'hero', hx, lerp(915, 960, shove), 0.72, { exp: 'scared', pack: 1, yaw: 0.72, lookY: t < 696 ? -0.8 : 0, lean: shove > 0.2 ? -0.38 : 0 });
    if (t >= 696.5) {
      const leap = t >= 705.5 && t < 713.5 ? Math.sin(ramp(t, 705.5, 713.5) * Math.PI) * 95 : 0;
      const kx = lerp(1620, 960, ramp(t, 696.5, 713.5, 'out')) + limpAway * 620;
      const kw = t < 706.0 ? walkSide((1620 - kx) * 1.6, -1, 210) : (t >= 753.0 ? walkSide(limpAway * 420, 1, 180) : {});
      gfig(c, 'kabirDark', kx, 915 - leap, 0.74, {
        exp: t >= 724 ? 'sad' : 'angry', yaw: t >= 753 ? 0.85 : -0.65, bodyYaw: t >= 753 ? 0.8 : -0.5,
        lean: t < 713.5 ? -0.22 : 0,
        armL: t >= 724 ? { hand: [-70, -520], pose: 'grip' } : { hand: [-165, -490], pose: 'flat' }, ...kw,
      });
      if (t >= 727.5 && t < 756.0) {
        c.fillStyle = 'rgba(205,25,40,0.88)'; c.beginPath(); c.ellipse(kx - 45, 585, 22, 34, 0.2, 0, 7); c.fill();
      }
      floatNum(c, kx, 165, t >= 749.4 ? '484' : '483', t, { pop: t >= 749.4 ? ramp(t, 749.4, 750.5) : 1, scale: 1.46, size: 108, col: '#ff3b4e', glow: '255,40,65', ga: 0.98, seed: 484, sparks: 1 });
    }
    c.restore();
  } else if (t < 788.77) {
    bridgeBg(c, t, 0.74, 0, lerp(1.0, 1.12, ramp(t, 758.6, 788.7)), 4);
    const pick = ramp(t, 772.0, 776.0);
    gfig(c, 'hero', 780, 945, 0.78, { exp: 'shock', pack: 1, yaw: 0.4, lookY: 0.5, armL: { hand: [95, lerp(-220, -420, pick)], pose: 'grip' } });
    drawDiary(c, lerp(960, 865, pick), lerp(915, 625, pick), lerp(0.35, -0.08, pick), lerp(1.0, 1.38, pick));
  } else if (t < 811.89) {
    diaryPage(c, t, '14 AUGUST — 07:10 AM', 'Mussoorie Bus #2 Brake Fail (Seat 12)', 'Action: Hide his permission form', 'Result: He hates me, but he is SAFE.', (t - 788.77) / 23.12);
  } else if (t < 832.53) {
    diaryPage(c, t, '09 OCTOBER — 02:40 PM', 'Locker #44 Heavy Ceiling Panel Fall', 'Action: Trip him 4 seconds early', 'Result: 3-day suspension. He survived.', (t - 811.89) / 20.64);
  } else if (t < 853.77) {
    diaryPage(c, t, '19 NOVEMBER — 12:15 PM', 'Canteen Bottle — Severe Contamination', 'Action: Knock & smash bottle from hand', 'Result: Everyone calls me crazy. Alive.', (t - 832.53) / 21.24, t > 850.5 ? 1 : 0);
  } else if (t < 868.57) {
    diaryPage(c, t, 'TODAY — 05:40 PM', 'Old Railway Bridge — Snapped Live Wire', 'Missed bus. Running 4 km...', 'PLEASE DON\'T BE LATE!', (t - 853.77) / 14.8, 1);
  } else if (t < 892.77) {
    bridgeBg(c, t, 0.78, 0, 1.06, 5);
    Q.kneel(c, 920, 960, 0.85, 0.85, { exp: 'sad', tear: 1, pack: 1 });
    if (t >= 884.0) {
      c.save(); c.translate(960, 390);
      c.fillStyle = '#fbf2da'; c.strokeStyle = INK; c.lineWidth = 8;
      c.beginPath(); c.roundRect(-350, -115, 700, 230, 14); c.fill(); c.stroke();
      text(c, 'RAILWAY COLONY', 0, -28, 52, '#241840');
      text(c, 'QUARTER NO. 18', 0, 44, 58, '#c81e32');
      c.restore();
    }
  } else if (t < 914.05) {
    streetBg(c, t, (t - 892.77) * 240, 1);
    const hw = walkSide((t - 892.77) * 520, 1, 200, C.BODY.hero);
    gfig(c, 'hero', 840, 950, 0.78, { exp: 'sad', tear: 1, pack: 1, lean: 0.18, yaw: 0.85, bodyYaw: 0.95, ...hw });
    Q.puffs(c, t, 5, 780, 950, 80, 0.65, '#8c80a4', 80);
    drawDiary(c, 895, 620, 0.15, 0.9);
  } else {
    garageBg(c, t, { min: 5, door: 0.8, zoom: lerp(1.0, 1.18, ramp(t, 914.0, 935.8)) });
    gfig(c, 'hero', 420, 1020, 0.78, { exp: 'shock', tear: 1, yaw: 0.45, bodyYaw: 0.35, lookY: -0.55 });
  }
}

function act5_climax_ending(c, t) {
  const sc = shotCycle(t, 3.6);
  if (t < 984.08) {
    c.fillStyle = '#181424'; c.fillRect(0, 0, W, H);
    glow(c, 960, 540, 820, '255,155,75', 0.38);
    const z = lerp(0.96, 1.16, (t - 935.8) / 48.28);
    c.save(); c.translate(960, 540); c.scale(z, z);
    c.fillStyle = '#ede0be'; c.strokeStyle = INK; c.lineWidth = 10;
    c.beginPath(); c.roundRect(-520, -390, 1040, 780, 14); c.fill(); c.stroke();
    text(c, 'HIGHWAY CAR FIRE — 2 YEARS AGO', 0, -315, 48, '#281e30');
    c.fillStyle = '#382032'; c.fillRect(-450, -255, 900, 420); c.strokeRect(-450, -255, 900, 420);
    glow(c, 160, -40, 380, '255,120,40', 0.85);
    Q.flame(c, 220, 145, 1.15, t, 1); Q.flame(c, 320, 155, 0.85, t + 1.2, 1);
    Q.smoke(c, t, 8, [60, -240, 420, 80], 0.45, '160,145,170', 0.8);
    Q.fig(c, 'papa', -110, 155, 0.36, { exp: 'worried', yaw: -0.35 });
    Q.fig(c, 'tinni', 25, 155, 0.26, { exp: 'scared', tear: 1, yaw: 0.2 });
    text(c, 'Brave father saved 6-year-old girl,', 0, 235, 42, '#2a2034');
    text(c, 'ran back into flames... never returned.', 0, 295, 42, '#b02436');
    c.restore();
  } else if (t < 1069.80) {
    const closeK = sc.idx === 1 && t >= 1008.8;
    const z = closeK ? 1.16 : (t >= 1008.8 ? lerp(1.0, 1.08, ramp(t, 1008.8, 1069.8)) : 1.0);
    garageBg(c, t, { min: 8, door: 0.6, zoom: z, px: closeK ? -180 : 0, blur: closeK ? 6 : 0 });
    gfig(c, 'kabirDark', closeK ? 1020 : 1240, closeK ? 1120 : 1015, closeK ? 0.94 : 0.78, { exp: talkExp('sad', t, t >= 1012), tilt: talkNod(t, t >= 1012 ? 1 : 0), yaw: -0.55, bodyYaw: -0.45, tear: 0.7, bob: 2 * Math.sin(t * 2) });
    drawBandage(c, closeK ? 962 : 1192, closeK ? 680 : 650, 1);
    floatNum(c, closeK ? 1020 : 1240, 125, '484', t, { scale: 1.38, size: 100, col: '#ff3b4e', glow: '255,40,65', seed: 484 });
    if (!closeK) gfig(c, 'hero', 580, 1020, 0.78, { exp: 'sad', tear: 1, yaw: 0.6, bodyYaw: 0.5, bob: 2 * Math.sin(t * 2.3) });
    if (t >= 1023.0 && t < 1035.0) {
      F.hearing(c, 960, 420, 240, t, 0.65);
      c.fillStyle = 'rgba(20,16,38,0.78)'; c.fillRect(620, 120, 680, 150);
      text(c, 'EVERY MORNING — 6:00 AM', 960, 195, 48, '#ffd966');
    }
  } else if (t < 1094.80) {
    garageBg(c, t, { min: 9, door: 0.6, zoom: 1.08, blur: t >= 1076 ? 6 : 0 });
    gfig(c, 'kabirDark', 1240, 1015, 0.78, { exp: 'sad', yaw: -0.55, bodyYaw: -0.45, armR: { hand: t >= 1080 ? [75, -340] : [-150, -430], bend: 1, pose: 'fist' } });
    floatNum(c, 1240, 125, '484', t, { scale: 1.35, size: 98, col: '#ff3b4e', glow: '255,40,65', seed: 484 });
    gfig(c, 'hero', 580, 1020, 0.78, { exp: 'shock', tear: 1, yaw: 0.6, bodyYaw: 0.5 });
    if (t >= 1076.0) {
      c.save(); c.translate(960, 490); c.rotate(-0.04 + Math.sin(t * 2) * 0.01);
      c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 28;
      c.fillStyle = '#ffe066'; c.strokeStyle = INK; c.lineWidth = 10;
      c.fillRect(-190, -170, 380, 340); c.strokeRect(-190, -170, 380, 340);
      c.shadowColor = 'transparent';
      text(c, '#485', 0, -65, 92, '#c81e32'); text(c, 'TONIGHT', 0, 28, 48, '#241838'); text(c, '8:15 PM', 0, 95, 62, '#241838');
      c.restore();
    }
  } else if (t < 1110.47) {
    c.fillStyle = '#1b1726'; c.fillRect(0, 0, W, H);
    glow(c, 960, 520, 780, '255,220,150', 0.36);
    c.fillStyle = '#4e4858'; c.fillRect(160, 240, 1600, 620); c.strokeStyle = INK; c.lineWidth = 10; c.strokeRect(160, 240, 1600, 620);
    c.fillStyle = '#faf6ee'; c.beginPath(); c.roundRect(420, 360, 620, 360, 12); c.fill(); c.stroke();
    text(c, 'FOR MY LITTLE SISTER', 730, 540, 44, '#241838');
    c.fillStyle = '#2d5a8c'; c.beginPath(); c.roundRect(1120, 350, 320, 220, 10); c.fill(); c.stroke();
    text(c, 'PASSBOOK', 1280, 465, 36, '#ffe57f');
    c.fillStyle = '#e6c255'; c.beginPath(); c.arc(1210, 680, 34, 0, 7); c.fill(); c.stroke();
    c.fillRect(1240, 668, 120, 22); c.strokeRect(1240, 668, 120, 22);
  } else if (t < 1140.67) {
    streetBg(c, t, 1400, 1, 2);
    const truckX = lerp(2350, 1080, ramp(t, 1122.0, 1137.0, 'out'));
    gfig(c, 'hero', 620, 860, 0.72, { exp: 'scared', yaw: 0.6 });
    gfig(c, 'kabirDark', 840, 865, 0.74, { exp: 'angry', yaw: -0.5, armL: { hand: [-150, -470], pose: 'flat' } });
    c.save(); c.translate(truckX, 890);
    glow(c, -260, -80, 420, '255,235,140', 0.9);
    c.fillStyle = '#b8323e'; c.strokeStyle = INK; c.lineWidth = 10;
    c.beginPath(); c.roundRect(-260, -320, 560, 300, 20); c.fill(); c.stroke();
    c.fillStyle = '#8ecae6'; c.fillRect(-240, -290, 160, 120);
    for (const wx of [-160, 180]) { c.fillStyle = '#1e1c28'; c.beginPath(); c.arc(wx, 0, 62, 0, 7); c.fill(); c.stroke(); }
    c.restore();
    c.fillStyle = 'rgba(20,15,45,0.28)'; c.fillRect(0, 0, W, H);
  } else if (t < 1147.57) {
    c.fillStyle = '#241e2c'; c.fillRect(0, 0, W, H);
    glow(c, 960, 480, 680, '255,215,130', 0.38);
    c.save(); c.translate(960, 460); Q.clock(c, 228, 8 + 10 / 60, 10, { rim: '#d93848', sec: (t * 6) % 60 }); c.restore();
    text(c, '8:10 PM — 5 MINUTES LEFT', 960, 820, 66, '#ffe57f', { st: 10 });
  } else if (t < 1189.74) {
    const bolt = ramp(t, 1162.5, 1167.5, 'out');
    const rk = kick(t, 1163.0, 1.5, 12, 8);
    c.save(); c.translate(rk * 20, rk * 14);
    garageBg(c, t, { min: 10 + ramp(t, 1147.5, 1189.7) * 2, door: lerp(0.7, 0.0, bolt) });
    if (t >= 1162.8 && t < 1163.8) impactBurst(c, 380, 515, (t - 1162.8) / 1.0, '#ff5a6e');
    const slamming = t >= 1158.0 && t < 1168.0;
    const hx = lerp(680, 415, ramp(t, 1158.0, 1164.5));
    gfig(c, 'hero', hx, 1020, 0.80, {
      exp: talkExp('angry', t, t >= 1176.0), tilt: talkNod(t, t >= 1176.0 ? 1 : 0),
      yaw: slamming ? -0.78 : 0.62, bodyYaw: slamming ? -0.72 : 0.50,
      armL: slamming ? { hand: [-185, -495], bend: 1, pose: 'fist' } : { hand: [-155, -460], pose: 'flat' },
      armR: slamming ? { hand: [-95, -475], bend: -1, pose: 'grip' } : { hand: [155, -460], pose: 'flat' },
    });
    const kx = lerp(1280, 960, ramp(t, 1147.5, 1172.0));
    gfig(c, 'kabirDark', kx, 1015, 0.78, { exp: talkExp('shock', t, t >= 1169.0 && t < 1176.0), yaw: -0.65, bodyYaw: -0.5 });
    floatNum(c, kx, 125, '484', t, { scale: 1.35, size: 98, col: '#ff3b4e', glow: '255,40,65', seed: 484 });
    c.restore();
  } else if (t < 1276.85) {
    const mins = t < 1212 ? 11 : (t < 1216.9 ? 12 : (t < 1221.1 ? 13 : (t < 1225.5 ? 14 : (t < 1251.7 ? 15 : 16))));
    const crashShake = (t >= 1235.5 && t < 1243.5) ? Math.sin(t * 62) * 14 : 0;
    const gold = ramp(t, 1267.0, 1276.0);
    c.save(); c.translate(crashShake, crashShake * 0.5);
    garageBg(c, t, { min: mins, door: 0.0, zoom: lerp(1.0, 1.09, ramp(t, 1189.7, 1276.8)), blur: gold > 0.2 ? 4 : 0 });
    gfig(c, 'hero', 520, 1020, 0.78, { exp: gold > 0.3 ? 'soft' : 'worried', yaw: 0.55, bodyYaw: 0.45, lookY: gold > 0.1 ? -0.55 : 0 });
    if (t >= 1202.0) {
      Q.groundSit(c, 'kabirDark', 1220, 1015, 0.76, { exp: gold > 0.3 ? 'soft' : 'sad', yaw: -0.55 });
    } else {
      gfig(c, 'kabirDark', 1220, 1015, 0.78, { exp: 'sad', yaw: -0.55, bodyYaw: -0.45 });
    }
    floatNum(c, 1220, 130, '484', t, {
      scale: 1.46, size: 106,
      col: Q.mix('#ff3b4e', '#ffd966', gold),
      glow: gold > 0.5 ? '255,215,90' : '255,40,65', ga: 0.98, seed: 484, sparks: gold > 0.4 ? 1 : 0,
    });
    if (t >= 1211.0 && t < 1255.0) {
      text(c, `8:${String(mins).padStart(2, '0')} PM`, 960, 165, 96, mins === 15 ? '#ff5263' : '#fff6d6', { st: 12 });
    }
    if (t >= 1246.0 && t < 1252.0) {
      c.fillStyle = Math.sin(t * 14) > 0 ? 'rgba(255,50,70,0.16)' : 'rgba(60,140,255,0.16)';
      c.fillRect(0, 0, W, H);
    }
    c.restore();
  } else {
    if (t < 1291.0) {
      garageBg(c, t, { min: 16, door: 0.0, zoom: lerp(1.0, 1.05, ramp(t, 1276.85, 1291.0)), blur: 2 });
      gfig(c, 'kabirDark', 1260, 1015, 0.78, { exp: 'soft', tear: t >= 1288.0 ? 1 : 0, yaw: -0.65, bodyYaw: -0.5 });
      floatNum(c, 1260, 165, '484', t, { scale: 1.38, size: 100, col: '#ffd966', glow: '255,215,90', ga: 0.98, seed: 484, sparks: 1 });
      gfig(c, 'hero', 620, 1020, 0.80, { exp: 'smile', blush: 0.7, yaw: 0.55, bodyYaw: 0.45 });
    } else if (t < 1296.5) {
      const u = ramp(t, 1291.0, 1296.5);
      garageBg(c, t, { min: 16, door: 0.0, zoom: lerp(1.06, 1.14, u), blur: 8 });
      gfig(c, 'kabirDark', 990, 1175, lerp(0.98, 1.06, u), {
        exp: talkExp('shock', t, 1), tear: 1, yaw: -0.55, bodyYaw: -0.45,
        armL: { hand: [-255, -620], bend: 1, pose: 'point' },
      });
      floatNum(c, 990, 185, '484', t, { scale: 1.44, size: 102, col: '#ffd966', glow: '255,215,90', ga: 0.98, seed: 484, sparks: 1 });
    } else if (t < 1309.0) {
      const u = ramp(t, 1296.5, 1309.0);
      garageBg(c, t, { min: 16, door: 0.0, zoom: lerp(1.04, 1.12, u), blur: 5 });
      gfig(c, 'hero', 760, 1035, 0.86, { exp: 'smile', blush: 0.85, yaw: 0.45, bodyYaw: 0.35 });
      floatNum(c, 760, 210, '1', t, { pop: ramp(t, 1296.5, 1299.2), scale: 1.66, size: 120, col: '#ffe57f', glow: '255,220,100', ga: 1.0, seed: 1, sparks: 1 });
      if (t < 1299.8) {
        const fp = ramp(t, 1296.5, 1299.8);
        glow(c, 760, 210, lerp(150, 720, fp), '255,235,140', (1 - fp) * 0.85);
      }
      c.save(); c.globalAlpha = 0.94;
      gfig(c, 'kabirDark', 1560, 1280, 1.15, { exp: 'soft', tear: 1, yaw: -0.78, bodyYaw: -0.65, armL: { hand: [-260, -640], bend: 1, pose: 'point' } });
      c.restore();
    } else {
      const cross = ramp(t, 1313.0, 1318.5);
      garageBg(c, t, { min: 16, door: 0.0, zoom: lerp(1.08, 1.16, ramp(t, 1309.0, 1323.0)), blur: 9 });
      c.save(); c.translate(960, 520);
      c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 32;
      c.fillStyle = '#ffe066'; c.strokeStyle = INK; c.lineWidth = 10;
      c.fillRect(-210, -175, 420, 350); c.strokeRect(-210, -175, 420, 350);
      c.shadowColor = 'transparent';
      text(c, '#485', 0, -25, 108, '#241838');
      if (cross > 0.02) {
        const cx = lerp(-155, 155, cross), cy = lerp(70, -105, cross);
        c.strokeStyle = '#d92438'; c.lineWidth = 22; c.lineCap = 'round';
        c.beginPath(); c.moveTo(-155, 70); c.lineTo(cx, cy); c.stroke();
        if (cross < 0.98) Q.pen(c, cx + 14, cy - 12, 1.1, -0.5);
      }
      c.restore();
    }
    F.motes(c, t, 38, '255,232,145', 0.9);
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

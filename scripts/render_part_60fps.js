#!/usr/bin/env node
// Parallel 1080p 60fps part renderer for GitHub Actions matrix runners
const path = require('path');
const fs = require('fs');
const os = require('os');
const { spawn, spawnSync } = require('child_process');
const { W, H, createCanvas } = require('../engine/core');

const [, , projDir, partArg, totalArg, outMp4, fpsArg = '60', workerRange] = process.argv;
const FPS = Number(fpsArg);
process.env.RENDER_FPS = String(FPS);

const dir = path.resolve(projDir);
const S = require(path.join(dir, 'story.js'));
const totalFrames = Math.round(S.DUR * FPS);

const encArgs = (f) => [
  '-y', '-v', 'error',
  '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-',
  '-vf', 'format=yuv420p',
  '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p',
  '-movflags', '+faststart', '-threads', '2', f,
];

async function renderRange(startF, endF, outFile) {
  const cv = createCanvas(W, H);
  const c = cv.getContext('2d');
  const p = spawn('ffmpeg', encArgs(outFile), { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = startF; i < endF; i++) {
    S.draw(cv, c, i);
    const buf = Buffer.from(c.getImageData(0, 0, W, H).data.buffer);
    if (!p.stdin.write(buf)) await new Promise((r) => p.stdin.once('drain', r));
    if ((i - startF) % 600 === 0) {
      console.log(`  [${path.basename(outFile)}] frame ${i}/${endF} (${((i - startF) * 100 / Math.max(1, endF - startF)).toFixed(1)}%)`);
    }
  }
  p.stdin.end();
  await new Promise((r) => p.on('close', r));
}

(async () => {
  if (workerRange) {
    const [a, b] = workerRange.split(':').map(Number);
    await renderRange(a, b, outMp4);
    return;
  }
  const part = Number(partArg);
  const total = Number(totalArg);
  const pStart = Math.round((totalFrames * (part - 1)) / total);
  const pEnd = Math.round((totalFrames * part) / total);
  const workers = Math.max(1, Math.min(4, Number(process.env.WORKERS || os.cpus().length)));
  console.log(`Rendering Part ${part}/${total}: frames [${pStart}..${pEnd}) @ ${FPS}fps across ${workers} workers`);

  const tmpDir = path.join(path.dirname(path.resolve(outMp4)), `_tmp_p${part}`);
  fs.mkdirSync(tmpDir, { recursive: true });
  const subFiles = [];
  const t0 = Date.now();
  await Promise.all(
    [...Array(workers)].map((_, w) => {
      const a = Math.round(pStart + ((pEnd - pStart) * w) / workers);
      const b = Math.round(pStart + ((pEnd - pStart) * (w + 1)) / workers);
      const f = path.join(tmpDir, `w${w}.mp4`);
      subFiles.push(f);
      return new Promise((res, rej) => {
        const ch = spawn(process.execPath, [__filename, projDir, partArg, totalArg, f, String(FPS), `${a}:${b}`], { stdio: 'inherit' });
        ch.on('close', (code) => (code === 0 ? res() : rej(new Error(`Worker ${w} exited ${code}`))));
      });
    })
  );
  const listFile = path.join(tmpDir, 'concat.txt');
  fs.writeFileSync(listFile, subFiles.map((f) => `file '${f}'`).join('\n'));
  const r = spawnSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', '-movflags', '+faststart', outMp4], { stdio: 'inherit' });
  if (r.status !== 0) process.exit(r.status);
  console.log(`Done Part ${part}: ${outMp4} (${pEnd - pStart} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s)`);
})();

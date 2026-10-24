#!/usr/bin/env node
// Render an image or a text as a three.js particle field.
//
//   node render.mjs --image photo.jpg --out clip.mp4          video (.mp4 .webm .mov .gif)
//   node render.mjs --text "¡BASTA!" --out still.png --at 3   still (.png .jpg)
//   node render.mjs --image photo.jpg --out frames/           PNG sequence
//   node render.mjs --image photo.jpg --out page.html         self-contained interactive page
//   node render.mjs --image photo.jpg --serve                 live preview on localhost
//
// Every field of DEFAULTS in assets/particles.html is a flag (kebab-case) or a key of --config.

import { createServer } from 'node:http';
import { readFile, mkdir, writeFile, stat } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const skillDir = resolve(here, '..');
const pagePath = join(skillDir, 'assets', 'particles.html');
const threeDir = join(skillDir, 'node_modules', 'three', 'build');
const THREE_CDN = 'https://cdn.jsdelivr.net/npm/three@0.186.1/build/three.module.min.js';

// ── args ──────────────────────────────────────────────────────────────────────

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) throw new Error(`Unexpected argument: ${a}`);
    const key = a.slice(2).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    const next = argv[i + 1];
    if (next === undefined || next.startsWith('--')) { out[key] = true; continue; }
    i++;
    out[key] = next === 'true' ? true : next === 'false' ? false : next !== '' && !isNaN(Number(next)) ? Number(next) : next;
  }
  return out;
}

const args = parseArgs(process.argv.slice(2));
if (args.help || (!args.image && args.text == null && !args.config)) {
  console.log(readFileHeader());
  process.exit(args.help ? 0 : 1);
}
function readFileHeader() {
  return `Usage: node render.mjs (--image FILE | --text "TEXT") (--out FILE | --serve) [options]
  --width 1080 --height 1080 --fps 30 --duration 6 --at SECONDS (stills)
  --grid 320 --threshold 34 --invert --color grey|source|silver|#hex|#from,#to --bg #0a0a0a|transparent
  --fit 0.85 --size 1 --random 2 --depth 4 --touch-strength 20 --touch-radius 0.15 --touch-life 2
  --intro 1.5 --outro 1 --pointer auto|none|keys.json --sweep 2.5 --seed 1 --dolly 0 --additive
  --font "700 220px Georgia, serif" --font-file FILE --config cfg.json --crf 16`;
}

const fileCfg = args.config ? JSON.parse(await readFile(resolve(args.config), 'utf8')) : {};
const opts = { width: 1080, height: 1080, fps: 30, crf: 16, ...fileCfg, ...args };
if (typeof opts.pointer === 'string' && opts.pointer.endsWith('.json')) {
  opts.pointer = JSON.parse(await readFile(resolve(opts.pointer), 'utf8'));
}
if (opts.text != null) opts.text = String(opts.text).replace(/\\n/g, '\n');

const imagePath = opts.image ? resolve(opts.image) : null;
const fontPath = opts.fontFile ? resolve(opts.fontFile) : null;
const pageCfg = Object.fromEntries(Object.entries({
  ...opts,
  src: imagePath ? 'image' : undefined,
  fontUrl: fontPath ? 'font' : undefined,
}).filter(([k, v]) => v !== undefined && !['image', 'out', 'serve', 'config', 'width', 'height', 'fps', 'at', 'crf', 'fontFile', 'port'].includes(k)));

// ── standalone interactive page ───────────────────────────────────────────────

const MIME = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf', '.otf': 'font/otf', '.woff': 'font/woff', '.woff2': 'font/woff2', '.js': 'text/javascript', '.html': 'text/html' };
const dataUrl = async (p) => `data:${MIME[extname(p).toLowerCase()] ?? 'application/octet-stream'};base64,${(await readFile(p)).toString('base64')}`;

async function pageHtml(cfg, { standalone = false } = {}) {
  let html = await readFile(pagePath, 'utf8');
  if (standalone) {
    cfg = { ...cfg };
    if (imagePath) cfg.src = await dataUrl(imagePath);
    if (fontPath) cfg.fontUrl = await dataUrl(fontPath);
    html = html.replace('./three/three.module.js', THREE_CDN);
  }
  const json = JSON.stringify(cfg).replace(/</g, '\\u003c');
  return html.replace('<!--CONFIG-->', cfg ? `<script>window.PARTICLES_CONFIG = ${json};</script>` : '');
}

if (opts.out && extname(opts.out).toLowerCase() === '.html') {
  await writeFile(resolve(opts.out), await pageHtml(pageCfg, { standalone: true }));
  console.log(`wrote ${resolve(opts.out)} (three.js from jsDelivr; open it in a browser)`);
  process.exit(0);
}

// ── local server: page, three.js, the source files ────────────────────────────

async function startServer(liveCfg) {
  const server = createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x');
    try {
      let body, type;
      if (url.pathname === '/' || url.pathname === '/index.html') {
        body = liveCfg ? await pageHtml(liveCfg) : await pageHtml(null);
        type = 'text/html';
      } else if (url.pathname.startsWith('/three/')) {
        const p = join(threeDir, url.pathname.slice('/three/'.length));
        if (!p.startsWith(threeDir)) throw new Error('bad path');
        body = await readFile(p); type = 'text/javascript';
      } else if (url.pathname === '/image' && imagePath) {
        body = await readFile(imagePath); type = MIME[extname(imagePath).toLowerCase()];
      } else if (url.pathname === '/font' && fontPath) {
        body = await readFile(fontPath); type = MIME[extname(fontPath).toLowerCase()];
      } else { res.writeHead(404).end(); return; }
      res.writeHead(200, { 'content-type': type ?? 'application/octet-stream', 'cache-control': 'no-store' }).end(body);
    } catch (e) { res.writeHead(500).end(String(e)); }
  });
  await new Promise((r) => server.listen(opts.port ?? 0, '127.0.0.1', r));
  return { server, origin: `http://127.0.0.1:${server.address().port}` };
}

try { await stat(threeDir); } catch {
  console.error(`three.js not installed. Run:  npm install --prefix "${skillDir}"`);
  process.exit(1);
}

if (opts.serve) {
  const { origin } = await startServer(pageCfg);
  console.log(`live preview: ${origin}/  (move the pointer over it; click to blow it away). Ctrl+C to stop.`);
  await new Promise(() => {});
}

if (!opts.out) { console.error('Pass --out FILE or --serve.'); process.exit(1); }

// ── capture ───────────────────────────────────────────────────────────────────

const { chromium } = await import(join(skillDir, 'node_modules', 'playwright', 'index.mjs'));

const out = resolve(opts.out);
const ext = opts.out.endsWith('/') ? '/' : extname(out).toLowerCase();
const transparent = opts.bg === 'transparent';
const even = (n) => Math.round(n / 2) * 2;
const width = ['.mp4', '.webm', '.mov'].includes(ext) ? even(opts.width) : Math.round(opts.width);
const height = ['.mp4', '.webm', '.mov'].includes(ext) ? even(opts.height) : Math.round(opts.height);

const { server, origin } = await startServer(null);
const browser = await chromium.launch({ args: ['--ignore-gpu-blocklist', '--enable-gpu-rasterization', '--use-angle=metal', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

try {
  await page.goto(`${origin}/?capture`);
  await page.waitForFunction(() => window.particles, null, { timeout: 15000 });
  const info = await page.evaluate((cfg) => window.particles.setup({ ...cfg, pixelRatio: 1 }), pageCfg);
  const duration = Number(pageCfg.duration ?? 6);
  console.log(`source ${info.width}×${info.height} → ${info.particles.toLocaleString()} particles; frame ${width}×${height}`);

  const shoot = (t) => page.evaluate((t) => window.particles.renderAt(t), t)
    .then(() => page.screenshot({ type: 'png', omitBackground: transparent }));

  if (ext === '.png' || ext === '.jpg' || ext === '.jpeg') {
    const intro = Number(pageCfg.intro ?? 1.5);
    const at = opts.at ?? Math.min(intro * 1.5 + 1.2, duration - Number(pageCfg.outro ?? 1));
    await page.evaluate((t) => window.particles.renderAt(t), at);
    await page.screenshot({ path: out, type: ext === '.png' ? 'png' : 'jpeg', quality: ext === '.png' ? undefined : 95, omitBackground: transparent });
    console.log(`wrote ${out} (t=${at}s)`);
  } else {
    const frames = Math.ceil(duration * opts.fps);
    let ff = null;
    if (ext === '/') await mkdir(out, { recursive: true });
    else ff = startFfmpeg(ext, out, { fps: opts.fps, crf: opts.crf, transparent, width });
    const t0 = Date.now();
    for (let i = 0; i < frames; i++) {
      const png = await shoot(i / opts.fps);
      if (ff) { if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once('drain', r)); }
      else await writeFile(join(out, `frame-${String(i).padStart(5, '0')}.png`), png);
      if (i % opts.fps === 0) process.stdout.write(`\rframe ${i + 1}/${frames}`);
    }
    process.stdout.write(`\rframe ${frames}/${frames} in ${((Date.now() - t0) / 1000).toFixed(1)}s\n`);
    if (ff) {
      ff.stdin.end();
      const code = await new Promise((r) => ff.on('close', r));
      if (code !== 0) throw new Error(`ffmpeg exited ${code}:\n${ff.log.slice(-2000)}`);
    }
    console.log(`wrote ${out}`);
  }
  if (errors.length) console.warn(`page errors:\n  ${errors.join('\n  ')}`);
} finally {
  await browser.close();
  server.close();
}

function startFfmpeg(ext, out, { fps, crf, transparent, width }) {
  const input = ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-'];
  const enc = {
    '.mp4': ['-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-movflags', '+faststart'],
    '.webm': ['-c:v', 'libvpx-vp9', '-crf', String(crf + 14), '-b:v', '0', '-pix_fmt', transparent ? 'yuva420p' : 'yuv420p'],
    '.mov': transparent ? ['-c:v', 'prores_ks', '-profile:v', '4444', '-pix_fmt', 'yuva444p10le'] : ['-c:v', 'prores_ks', '-profile:v', '3', '-pix_fmt', 'yuv422p10le'],
    '.gif': ['-filter_complex', `[0:v]scale=${Math.min(width, 720)}:-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=3`, '-loop', '0'],
  }[ext];
  if (!enc) throw new Error(`Unsupported output: ${ext} (use .mp4 .webm .mov .gif .png .jpg .html or a folder/)`);
  const ff = spawn('ffmpeg', [...input, ...enc, out], { stdio: ['pipe', 'ignore', 'pipe'] });
  ff.log = '';
  ff.stderr.on('data', (d) => { ff.log += d; });
  return ff;
}

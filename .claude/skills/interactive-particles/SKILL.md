---
name: interactive-particles
description: "Turn an image or a line of text into a three.js particle field — the Codrops 'Interactive Particles' look (Bruno Imbrizi, 2019): one glowing dot per bright pixel, breathing with noise, swirled by a pointer trail, assembling from and blowing away into scatter. Renders stills (PNG/JPG, transparent too), videos (MP4, WebM, ProRes MOV, GIF, PNG sequence) and self-contained interactive HTML pages. Use when asked for particle images/videos, 'image made of particles', 'dissolve into dots', 'Codrops particles', a particle title card or logo reveal, or an interactive particle portrait."
---

# Interactive particles

One command renders everything:

```bash
node .claude/skills/interactive-particles/scripts/render.mjs --image photo.jpg --out clip.mp4
```

The engine is `assets/particles.html` (three.js, one instanced quad per kept pixel). `scripts/render.mjs` serves it locally, drives it frame by frame in headless Chromium (Playwright) and pipes the frames to ffmpeg. Time is a pure input — every uniform and the pointer trail are functions of `t` — so stills are reproducible and videos never drop frames. It renders at roughly real time (a 7 s 720p clip takes ~7 s).

**First run:** if it says three.js is not installed, run `npm install --prefix .claude/skills/interactive-particles` (pins three 0.186.1 and Playwright 1.59.1, whose Chromium is already cached on this machine). ffmpeg comes from Homebrew.

For how the effect works and what each knob does to the look, read `references/technique.md` before tuning anything beyond the defaults.

## Outputs — chosen by the `--out` extension

| `--out` | What you get |
|---|---|
| `x.png` / `x.jpg` | one frame at `--at SECONDS` (default: just after the image settles and the pointer has passed) |
| `x.mp4` | H.264, yuv420p, `--crf 16`; sizes rounded to even |
| `x.webm` | VP9; with `--bg transparent` it keeps alpha |
| `x.mov` | ProRes 422 HQ, or ProRes 4444 with alpha when `--bg transparent` (for editors / compositing) |
| `x.gif` | palette GIF, capped at 720 px wide — keep it short (≤ 4 s, `--fps 20`) |
| `dir/` | numbered PNG sequence |
| `x.html` | single-file interactive page: image inlined as data URL, three.js from jsDelivr; move the pointer to swirl, click to blow it away and rebuild |
| `--serve [--port N]` | same interactive page live on `http://127.0.0.1:N/` — open it with the Browser pane (`preview_start` with the url) to tune by eye |

## The clip's timeline

`0 → intro` the particles assemble from scatter (size grows, scatter shrinks, depth settles over `intro × 1.5`). Then the image rests and breathes while the **pointer** sweeps it. The last `outro` seconds blow it away (scatter out, depth punches toward the camera, size → 0). So a clip starts and ends on the background colour and loops cleanly. `--intro 0` starts assembled; `--outro 0` ends held.

Pointer: `auto` (default) makes eased left↔right passes, one every `--sweep` seconds, on a slow vertical wave — the "mouse passing over" of the demo. `none` leaves the image still (best for clean stills and posters). Or pass a JSON file of keyframes for a choreographed pass:

```json
[{"t": 1.6, "x": -0.1, "y": 0.4}, {"t": 3.2, "x": 1.1, "y": 0.6}, {"t": 3.3, "up": true}]
```

`x`, `y` are in the source's 0–1 space, `y` down; points are linearly interpolated; `{"up": true}` lifts the pointer. The trail is simulated at 60 Hz whatever `--fps` is, so motion speed is the same at 24 or 60 fps.

## Options

| Flag | Default | Effect |
|---|---|---|
| `--image FILE` / `--text "…"` | — | source; text uses `\n` for new lines, white on black, `--font "700 220px Georgia, serif"` (any CSS font shorthand with a system family), `--font-file F.ttf` to use a real font file |
| `--width --height --fps --duration` | 1080 1080 30 6 | frame and clip |
| `--grid` | 320 | particles along the source's longest side. 320 = the demo. 480–640 for text or big frames; count grows with the square (watch the `particles` line in the log; stay under ~300k) |
| `--threshold` | 34 | 0–255 luminance cut; raise it to drop murky backgrounds, lower it to keep shadows |
| `--invert` | off | keep dark pixels (dark subject on light ground); brightness, size and colour invert with it |
| `--color` | `grey` | `grey` (the demo), `source` (the photo's own colours), `silver` (`#5f6672,#f5f7fa` ramp), `#hex` (black→hex by brightness), `#from,#to` (any ramp) |
| `--bg` | `#0a0a0a` | any CSS colour or `transparent` (PNG/WebM/MOV) |
| `--fit` | 0.85 | share of the frame the source fills (contain) |
| `--size --random --depth` | 1 2 4 | dot size, xy scatter, z wobble at rest. `--random 0 --depth 0` = crisp halftone |
| `--touch-strength --touch-radius --touch-life` | 20 0.15 2 | how far, how wide and how long the pointer disturbs |
| `--additive` | off | additive blending — glow where dots pile up; good with a colour on black |
| `--dolly` | 0 | camera push-in across the clip (0.1 = 10 % closer by the end) |
| `--seed` | 1 | angles and the auto pointer's path |
| `--config cfg.json` | — | any of the above as JSON keys (camelCase); flags override it |

## Getting a good source

The effect reads **brightness**: bright pixels become big bright dots, dark ones vanish. So:

- Best: a subject lit against a dark or black background (the demo's portraits are exactly that). Photos with busy or bright backgrounds turn into a rectangle of noise — cut the subject out first, or darken the background, or try `--invert` if the subject is the dark part.
- Mid-tones matter: a flat, low-contrast photo gives a uniform grey field. Boost contrast before rendering.
- Logos and text: white on black, or use `--text`. Increase `--grid` so thin strokes survive.
- Look at a still (`--out test.png`) before rendering a video, and tune `--threshold` and `--grid` on stills — it takes a second.

## Workflow

1. Render a still with defaults and look at it (Read the PNG).
2. Tune threshold / grid / colour on stills; try `--pointer none` and `--at` to inspect the rest state, `--at` at mid-sweep to see the swirl.
3. Render the video. To check it, pull frames with `ffmpeg -ss T -i clip.mp4 -frames:v 1 f.png` at intro, rest and outro, and look at them.
4. For an interactive piece, `--serve` and open the URL in the Browser pane, or export `--out page.html`.

## In this project

House look: `--bg '#0a0a0a'`, `--color silver` (the Hombre Gris is silver — plata, argentum — never steel), the violet `#7D5BDE` only as an accent (`--color '#7D5BDE' --additive`). Write ¡BASTA! with both exclamation marks in any `--text`.

A video or still from here can go anywhere. A *live* particle scene inside a bitácora crónica cannot be this standalone page: crónicas embed three.js only through the closed scene registry of ADR 0011 (`v2/docs/adr/0011-three-js-en-escenas-de-cronica.md`, `v2/apps/web/src/components/escenas/registro.ts`). To make one, port the shaders and `TouchTrail` from `assets/particles.html` into a registered escena.

# How the effect works

After Bruno Imbrizi, "Interactive Particles with Three.js", Codrops, 17 Jan 2019
(demo source: github.com/brunoimbrizi/interactive-particles). The engine in
`assets/particles.html` is a rewrite of that technique with a deterministic clock and a
few extra controls. The demo repository has no license, so this one is reimplemented
rather than copied.

## 1. Pixels → instances

The source is drawn to a small canvas (`grid` px on its longest side; the demo used
320×180 images). Every pixel whose luminance clears `threshold` becomes one particle
(the demo's first sample keeps 14,832 of its 57,600 pixels).
Dropping dark pixels is what makes a portrait on black read as a cloud with a shape,
not a lit rectangle.

The geometry is an `InstancedBufferGeometry`: a single quad (4 vertices, 2 triangles)
shared by every particle, plus three per-instance attributes:

- `offset` — the pixel's x, y in grid units (y flipped so row 0 is the bottom, matching uv)
- `pindex` — the pixel's index, the seed for every per-particle random
- `angle` — a random direction in [0, π), the way this particle is pushed by the pointer

One draw call for the whole field; everything else happens on the GPU.

## 2. Vertex shader — where each dot goes and how big it is

```
p      = offset
p.xy  += ((hash(pindex), hash(x + pindex)) − 0.5) × uRandom     // static scatter
rz     = hash(pindex) + simplex(pindex·0.1, t·0.1)                // per-dot depth signal, slowly drifting
p.z   += rz × hash(pindex) × 2 × uDepth                           // depth wobble → parallax, "breathing"
p.xy  −= textureSize / 2                                          // centre
touch  = touchTexture(uv).r × uTouchStrength × rz
p     += (cos angle · touch, sin angle · touch, touch)            // pointer pushes out and toward camera
size   = (simplex(t, pindex)·0.5 + 2) × max(lum, 0.2) × uSize     // twinkle; bright pixels = big dots
```

The quad is expanded in view space (after `modelViewMatrix`), so dots always face the
camera. `uSpacing` (the object's scale) keeps dot size proportional to grid spacing, so
`--grid` changes density without turning the image into blobs or dust. Depth and touch
strength are scaled by `grid / 320` so they read the same on screen at any density.

## 3. Fragment shader — the dot

A soft disc: alpha = `smoothstep(0, 0.3, 0.5 − distance(uv, centre))`. Colour is the
pixel's luminance (the demo's grey), mapped through a two-colour ramp, or the pixel's
own colour (`--color source`). Depth test is off and blending is normal (or additive),
so overlapping dots accumulate softly.

## 4. Touch texture — the pointer trail

A 64×64 canvas, cleared to black each step. Every pointer sample becomes a trail point
with an age and a **force** = min(distance moved since last sample² × 10000, 1) — a still
pointer does nothing; a quick one pushes hard. Each point is drawn as a radial gradient
(white at 20 % alpha → transparent), radius = `touchRadius × size × intensity × force`,
where intensity eases in over the first 30 % of its life and out over the rest
(`touchLife`, 2 s = the demo's 120 frames). Overlapping points add up. The canvas is the
`uTouch` texture; the vertex shader reads its red channel at the particle's uv.

The demo stepped this once per animation frame (so its timing depended on refresh
rate). Here it is stepped at a fixed 60 Hz up to the requested `t`, replayed from zero
when seeking backwards — so a frame at t = 3.2 s always looks the same.

## 5. Show / hide

The demo tweened three uniforms with GSAP: show = size 0.5→1.5, scatter →2, depth 40→4
(over 1.5× the time); hide = scatter →5, depth →−20 (ease-in), size →0. Here those are
closed-form functions of `t` (`timeline()`), with ease-out-quad standing in for GSAP's
default ease. Scatter starts at 6 rather than the demo's first-load 1, so the intro
reads as particles gathering.

## Knobs → looks

| Want | Do |
|---|---|
| The demo exactly | defaults, a 320×180 dark-ground portrait, `--width 1280 --height 720` |
| Crisp halftone print | `--random 0 --depth 0 --pointer none`, higher `--grid` |
| Dreamy, deep | `--depth 12 --random 4 --dolly 0.1` |
| Neon | `--color '#7D5BDE' --additive` on black |
| Sharper silhouette | raise `--threshold` (60–90) |
| Big violent swirl | `--touch-strength 40 --touch-radius 0.25 --sweep 1.5` |
| Lingering trail | `--touch-life 4` |

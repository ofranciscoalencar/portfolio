// kit.js — small, deterministic motion toolkit for renderAt(t) films (copied into each film by novo-filme.mjs).
// Everything is a pure function of its inputs: no Date, no Math.random, no requestAnimationFrame state.

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, u) => a + (b - a) * u;
export const inv = (a, b, x) => clamp((x - a) / (b - a));          // 0..1 progress of x through [a, b]
export const remap = (x, a, b, c, d, ease = (u) => u) => lerp(c, d, ease(inv(a, b, x)));

// ---- cubic-bezier easing, CSS-exact (Newton + bisection), cached by control points
const BZ = new Map();
export function bezier(x1, y1, x2, y2) {
  const key = `${x1},${y1},${x2},${y2}`;
  if (BZ.has(key)) return BZ.get(key);
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const X = (s) => ((ax * s + bx) * s + cx) * s, Y = (s) => ((ay * s + by) * s + cy) * s, dX = (s) => (3 * ax * s + 2 * bx) * s + cx;
  const f = (u) => {
    if (u <= 0) return 0; if (u >= 1) return 1;
    let s = u;
    for (let i = 0; i < 8; i++) { const e = X(s) - u, d = dX(s); if (Math.abs(e) < 1e-6) return Y(s); if (Math.abs(d) < 1e-6) break; s -= e / d; }
    let lo = 0, hi = 1; s = u;
    while (hi - lo > 1e-6) { if (X(s) < u) lo = s; else hi = s; s = (lo + hi) / 2; }
    return Y(s);
  };
  BZ.set(key, f);
  return f;
}
// The style vocabulary (references/easing-e-timing.md). Name the curve after the personality you want.
export const E = {
  linear: (u) => u,
  elastic: bezier(0.34, 1.56, 0.64, 1),      // flat-vector overshoot
  luxury: bezier(0.65, 0, 0.35, 1),          // line art, slow into corners
  morph: bezier(0.7, 0, 0.3, 1),             // fastest mid-way
  flung: bezier(0.22, 1, 0.36, 1),           // liquid, expo-out
  longTail: bezier(0.05, 0.8, 0.2, 1),       // 3D product: ~80% of travel in the first 20%
  quadInOut: (u) => (u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2),   // Bauhaus: no overshoot
  sine: (u) => -(Math.cos(Math.PI * u) - 1) / 2,                          // aurora/glass breathing
  fastOutSlowIn: bezier(0.05, 0.7, 0.1, 1),  // HUD lock-on, anime camera snap
  outBack: (u, s = 1.70158) => 1 + (s + 1) * (u - 1) ** 3 + s * (u - 1) ** 2,
};

// Damped spring step response (closed form): 0 → 1 with overshoot. zeta < 1 bounces; freq in Hz.
export function spring(t, { freq = 2.2, zeta = 0.35 } = {}) {
  if (t <= 0) return 0;
  const w = 2 * Math.PI * freq;
  if (zeta >= 1) return 1 - Math.exp(-w * t) * (1 + w * t);
  const wd = w * Math.sqrt(1 - zeta * zeta);
  return 1 - Math.exp(-zeta * w * t) * (Math.cos(wd * t) + (zeta * w / wd) * Math.sin(wd * t));
}
// Pop 0 → peak → 1 over `frames` frames (variety captions: peak 1.15, 8 frames; balloons: 1.08, 6 frames).
export function pop(t, t0, fps, { peak = 1.15, frames = 8 } = {}) {
  const u = (t - t0) * fps / frames;
  if (u <= 0) return 0; if (u >= 1) return 1;
  return u < 0.6 ? lerp(0, peak, E.flung(u / 0.6)) : lerp(peak, 1, E.sine((u - 0.6) / 0.4));
}

// ---- exposure ("on 1s / 2s / 3s"): quantise time to the drawing grid. A table of [from, to, n] in seconds.
// stepTime(t, fps, 2) holds each drawing for 2 frames. With a table, fast action can go on 1s, holds on 3s.
export function stepTime(t, fps, n = 2) { const f = Math.floor(t * fps + 1e-6); return (f - (f % n)) / fps; }
export function exposure(t, fps, table) {
  const row = table.find(([a, b]) => t >= a - 1e-9 && t < b - 1e-9) || table[table.length - 1];
  const f0 = Math.round(row[0] * fps), f = Math.floor(t * fps + 1e-6);
  return { t: (f0 + (f - f0) - ((f - f0) % row[2])) / fps, n: row[2], drawing: Math.floor((f - f0) / row[2]) };
}
// boil seed: changes once per drawing, so static linework "breathes" (cycle through `variants` drawings).
export const boilSeed = (t, fps, n = 2, variants = 4) => Math.floor(Math.floor(t * fps + 1e-6) / n) % variants;

// ---- seeded randomness and noise
export function rng(seed = 1) {   // mulberry32
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) >>> 0; let x = a; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
}
export const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export function noise1(x, seed = 0) {   // smooth value noise, -1..1
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return lerp(hash(i + seed * 101), hash(i + 1 + seed * 101), u) * 2 - 1;
}
// Camera shake that decays: amplitude px, frequency Hz, starting at t0 for dur seconds.
export function shake(t, t0, dur, amp = 12, freq = 18, seed = 3) {
  const u = (t - t0) / dur; if (u < 0 || u > 1) return [0, 0];
  const k = amp * (1 - u) ** 2;
  return [k * noise1(t * freq, seed), k * noise1(t * freq, seed + 7)];
}

// ---- choreography helpers
export const stagger = (i, step, t0 = 0) => t0 + i * step;            // i-th element start; step = frames/fps
export const frames = (n, fps) => n / fps;
// Smear: stretch factor along the motion for exactly one frame when speed exceeds a threshold (cel style 1.5–3×).
export function smearAt(x0, x1, fps, { threshold = 40, max = 3 } = {}) {
  const v = Math.abs(x1 - x0);   // px per frame
  return v < threshold ? 1 : Math.min(max, 1 + v / (threshold * 2));
}

// ---- captions (voiceover subtitles burned into the picture)
// lines = out/vo.<lang>.json → .lines [{start, end, text}]. A caption stays 0.3 s after the voice ends.
export function captionAt(t, lines, tail = 0.3) {
  const L = lines || [];
  for (let i = 0; i < L.length; i++) {
    const out = L[i].cap_end ?? Math.min(L[i].end + tail, i + 1 < L.length ? L[i + 1].start - 0.04 : Infinity);
    if (t >= L[i].start && t < out) return L[i];
  }
  return null;
}
// Studio convention for mobile legibility (not a platform rule): text height ≥ 4.5 % of frame height in 16:9,
// ≥ 3 % in 9:16; max 2 lines, ~42 characters per line in 16:9 and ~32 in 9:16 (Netflix pt-BR: 42 chars/line,
// 2 lines, 17 chars/s). Wraps by words; draws a soft plate behind the text for contrast on any background.
export function drawCaption(c, text, W, H, { font = 'Inter, sans-serif', weight = 600, color = '#fff', plate = 'rgba(0,0,0,0.55)', bottom = 0.08 } = {}) {
  if (!text) return;
  const vertical = H > W, size = Math.round(H * (vertical ? 0.03 : 0.045)), maxChars = vertical ? 32 : 42;
  const words = text.split(/\s+/), lines = [''];
  for (const w of words) { const cur = lines[lines.length - 1]; if ((cur + ' ' + w).trim().length > maxChars && cur) lines.push(w); else lines[lines.length - 1] = (cur + ' ' + w).trim(); }
  c.save(); c.font = `${weight} ${size}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  const lh = size * 1.25, y0 = H * (1 - bottom) - (lines.length - 1) * lh;
  lines.forEach((ln, i) => {
    const w = c.measureText(ln).width, y = y0 + i * lh, px = size * 0.45;
    c.fillStyle = plate; c.fillRect(W / 2 - w / 2 - px, y - size * 0.95, w + px * 2, size * 1.25);
    c.fillStyle = color; c.fillText(ln, W / 2, y);
  });
  c.restore();
}

// ---- transparent renders and tracked graphics (anon-video-edit: rastrear.py → this page → render --alpha → compor.py)
// ALPHA is true when render.mjs runs with --alpha: draw no background (the footage goes under it in compor.py).
export const ALPHA = typeof location !== 'undefined' && new URLSearchParams(location.search).get('alpha') === '1';
// track = rastreio.json (fetch it). Returns the point at time t (seconds from the start of the shot) in source pixels,
// linearly interpolated between frames: { x, y, conf, ok }. ok is false before the first frame, after the point was
// lost, or when the match score is below minConf — fade the graphic out instead of letting it jump.
export function trackAt(track, name, t, minConf = 0.5) {
  const F = track.pontos[name].frames, fps = track.fps;
  const i = Math.max(0, Math.min(F.length - 2, Math.floor(t * fps)));
  const a = F[i], b = F[i + 1] || a, u = clamp(t * fps - i);
  if (a[1] == null || b[1] == null) return { x: a[1] ?? b[1] ?? 0, y: a[2] ?? b[2] ?? 0, conf: 0, ok: false };
  const conf = Math.min(a[3], b[3]);
  return { x: lerp(a[1], b[1], u), y: lerp(a[2], b[2], u), conf, ok: conf >= minConf && t >= 0 && t <= F[F.length - 1][0] };
}
// Two tracked points → centre, angle (rad) and scale relative to their distance at t0: pins a graphic that turns or
// grows with the object (a label on a car door, a frame around a face).
export function trackPair(track, a, b, t, t0 = 0) {
  const p = trackAt(track, a, t), q = trackAt(track, b, t), p0 = trackAt(track, a, t0), q0 = trackAt(track, b, t0);
  const d = Math.hypot(q.x - p.x, q.y - p.y), d0 = Math.hypot(q0.x - p0.x, q0.y - p0.y) || 1;
  return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2, angle: Math.atan2(q.y - p.y, q.x - p.x) - Math.atan2(q0.y - p0.y, q0.x - p0.x),
           scale: d / d0, ok: p.ok && q.ok };
}

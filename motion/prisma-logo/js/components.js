// components.js — reusable motion components for renderAt(t) films (Canvas2D). Copied into each film by novo-filme.mjs.
// Every component is a pure function of t: draw(c, t, ...) with an in-time t0 (and out-time t1 when it leaves).
// Style comes from a theme object, ideally the series tokens (serie/tokens.json): { font, fontMono, ink, paper, accent,
// muted, radius }. Sizes are fractions of the frame height H, so 16:9 and 9:16 both work.
import { E, clamp, lerp, inv } from './kit.js';

export const THEME = { font: 'Inter, sans-serif', fontMono: 'IBM Plex Mono, monospace', ink: '#141413', paper: '#faf9f5',
  accent: '#e8452c', muted: '#8a8a85', line: 'rgba(0,0,0,0.12)', radius: 0.012 };
// Load a series theme: const th = { ...THEME, ...(await (await fetch('../serie/tokens.json')).json()).motion };

// progress helpers: in over `dur` s from t0, out over `dur` s ending at t1 (t1 optional)
const pin = (t, t0, dur = 0.45) => E.flung(inv(t0, t0 + dur, t));
const pout = (t, t1, dur = 0.3) => (t1 == null ? 0 : E.quadInOut(inv(t1 - dur, t1, t)));
const vis = (t, t0, t1) => t >= t0 && (t1 == null || t < t1);

function rrect(c, x, y, w, h, r) { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); }

// Title card: big title (lines split by \n) + optional subtitle, rising in line by line (stagger 3 frames at 30 fps).
export function titleCard(c, t, t0, t1, W, H, { title, sub = '', align = 'left', x = 0.08, y = 0.42, size = 0.085 }, th = THEME) {
  if (!vis(t, t0, t1)) return;
  const lines = String(title).split('\n'), fs = H * size, k = 1 - pout(t, t1);
  c.save(); c.textAlign = align; c.textBaseline = 'alphabetic';
  lines.forEach((ln, i) => {
    const p = pin(t, t0 + i * 0.1, 0.55);
    c.globalAlpha = p * k; c.fillStyle = th.ink; c.font = `800 ${fs}px ${th.font}`;
    c.fillText(ln, W * (align === 'center' ? 0.5 : x), H * y + i * fs * 1.02 + (1 - p) * fs * 0.35);
  });
  if (sub) {
    const p = pin(t, t0 + lines.length * 0.1 + 0.15, 0.5);
    c.globalAlpha = p * k; c.fillStyle = th.muted; c.font = `500 ${fs * 0.32}px ${th.fontMono}`;
    c.fillText(sub, W * (align === 'center' ? 0.5 : x), H * y + lines.length * fs * 1.02 + fs * 0.25 + (1 - p) * 8);
  }
  c.restore();
}

// Lower third: name + role on a plate that wipes in from the left.
export function lowerThird(c, t, t0, t1, W, H, { name, role = '', x = 0.06, y = 0.8 }, th = THEME) {
  if (!vis(t, t0, t1)) return;
  const p = pin(t, t0, 0.5), k = 1 - pout(t, t1), fs = H * 0.038;
  c.save(); c.font = `700 ${fs}px ${th.font}`;
  const w = Math.max(c.measureText(name).width, (c.font = `500 ${fs * 0.62}px ${th.fontMono}`, c.measureText(role).width)) + fs * 1.4;
  c.globalAlpha = k; c.fillStyle = th.paper; rrect(c, W * x, H * y, w * p, fs * 2.3, H * th.radius); c.fill();
  c.strokeStyle = th.line || 'rgba(0,0,0,0.12)'; c.lineWidth = Math.max(1, H * 0.001); c.stroke();
  c.fillStyle = th.accent; c.fillRect(W * x, H * y, fs * 0.18, fs * 2.3);
  c.save(); c.beginPath(); c.rect(W * x, H * y, w * p, fs * 2.3); c.clip();
  c.fillStyle = th.ink; c.font = `700 ${fs}px ${th.font}`; c.fillText(name, W * x + fs * 0.7, H * y + fs * 1.1);
  c.fillStyle = th.muted; c.font = `500 ${fs * 0.62}px ${th.fontMono}`; c.fillText(role, W * x + fs * 0.7, H * y + fs * 1.85);
  c.restore(); c.restore();
}

// Callout: a leader line drawn from a point on the image to a label (draw-on, then label fades up).
export function callout(c, t, t0, t1, W, H, { x, y, tx, ty, text }, th = THEME) {
  if (!vis(t, t0, t1)) return;
  const p = E.luxury(inv(t0, t0 + 0.5, t)), q = pin(t, t0 + 0.35, 0.4), k = 1 - pout(t, t1), fs = H * 0.026;
  const X = x * W, Y = y * H, TX = tx * W, TY = ty * H;
  c.save(); c.globalAlpha = k; c.strokeStyle = th.ink; c.lineWidth = Math.max(1.5, H * 0.0018);
  c.beginPath(); c.arc(X, Y, H * 0.006, 0, Math.PI * 2); c.fillStyle = th.accent; c.fill();
  c.beginPath(); c.moveTo(X, Y); c.lineTo(lerp(X, TX, p), lerp(Y, TY, p)); c.stroke();
  c.globalAlpha = q * k; c.fillStyle = th.ink; c.font = `600 ${fs}px ${th.font}`; c.textBaseline = 'middle';
  c.textAlign = TX >= X ? 'left' : 'right'; c.fillText(text, TX + (TX >= X ? 1 : -1) * fs * 0.5, TY);
  c.restore();
}

// Counter: the number at time t rolling from `from` to `to` (ease out), formatted for the language.
export function counter(t, t0, t1, from, to, { decimals = 0, lang = 'pt', prefix = '', suffix = '' } = {}) {
  const v = lerp(from, to, E.flung(inv(t0, t1, t)));
  return prefix + v.toLocaleString(lang === 'pt' ? 'pt-BR' : lang, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
}

// Legend (maps, charts): items [{ color, label }]; `active` index highlights one row (others dim).
export function legend(c, t, t0, W, H, { items, x = 0.78, y = 0.62, title = '', active = -1, t1 = null }, th = THEME) {
  if (!vis(t, t0, t1)) return;
  const fs = H * 0.022, rowH = fs * 1.7, w = W * 0.18, h = rowH * items.length + (title ? rowH : 0) + fs;
  const p = pin(t, t0, 0.4) * (1 - pout(t, t1));
  c.save(); c.globalAlpha = p; c.fillStyle = th.paper; rrect(c, W * x, H * y, w, h, H * th.radius); c.fill();
  c.strokeStyle = th.line || 'rgba(0,0,0,0.12)'; c.lineWidth = Math.max(1, H * 0.001); c.stroke();   // edge: plate reads on any background
  let yy = H * y + fs * 0.6;
  if (title) { c.fillStyle = th.muted; c.font = `600 ${fs * 0.8}px ${th.fontMono}`; c.fillText(title, W * x + fs, yy + fs * 0.8); yy += rowH; }
  items.forEach((it, i) => {
    const rp = pin(t, t0 + 0.08 * i, 0.3), on = active < 0 || active === i;
    c.globalAlpha = p * rp * (on ? 1 : 0.35);
    c.fillStyle = it.color; c.fillRect(W * x + fs, yy + fs * 0.2, fs, fs);
    c.fillStyle = th.ink; c.font = `${on && active >= 0 ? 700 : 500} ${fs}px ${th.font}`; c.fillText(it.label, W * x + fs * 2.6, yy + fs * 1.05);
    yy += rowH;
  });
  c.restore();
}

// End card: brand line + optional call to action, centred; holds with a slow 1.5 % breathing scale (living end frame).
export function endCard(c, t, t0, W, H, { line, cta = '', drawMark = null }, th = THEME) {
  if (t < t0) return;
  const p = pin(t, t0, 0.6), breathe = 1 + 0.015 * Math.sin((t - t0) * 1.3), fs = H * 0.06;
  c.save(); c.translate(W / 2, H / 2); c.scale(breathe, breathe); c.globalAlpha = p; c.textAlign = 'center';
  if (drawMark) drawMark(c, t, -H * 0.14, H * 0.12);          // your logo: (c, t, centerY, size)
  c.fillStyle = th.ink; c.font = `800 ${fs}px ${th.font}`; c.fillText(line, 0, H * 0.05 + (1 - p) * fs * 0.3);
  if (cta) { c.globalAlpha = pin(t, t0 + 0.3, 0.5); c.fillStyle = th.accent; c.font = `600 ${fs * 0.42}px ${th.fontMono}`; c.fillText(cta, 0, H * 0.12); }
  c.restore();
}

// Series badge ("LAB 04", "EP 02"): small numbered tag that sits top-left the whole film.
export function badge(c, t, W, H, { text }, th = THEME) {
  const fs = H * 0.022, p = pin(t, 0.15, 0.4);
  c.save(); c.globalAlpha = p; c.font = `600 ${fs}px ${th.fontMono}`;
  const w = c.measureText(text).width + fs * 1.2;
  c.fillStyle = th.ink; rrect(c, W * 0.04, H * 0.05, w, fs * 1.8, fs * 0.3); c.fill();
  c.fillStyle = th.paper; c.fillText(text, W * 0.04 + fs * 0.6, H * 0.05 + fs * 1.25); c.restore();
}

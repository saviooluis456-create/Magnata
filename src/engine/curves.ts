import type { CurvePt, Curves } from '../model/types';

/** Monotone cubic (Fritsch–Carlson) interpolation through sorted points. */
export function monotone(pts: CurvePt[]): (x: number) => number {
  const p = [...pts].sort((a, b) => a.x - b.x);
  const n = p.length;
  if (n === 0) return (x) => x;
  if (n === 1) return () => p[0].y;
  const dx: number[] = [], m: number[] = [];
  for (let i = 0; i < n - 1; i++) { dx.push(Math.max(1e-6, p[i + 1].x - p[i].x)); m.push((p[i + 1].y - p[i].y) / dx[i]); }
  const t: number[] = [m[0]];
  for (let i = 1; i < n - 1; i++) t.push(m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2);
  t.push(m[n - 2]);
  for (let i = 0; i < n - 1; i++) {
    if (m[i] === 0) { t[i] = 0; t[i + 1] = 0; continue; }
    const a = t[i] / m[i], b = t[i + 1] / m[i], h = a * a + b * b;
    if (h > 9) { const k = 3 / Math.sqrt(h); t[i] = k * a * m[i]; t[i + 1] = k * b * m[i]; }
  }
  return (x: number) => {
    if (x <= p[0].x) return p[0].y;
    if (x >= p[n - 1].x) return p[n - 1].y;
    let i = 0;
    while (i < n - 2 && x > p[i + 1].x) i++;
    const h = dx[i], s = (x - p[i].x) / h, s2 = s * s, s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * p[i].y + (s3 - 2 * s2 + s) * h * t[i] + (-2 * s3 + 3 * s2) * p[i + 1].y + (s3 - s2) * h * t[i + 1];
  };
}

/** Periodic curve over hue (0..1). Empty = flat 0.5 (neutral). */
export function periodic(pts: CurvePt[]): (x: number) => number {
  if (!pts.length) return () => 0.5;
  const s = [...pts].sort((a, b) => a.x - b.x);
  const ext = [...s.map((q) => ({ x: q.x - 1, y: q.y })), ...s, ...s.map((q) => ({ x: q.x + 1, y: q.y }))];
  const f = monotone(ext);
  return (x) => f(((x % 1) + 1) % 1);
}

export const isIdentity = (c: Curves | null | undefined): boolean => {
  if (!c) return true;
  const lin = (a: CurvePt[]) => a.every((q) => Math.abs(q.x - q.y) < 1e-3);
  const flat = (a: CurvePt[]) => a.every((q) => Math.abs(q.y - 0.5) < 1e-3);
  return lin(c.master) && lin(c.r) && lin(c.g) && lin(c.b) && flat(c.hueSat) && flat(c.hueHue) && flat(c.hueLum) && flat(c.lumSat);
};

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

/** 256x2 RGBA texture data: row 0 = per channel tone curves (after master), row 1 = hueSat, hueHue, hueLum, lumSat. */
export function curvesTexture(c: Curves): Uint8Array {
  const out = new Uint8Array(256 * 2 * 4);
  const M = monotone(c.master), R = monotone(c.r), G = monotone(c.g), B = monotone(c.b);
  const HS = periodic(c.hueSat), HH = periodic(c.hueHue), HL = periodic(c.hueLum);
  const LS = c.lumSat.length ? monotone(c.lumSat) : () => 0.5;
  for (let i = 0; i < 256; i++) {
    const x = i / 255;
    const m = clamp01(M(x));
    out[i * 4] = Math.round(clamp01(R(m)) * 255);
    out[i * 4 + 1] = Math.round(clamp01(G(m)) * 255);
    out[i * 4 + 2] = Math.round(clamp01(B(m)) * 255);
    out[i * 4 + 3] = 255;
    const j = (256 + i) * 4;
    out[j] = Math.round(clamp01(HS(x)) * 255);
    out[j + 1] = Math.round(clamp01(HH(x)) * 255);
    out[j + 2] = Math.round(clamp01(HL(x)) * 255);
    out[j + 3] = Math.round(clamp01(LS(x)) * 255);
  }
  return out;
}

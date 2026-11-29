// Primitives de dessin partagées
export const makeCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w | 0); c.height = Math.max(1, h | 0); return c; };
export const R = (g, x, y, w, h, color) => { g.fillStyle = color; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
export const poly = (g, pts, color) => {
  g.fillStyle = color; g.beginPath(); g.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
  g.closePath(); g.fill();
};
export const glow = (g, x, y, r, rgb, a) => {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
};

export const reducedMotion = !!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function rouage(g, x, y, r, angle, color) {
  g.save(); g.translate(x, y); g.rotate(angle);
  g.fillStyle = color;
  const teeth = Math.max(8, Math.round(r / 5));
  for (let i = 0; i < teeth; i++) { g.rotate((Math.PI * 2) / teeth); g.fillRect(-r * 0.11, -r * 1.16, r * 0.22, r * 0.26); }
  g.beginPath(); g.arc(0, 0, r, 0, 7); g.arc(0, 0, r * 0.68, 0, 7, true); g.fill();
  for (let i = 0; i < 3; i++) { g.rotate(Math.PI / 3); g.fillRect(-r * 0.07, -r * 0.75, r * 0.14, r * 1.5); }
  g.beginPath(); g.arc(0, 0, r * 0.18, 0, 7); g.fill();
  g.restore();
}

// Le château de Valombre, peint par le code (écran titre et horizon des remparts)
import { rng } from '../../moteur/outils.js';
import { R, poly } from '../../moteur/dessin.js';

// Tour gothique : fût, créneaux, flèche et fenêtres éclairées
function tower(g, rnd, x, base, w, h, tone, lit) {
  x = Math.round(x); w = Math.round(w);
  const top = Math.round(base - h);
  R(g, x, top, w, h, tone.body);
  R(g, x + w * 0.62, top, w * 0.38, h, tone.shade);
  R(g, x, top, 1, h, tone.edge);
  R(g, x - 2, top, w + 4, 3, tone.edge);
  for (let i = x - 2; i < x + w + 1; i += 5) R(g, i, top - 3, 3, 3, tone.body);
  const spire = w * (1.3 + rnd() * 1.1);
  poly(g, [x - 1, top - 2, x + w / 2, top - spire, x + w + 1, top - 2], tone.roof);
  poly(g, [x + w / 2, top - spire, x + w + 1, top - 2, x + w * 0.62, top - 2], tone.shade);
  g.strokeStyle = tone.edge; g.lineWidth = 1; g.beginPath(); g.moveTo(x - 1, top - 2); g.lineTo(x + w / 2, top - spire); g.stroke();
  R(g, x + w / 2, top - spire - 6, 1, 7, tone.edge);
  if (w > 14) {
    for (const px of [x - 3, x + w - 1]) {
      R(g, px, top - 8, 4, 22, tone.body);
      poly(g, [px, top - 8, px + 2, top - 20, px + 4, top - 8], tone.roof);
    }
  }
  for (let yy = top + 7; yy < base - 10; yy += 13) {
    R(g, x, yy + 9, w, 1, tone.shade);
    for (let xx = x + 3; xx < x + w - 3; xx += 6) {
      const r = rnd();
      if (r < lit) { R(g, xx, yy + 1, 2, 5, r < lit * 0.5 ? '#ffd27a' : '#c98a3c'); R(g, xx, yy, 1, 1, '#ffd27a'); }
      else if (r < lit + 0.35) R(g, xx, yy + 1, 2, 5, tone.hole);
    }
  }
}

// Le château de Valombre sur son piton
export function paintCastle(g, cx, base, s, tone, lit, seed = 11) {
  const rnd = rng(seed);
  g.save(); g.translate(cx, base); g.scale(s, s);
  // piton rocheux
  const rock = [-150, 190, -128, 90, -104, 55, -88, 12, -60, -4, 40, -12, 92, 6, 130, 70, 175, 190];
  poly(g, rock, tone.rock);
  for (let i = 0; i < 260; i++) {
    const yy = rnd() * 180, half = 70 + yy * 0.55, xx = (rnd() * 2 - 1) * half;
    R(g, xx, yy, 2 + rnd() * 9, 1 + rnd() * 3, rnd() < 0.5 ? tone.shade : tone.edge);
  }
  for (let i = 0; i < 70; i++) {   // arêtes verticales de la falaise
    const xx = rnd() * 220 - 110, yy = 18 + rnd() * 110;
    poly(g, [xx, yy, xx + 2 + rnd() * 5, yy + 14 + rnd() * 45, xx - 3 - rnd() * 5, yy + 20 + rnd() * 45], rnd() < 0.6 ? tone.shade : tone.body);
  }
  // viaduc qui relie le château à la montagne
  R(g, -178, 12, 92, 6, tone.body); R(g, -178, 12, 92, 1, tone.edge);
  for (let x = -176; x < -92; x += 21) { R(g, x, 18, 5, 90, tone.body); R(g, x, 18, 1, 90, tone.edge); g.strokeStyle = tone.body; g.lineWidth = 4; g.beginPath(); g.arc(x + 13, 32, 10, Math.PI, 0); g.stroke(); }
  const parts = [
    [-58, -34, 9, 118], [-22, -88, 10, 150], [16, -96, 9, 160], [48, -44, 8, 128], [76, -6, 9, 100],
    [-42, -60, 22, 150], [26, -50, 20, 185], [-8, -70, 30, 205], [-72, -20, 18, 105], [58, -22, 24, 118],
    [-92, 8, 14, 62], [90, 8, 15, 84], [-28, -8, 56, 98], [-60, 4, 32, 60], [28, 2, 38, 66], [4, -20, 16, 232],
  ];
  for (const [x, y, w, h] of parts) tower(g, rnd, x, y, w, h, tone, lit);
  for (let x = -66; x < 70; x += 11) {   // pinacles
    const y = -8 + rnd() * 18, hh = 16 + rnd() * 26;
    R(g, x, y - hh * 0.45, 3, hh * 0.45 + 8, tone.body); poly(g, [x - 1, y - hh * 0.45, x + 1.5, y - hh, x + 4, y - hh * 0.45], tone.roof); R(g, x, y - hh * 0.45, 1, hh * 0.45, tone.edge);
  }
  // grandes verrières
  for (let i = 0; i < 5; i++) { const x = -24 + i * 10; R(g, x, -44, 4, 22, '#e5a24d'); poly(g, [x, -44, x + 2, -50, x + 4, -44], '#e5a24d'); }
  // remparts et arcades
  R(g, -100, 6, 200, 26, tone.body); R(g, -100, 6, 200, 2, tone.edge);
  for (let x = -100; x < 100; x += 8) R(g, x, 2, 4, 5, tone.body);
  for (let x = -92; x < 92; x += 17) { R(g, x, 18, 8, 14, tone.hole); poly(g, [x, 18, x + 4, 12, x + 8, 18], tone.hole); }
  g.restore();
}

export const TONE_TITLE = { body: '#212b3a', shade: '#151d2a', edge: '#52627a', roof: '#101723', hole: '#0b101a', rock: '#192130' };
export const TONE_FAR = { body: '#111b27', shade: '#0d151f', edge: '#25384a', roof: '#0b111a', hole: '#090f17', rock: '#101924' };

export function paintClouds(g, rnd, w, y0, y1, count, color) {
  g.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const x = rnd() * w, y = y0 + rnd() * (y1 - y0), r = 8 + rnd() * 34;
    for (let j = 0; j < 7; j++) {
      g.beginPath(); g.ellipse(x + (rnd() - 0.5) * r * 3, y + (rnd() - 0.5) * r * 0.6, r * (0.4 + rnd() * 0.8), r * 0.22 * (0.6 + rnd()), 0, 0, 7); g.fill();
    }
  }
}

import { R, poly, glow } from '../../../moteur/dessin.js';
import { cloche } from '../../cloche-dessin.js';

export function dessinerSonneuse(g, b, t) {
  const stunned = b.state === 'stunned', toll = b.state === 'tell-toll';
  g.save(); g.translate(Math.round(b.x + b.w / 2), Math.round(b.y + b.h)); g.scale(b.face, 1);
  if (!stunned) glow(g, 0, -42, 62, '150,130,230', 0.3);
  const wv = (i) => Math.sin(t * 4 + i) * 4;
  g.translate(0, stunned ? 8 : 0);
  poly(g, [-9, -56, 10, -56, 17, -26, 28 + wv(0), -2, 12, -12, 5, 6 + wv(1), -4, -10, -16, 2 + wv(2), -20, -14, -32 + wv(3), -6, -16, -34], stunned ? '#5a4a58' : '#35274f');
  poly(g, [-9, -56, 0, -56, -6, -12, -20, -14, -16, -34], '#241a38');
  R(g, -7, -53, 15, 4, '#c9b68a'); R(g, -3, -49, 5, 26, '#8a7048');
  R(g, -11, -76, 22, 20, '#1c1428'); R(g, -4, -73, 13, 16, '#e4dccb');
  R(g, -1, -68, 3, stunned ? 1 : 3, '#1a1020'); R(g, 5, -68, 3, stunned ? 1 : 3, '#1a1020'); R(g, 1, -62, 4, 2, '#7a2d3a');
  poly(g, [-11, -76, -8, -88, -3, -78, 1, -92, 5, -78, 10, -87, 11, -76], '#8a7048');
  R(g, 8, -46, 14, 4, '#e4dccb');
  cloche(g, 24, toll ? -68 : -44, 0.75, toll ? Math.sin(t * 16) * 0.5 : 0.1, toll);
  g.restore();
  if (stunned) for (let i = 0; i < 3; i++) { const a = t * 4 + i * 2.1; R(g, b.x + b.w / 2 + Math.cos(a) * 24 - 2, b.y - 4 + Math.sin(a) * 6, 5, 5, '#ffe3a0'); }
}

export function dessinerBalancier(g, a, x, y, pivot, ghost) {
  const px = pivot.x, py = pivot.y;
  g.save(); if (ghost) g.globalAlpha = 0.35;
  g.strokeStyle = '#8a7048'; g.lineWidth = 4; g.beginPath(); g.moveTo(px, py); g.lineTo(x, y); g.stroke();
  g.translate(x, y); g.rotate(-a);
  g.fillStyle = '#c3ced6'; g.beginPath(); g.arc(0, -14, 40, 0.35, Math.PI - 0.35); g.quadraticCurveTo(0, 4, 38, 0); g.fill();
  R(g, -7, -14, 14, 16, '#d3a96a');
  g.restore();
}

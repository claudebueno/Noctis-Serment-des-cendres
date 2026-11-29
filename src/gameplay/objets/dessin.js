// Chandeliers et objets à ramasser
import { R, poly, glow } from '../../moteur/dessin.js';

export function dessinerChandelier(g, x, y, t) {
  R(g, x - 7, y - 3, 14, 3, '#77735a'); R(g, x - 2, y - 24, 4, 21, '#77735a'); R(g, x - 8, y - 26, 16, 3, '#a49a72');
  R(g, x - 3, y - 33, 6, 7, '#d9d2bc');
  const f = Math.sin(t * 11 + x);
  glow(g, x, y - 38, 24, '255,180,90', 0.3);
  poly(g, [x - 3, y - 34, x + f, y - 44, x + 3, y - 34], '#ffc870');
}

export function dessinerObjet(g, k, x, y, t) {
  if (k === 'fragment') return fragment(g, x, y, t);
  const bob = Math.sin(t * 3 + x) * 2.5;
  g.save(); g.translate(x, y + bob);
  const ring = (rgb) => { glow(g, 0, 0, 27, rgb, 0.35); g.strokeStyle = `rgba(${rgb},.55)`; g.lineWidth = 1; g.beginPath(); g.arc(0, 0, 15, 0, 7); g.stroke(); };
  if (k === 'potion') { ring('217,119,122'); R(g, -3, -11, 6, 4, '#c9b68a'); R(g, -2, -7, 4, 3, '#d8dcd8'); R(g, -6, -4, 12, 13, '#d9777a'); R(g, -3, -1, 3, 7, '#f6c0c0'); }
  else if (k === 'relique') { ring('230,200,140'); poly(g, [0, -12, 8, 0, 0, 12, -8, 0], '#e6c98c'); poly(g, [0, -7, 4, 0, 0, 7, -4, 0], '#fff2cc'); }
  else if (k === 'dague') { ring('170,200,215'); g.rotate(0.7); R(g, -2, -11, 4, 15, '#d5e2ea'); R(g, -6, 4, 12, 3, '#b49a6c'); R(g, -2, 7, 4, 5, '#7a5a40'); }
  else if (k === 'coeur') { ring('217,119,122'); R(g, -7, -5, 6, 7, '#e0636a'); R(g, 1, -5, 6, 7, '#e0636a'); R(g, -5, 0, 10, 5, '#e0636a'); R(g, -2, 4, 4, 4, '#e0636a'); }
  else { ring('143,179,173'); poly(g, [0, -9, 6, 2, 0, 8, -6, 2], '#a8dcd2'); }
  g.restore();
}

function fragment(g, x, base, t) {
  const y = base + Math.sin(t * 3 + x) * 3;
  glow(g, x, y, 32, '255,220,140', 0.5);
  g.strokeStyle = 'rgba(230,200,140,.6)'; g.lineWidth = 1; g.beginPath(); g.arc(x, y, 17, t, t + 5); g.stroke();
  poly(g, [x - 4, y - 11, x + 3, y - 11, x + 1, y - 2, x + 7, y + 8, x - 3, y + 11, x - 7, y + 3, x - 2, y - 2], '#f0cf80');
}

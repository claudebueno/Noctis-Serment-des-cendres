// Une cloche de bronze (cloches à frapper, grande cloche de l'aube, Sonneuse)
import { R, poly, glow } from '../moteur/dessin.js';

export function cloche(g, x, y, scale, angle, lit) {
  g.save(); g.translate(x, y); g.scale(scale, scale);
  if (lit) glow(g, 0, 20, 40, '255,215,130', 0.65);
  g.rotate(angle);
  R(g, -2, -4, 4, 8, '#6c747a');
  poly(g, [-6, 4, 6, 4, 11, 14, 12, 26, 17, 33, -17, 33, -12, 26, -11, 14], lit ? '#f0cf80' : '#a97e45');
  poly(g, [-6, 4, -2, 4, -5, 26, -9, 33, -17, 33, -12, 26, -11, 14], '#7c5a32');
  R(g, -18, 31, 36, 4, '#d3a96a'); R(g, -3, 35, 6, 5, '#5b4328');
  g.restore();
}

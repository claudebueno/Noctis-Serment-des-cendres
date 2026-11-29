// Spectre : dérive vers le héros à travers le décor
import { R, poly, glow } from '../../moteur/dessin.js';
export default {
  stats: { w: 28, h: 44, hp: 3, souls: 150 },
  eclats: '#b4d2e0',

  maj(world, e, dt, { dx, dy, dist }) {
    e.face = Math.sign(dx) || 1;
    const near = dist < 320;
    const tx = near ? dx / (dist || 1) * 58 : (e.ox - e.x) * 0.8, ty = near ? dy / (dist || 1) * 48 : (e.oy - e.y) * 0.8;
    e.x += tx * dt; e.y += (ty + Math.sin(world.t * 2.5 + e.seed) * 18) * dt;
  },

  dessiner(g, e, t) {
    g.globalAlpha *= 0.72 + Math.sin(t * 3 + e.seed) * 0.12;
    glow(g, 0, -24, 34, '150,200,230', 0.25);
    const wave = (i) => Math.sin(t * 7 + i * 1.7 + e.seed) * 3;
    poly(g, [-13, -34, -7, -46, 5, -47, 13, -36, 15, -6 + wave(0), 8, -13, 3, -2 + wave(1), -3, -12, -9, -1 + wave(2), -17, -8 + wave(3)], '#b4d2e0');
    R(g, -4, -39, 13, 12, '#1a2638'); R(g, -1, -35, 3, 3, '#e8f8ff'); R(g, 5, -35, 3, 3, '#e8f8ff');
    R(g, 8, -24, 12, 3, '#b4d2e0');
  },
};

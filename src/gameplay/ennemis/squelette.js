// Squelette : patrouille, charge à vue, et lance parfois des os
import { clamp } from '../../moteur/outils.js';
import { R } from '../../moteur/dessin.js';
export default {
  stats: { w: 22, h: 46, hp: 2, souls: 100 },

  maj(world, e, dt, { dx, dy }) {
    const sol = world.niveau.sols.find(({ de, a }) => e.ox >= de && e.ox <= a);
    const sees = Math.abs(dx) < 260 && Math.abs(dy) < 70;
    let v = 0;
    if (sees) { e.face = Math.sign(dx) || 1; v = Math.abs(dx) > 14 ? e.face * 62 : 0; }
    else {
      if (e.x > e.ox + 70) e.face = -1; else if (e.x < e.ox - 70) e.face = 1;
      v = e.face * 34;
    }
    if (e.lanceur && e.cd <= 0 && Math.abs(dx) < 330 && Math.abs(dx) > 90) {
      e.cd = 2.6; e.throwing = 0.35; e.face = Math.sign(dx);
      world.shots.push({ kind: 'os', x: e.x + e.w / 2, y: e.y + 6, vx: clamp(dx * 0.95, -270, 270), vy: -390, g: 850, r: 6 });
    }
    if (e.throwing > 0) v = 0;
    const nx = clamp(e.x + v * dt, sol.de + 2, sol.a - e.w - 2);
    e.moving = Math.abs(nx - e.x) > 0.1; e.x = nx;
  },

  dessiner(g, e, t) {
    const s = Math.sin(t * 9 + e.seed) * (e.moving ? 4 : 0), bone = '#c9cdbf', dim = '#98a39c';
    R(g, -6 - s, -15, 4, 13, dim); R(g, 3 + s, -15, 4, 13, bone); R(g, -8 - s, -3, 7, 3, dim); R(g, 2 + s, -3, 7, 3, bone);
    R(g, -7, -18, 14, 4, bone); R(g, -1, -32, 3, 15, dim);
    for (let y = -31; y < -19; y += 4) R(g, -8, y, 17, 2, bone);
    R(g, -7, -45, 15, 12, bone); R(g, -4, -33, 10, 3, dim);
    R(g, -1, -41, 4, 4, '#14181c'); R(g, 5, -41, 3, 4, '#14181c');
    const raise = e.throwing > 0 ? -12 : 0;
    R(g, 4, -29 + raise, 12, 3, bone);
    R(g, 15, -40 + raise, 3, 36, '#aeb9c4'); R(g, 10, -28 + raise, 12, 3, '#b49a6c');
  },
};

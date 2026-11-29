// Chauve-souris : volette puis plonge sur le héros
import { GROUND, lerp } from '../../moteur/outils.js';
import { R, poly } from '../../moteur/dessin.js';
export default {
  stats: { w: 28, h: 22, hp: 1, souls: 80 },

  maj(world, e, dt, { dx, dy, dist }) {
    if (e.state === 'idle') {
      e.x = lerp(e.x, e.ox + Math.sin(world.t * 1.3 + e.seed) * 45, dt * 2);
      e.y = lerp(e.y, e.oy + Math.sin(world.t * 3 + e.seed) * 12, dt * 3);
      if (e.cd <= 0 && dist < 240) { e.state = 'dive'; e.cd = 1.1; const k = 215 / (dist || 1); e.vx = dx * k; e.vy = dy * k; }
    } else {
      e.x += e.vx * dt; e.y = Math.min(e.y + e.vy * dt, GROUND - e.h - 4);
      e.vy -= 90 * dt;
      if (e.cd <= 0) { e.state = 'idle'; e.cd = 1.5; }
    }
  },

  dessiner(g, e, t) {
    const f = Math.sin(t * 17 + e.seed) * 9;
    for (const d of [-1, 1]) poly(g, [d * 4, -12, d * 18, -19 - f, d * 30, -10 - f * 0.7, d * 21, -10 - f * 0.4, d * 17, -3 - f * 0.3, d * 11, -9, d * 7, -3], '#758a96');
    R(g, -6, -17, 12, 14, '#3d4c58'); R(g, -6, -22, 3, 6, '#3d4c58'); R(g, 3, -22, 3, 6, '#3d4c58');
    R(g, -4, -14, 2, 2, '#ff8a70'); R(g, 2, -14, 2, 2, '#ff8a70');
  },
};

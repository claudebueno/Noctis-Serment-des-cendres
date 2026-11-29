// Gargouille : immobile, crache des boules de feu
import { R, poly, glow } from '../../moteur/dessin.js';
export default {
  stats: { w: 32, h: 46, hp: 3, souls: 200 },
  recul: false,

  maj(world, e, dt, { dx, dist, px, py }) {
    e.face = Math.sign(dx) || 1;
    if (e.charge > 0) {
      e.charge -= dt;
      if (e.charge <= 0) {
        const ox = e.x + e.w / 2 + e.face * 16, oy = e.y + 12, d = Math.hypot(px - ox, py - oy) || 1;
        world.shots.push({ kind: 'feu', x: ox, y: oy, vx: (px - ox) / d * 205, vy: (py - oy) / d * 205, g: 0, r: 7 });
        world.sound('fire'); e.cd = 2.2;
      }
    } else if (e.cd <= 0 && dist < 370) e.charge = 0.6;
  },

  dessiner(g, e) {
    const charge = e.charge > 0;
    R(g, -18, -8, 36, 8, '#4a5560'); R(g, -14, -11, 28, 4, '#5d6a74');
    poly(g, [-7, -34, -26, -52, -22, -30, -26, -20, -9, -21], '#55616d');
    R(g, -11, -34, 22, 24, '#6f7d86'); R(g, -11, -34, 8, 24, '#58656f');
    R(g, -2, -46, 18, 15, '#7b8991'); poly(g, [0, -45, -4, -57, 6, -46], '#8d9ba0'); poly(g, [11, -45, 16, -56, 15, -42], '#8d9ba0');
    R(g, 7, -41, 4, 3, charge ? '#ffd27a' : '#c4545a'); R(g, 9, -35, 9, 3, charge ? '#ff8a3c' : '#2a323a');
    R(g, 5, -16, 12, 5, '#7b8991');
    if (charge) glow(g, 14, -34, 22, '255,140,60', 0.55);
  },
};

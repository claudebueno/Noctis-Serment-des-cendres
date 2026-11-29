// Brasiers : points de reprise. niveau.points : [{ id, x, y, activation, dagues, duree, etiquette }]
//   activation 'toucher' : passer près du brasier ; 'atterrir' : poser le pied sur son palier
import { GROUND } from '../../moteur/outils.js';
import { R, poly, glow } from '../../moteur/dessin.js';

function brasier(g, x, lit, t) {
  R(g, x - 40, GROUND - 28, 80, 7, '#a4a98c'); R(g, x - 33, GROUND - 21, 66, 21, '#5f6f68'); R(g, x - 33, GROUND - 21, 66, 3, '#46554f');
  const f = Math.sin(t * 9 + x) * 3, f2 = Math.sin(t * 13 + x) * 2, k = lit ? 1 : 0.62;
  glow(g, x, GROUND - 50, 46 * k + 8, '240,170,90', lit ? 0.38 : 0.14);
  poly(g, [x - 12, GROUND - 28, x - 9, GROUND - 28 - 22 * k + f2, x + 2 + f, GROUND - 28 - 44 * k, x + 8, GROUND - 28 - 22 * k, x + 11, GROUND - 28], lit ? '#e8a95c' : '#8a7458');
  if (lit) poly(g, [x - 6, GROUND - 28, x + 1 - f2, GROUND - 54, x + 6, GROUND - 28], '#ffe3a0');
}

const atteint = {
  toucher: (p, q) => Math.abs(p.x + p.w / 2 - q.x) < 44 && p.y + p.h > q.y - 80,
  atterrir: (p, q) => p.ground && Math.abs(p.y + p.h - q.y) <= 1,
};

export default {
  textes: ['brasier'],

  declencheurs(world) {
    const p = world.player, points = world.niveau.points;
    for (let i = world.point + 1; i < points.length; i++) {
      const q = points[i];
      if (i <= world.point || !atteint[q.activation](p, q)) continue;
      world.point = i; p.hp = 6; p.daggers = Math.max(p.daggers, q.dagues);
      world.sound('brazier'); world.burst(q.x, q.y - 50, '#ffcf80', 26, 150, -40);
      world.say('brasier', q.duree, q);
      world.signal('atteint', q.id);
      world.emit('point.atteint', q.id);
    }
  },

  dessiner(g, world, scene) {
    world.niveau.points.forEach((q, i) => {
      if (!scene.vu(q.x - 40, q.y, 80)) return;
      g.save(); g.translate(0, q.y - GROUND);
      brasier(g, q.x, world.point >= i, world.t);
      if (q.etiquette) { g.fillStyle = '#d3a96a'; g.font = '14px Lato, sans-serif'; g.textAlign = 'center'; g.fillText(q.etiquette, q.x - 25, GROUND - 86); }
      g.restore();
    });
  },
};

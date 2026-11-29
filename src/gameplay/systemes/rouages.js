// Plateformes mobiles : va-et-vient entre (x1, y1) et (x2, y2).
// niveau.rouages : liste des plateformes ; niveau.horlogeContinue : elles suivent l'horloge du monde.
import { lerp } from '../../moteur/outils.js';

export function figer(world, zone, secondes) {
  for (const m of world.movers) if (m.zone === zone) m.frozen = secondes;
}

export default {
  creer(world) {
    world.movers = world.niveau.rouages.map((m) => ({ ...m, x: m.x1, y: m.y1, dx: 0, dy: 0, clock: m.phase, vu: 0, dir: 1, frozen: 0 }));
  },

  avantHeros(world, dt) {
    for (const m of world.movers) {
      const ecoule = world.niveau.horlogeContinue ? world.t - m.vu : dt;
      m.vu = world.t;
      if (m.frozen > 0) { m.frozen -= dt; m.dx = m.dy = 0; continue; }
      m.clock += ecoule * m.speed * m.dir;
      const k = 0.5 - 0.5 * Math.cos(m.clock), x = lerp(m.x1, m.x2, k), y = lerp(m.y1, m.y2, k);
      m.dx = x - m.x; m.dy = y - m.y; m.x = x; m.y = y;
    }
    // le héros suit la plateforme verticalement (l'horizontale est gérée par son déplacement)
    const p = world.player;
    if (p.ground && p.rider) p.y = p.rider.y - p.h;
  },

  dessiner(g, world, scene) {
    for (const m of world.movers) if (scene.vu(m.x, m.y, m.w)) world.niveau.decor.mobile(g, m, world.t);
  },
};

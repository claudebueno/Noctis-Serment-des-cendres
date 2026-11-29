// Trappes : un palier infranchissable tant que la quête qui l'ouvre n'est pas terminée.
// niveau.portes : [{ id, genre: 'trappe', y }]
import { lacher } from './grappin.js';

export default {
  textes: ['trappeScellee'],

  creer(world) { world.alerteTrappe = 0; },

  apresHeros(world) {
    const p = world.player;
    for (const porte of world.niveau.portes) {
      if (porte.genre !== 'trappe' || world.unlocked.has(porte.id) || p.y >= porte.y + 12 || p.y + p.h <= porte.y) continue;
      p.y = porte.y + 12; p.vy = Math.max(0, p.vy); p.boost = false;
      if (world.swing) lacher(world, false);
      if (world.t >= world.alerteTrappe) { world.alerteTrappe = world.t + 3; world.sound('parade'); world.say('trappeScellee', 2.6); }
    }
  },
};

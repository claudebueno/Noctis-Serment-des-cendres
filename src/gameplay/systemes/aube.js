// La grande cloche : apparaît en récompense, descend, puis se sonne d'un coup de fouet.
// niveau.aube : { id, x, y (palier) }
import { overlap } from '../../moteur/outils.js';
import { R } from '../../moteur/dessin.js';
import { cloche } from '../cloche-dessin.js';

export default {
  textes: ['clocheDescend', 'aubeSonnee'],

  apparaitre(world, id) {
    const def = world.niveau.aube;
    if (id !== def.id) return;
    world.greatBell = { drop: 0, box: { x: def.x - 38, y: def.y - 96, w: 76, h: 90 } };
    world.say('clocheDescend', 4);
  },

  frappe(world, box) {
    const bell = world.greatBell, def = world.niveau.aube;
    if (!bell || world.winTimer || bell.drop < 1 || !overlap(box, bell.box)) return false;
    world.shake = 12;
    world.sound('glas'); world.sound('cloche', { freq: 523, vol: 0.2 });
    world.burst(def.x, def.y - 50, '#ffe3a0', 60, 320, 20);
    world.say('aubeSonnee', 3);
    world.signal('active', def.id);
    return true;
  },

  declencheurs(world, dt) {
    if (world.greatBell) world.greatBell.drop = Math.min(1, world.greatBell.drop + dt * 0.7);
  },

  dessinerDevant(g, world) {
    if (!world.greatBell) return;
    const def = world.niveau.aube, k = world.greatBell.drop, y = def.y - 96 - (1 - k) * 300;
    for (let yy = y; yy > def.y - 460; yy -= 12) R(g, def.x - 2, yy, 4, 8, '#6c747a');
    cloche(g, def.x, y, 2.25, world.winTimer ? Math.sin(world.t * 5) * 0.3 : 0, k >= 1);
  },
};

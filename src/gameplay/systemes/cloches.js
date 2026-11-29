// Cloches à frapper. Une cloche 'rouages' fige les plateformes de sa zone ;
// une cloche 'voile' agit sur le boss en cours.
import { overlap } from '../../moteur/outils.js';
import { R, poly, glow } from '../../moteur/dessin.js';
import { BOSS } from '../boss/index.js';
import { figer } from './rouages.js';
import { cloche } from '../cloche-dessin.js';

function sonner(world, bell) {
  if (bell.swing > 0.6) return;
  bell.swing = 1;
  world.sound('cloche', { freq: bell.type === 'rouages' ? 660 : 520 });
  world.burst(bell.x, bell.y - 26, '#e6c98c', 10, 110, 60);
  if (bell.type === 'rouages') {
    figer(world, bell.zone, world.niveau.reglages.cloches.gelRouages);
    world.say('rouagesFiges', 1.4);
  } else if (world.boss) BOSS[world.niveau.boss.type].surCloche?.(world, world.boss, bell);
}

function potence(g, b, t, lit) {
  R(g, b.x - 20, b.y - 56, 4, 56, '#4a3a2c'); R(g, b.x - 20, b.y - 56, 24, 4, '#4a3a2c');
  cloche(g, b.x, b.y - 52, 1, Math.sin(t * 18) * b.swing * 0.45, lit);
}

export default {
  reglages: 'cloches',

  creer(world) {
    world.bells = world.niveau.cloches.map((b) => ({ ...b, swing: 0, box: { x: b.x - 13, y: b.y - 46, w: 26, h: 40 } }));
  },

  avantHeros(world, dt) { for (const b of world.bells) b.swing = Math.max(0, b.swing - dt * 1.4); },

  frappe(world, box, memory) {
    let touche = false;
    for (const bell of world.bells) {
      if (memory.has(bell) || !overlap(box, bell.box)) continue;
      memory.add(bell); touche = true; sonner(world, bell);
    }
    return touche;
  },

  dessiner(g, world, scene) {
    const annonce = world.boss?.state === 'tell-toll';
    for (const b of world.bells) if (scene.vu(b.x - 20, b.y)) potence(g, b, world.t, b.type === 'voile' && annonce);
  },
};

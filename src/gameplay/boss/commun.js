// Comportements partagés par les boss
import { clamp, rand } from '../../moteur/outils.js';

export function blesser(world, b, dmg, box) {
  b.hp = Math.max(0, b.hp - dmg); b.flash = 0.12; world.sound('hit');
  world.burst(clamp(box.x + box.w / 2, b.x, b.x + b.w), box.y + box.h / 2, '#ffb45c', 10, 160);
  if (b.hp <= 0) world.killBoss();
}

export function effondrement(world, b, couleurs) {
  world.shake = 14; world.sound('slam'); world.music('calm');
  for (let i = 0; i < 6; i++) world.burst(b.x + rand(0, b.w), b.y + rand(0, b.h), couleurs[i % 2], 24, 220, 60);
}

export function changerEtat(world, b, state, timer) {
  Object.assign(b, { state, timer });
  if (state.startsWith('tell')) world.sound('warn');
}

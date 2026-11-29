// Registre des ennemis. Chaque fichier fournit : stats, maj, dessiner (et au besoin pare, mort).
import { overlap } from '../../moteur/outils.js';
import squelette from './squelette.js';
import chauveSouris from './chauve-souris.js';
import spectre from './spectre.js';
import gargouille from './gargouille.js';
import automate from './automate.js';
import corbeau from './corbeau.js';

export const ENNEMIS = { squelette, 'chauve-souris': chauveSouris, spectre, gargouille, automate, corbeau };

export function creerEnnemis(definitions) {
  return definitions.map((def, i) => {
    const { stats } = ENNEMIS[def.type], x = def.x - stats.w / 2, y = def.y - stats.h;
    return { ...stats, ...def, x, y, ox: x, oy: y, vx: 0, vy: 0, face: -1, seed: i * 1.7, cd: 1 + (i % 3) * 0.5,
      charge: 0, throwing: 0, flash: 0, state: 'idle', turn: 0, loot: 0 };
  });
}

export function majEnnemis(world, dt) {
  const p = world.player, px = p.x + p.w / 2, py = p.y + p.h / 2;
  for (const e of world.enemies) {
    if (e.hp <= 0) continue;
    const type = ENNEMIS[e.type];
    const dx = px - (e.x + e.w / 2), dy = py - (e.y + e.h / 2);
    // hors de portée : l'ennemi attend
    if (Math.abs(dx) > 750 || Math.abs(e.y - p.y) > (type.porteeY || Infinity)) continue;
    e.flash = Math.max(0, e.flash - dt); e.cd -= dt; e.throwing = Math.max(0, e.throwing - dt);
    type.maj(world, e, dt, { dx, dy, dist: Math.hypot(dx, dy), px, py });
    if (type.contact !== false && overlap(p, { x: e.x + 3, y: e.y + 3, w: e.w - 6, h: e.h - 6 })) world.hurt(1, e.x + e.w / 2);
  }
}

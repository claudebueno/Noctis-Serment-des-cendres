// Herse : un mur vertical qui se lève quand la quête qui l'ouvre est terminée.
// niveau.portes : [{ id, genre: 'herse', x, w, pointOuvert }]
import { GROUND, overlap } from '../../moteur/outils.js';
import { R, poly, glow } from '../../moteur/dessin.js';

const herses = (world) => world.niveau.portes.filter((q) => q.genre === 'herse');

// les joyaux s'allument à mesure que la quête avance, répartis sur les deux montants
function dessinerHerse(g, { x, w }, open, joyaux, total, t) {
  R(g, x - 26, 20, 26, GROUND - 20, '#57393c'); R(g, x + w, 20, 26, GROUND - 20, '#57393c');
  R(g, x - 34, 6, w + 68, 28, '#6d4a48'); poly(g, [x - 20, 6, x + w / 2, -48, x + w + 20, 6], '#57393c');
  const lift = open * (GROUND - 90);
  g.save(); g.beginPath(); g.rect(x - 2, 34, w + 4, GROUND - 34); g.clip();
  R(g, x, 34 - lift, w, GROUND - 34, '#1c1216');
  for (let i = 3; i < w; i += 8) R(g, x + i, 34 - lift, 3, GROUND - 34, '#8a7a62');
  for (let y = 60; y < GROUND; y += 46) R(g, x, y - lift, w, 3, '#8a7a62');
  g.restore();
  const moitie = Math.ceil(total / 2);
  for (let i = 0; i < total; i++) {
    const droite = i >= moitie, on = i < joyaux, gx = x - 13 + (droite ? w + 26 : 0), gy = 200 + (droite ? i - moitie : i) * 34;
    if (on) glow(g, gx, gy, 18, '240,200,120', 0.5 + Math.sin(t * 3 + i) * 0.1);
    poly(g, [gx, gy - 9, gx + 6, gy, gx, gy + 9, gx - 6, gy], on ? '#ffe3a0' : '#24161a');
  }
}

export default {
  textes: ['porteOuverte', 'porteClose'],

  creer(world) {
    // elle reste levée si l'on reprend au-delà, ou au brasier qui la précède
    world.gates = herses(world).map((def) => ({
      ...def, alerte: false,
      open: world.player.x > def.x || (world.unlocked.has(def.id) && world.niveau.points[world.point]?.id === def.pointOuvert) ? 1 : 0,
    }));
  },

  declencheurs(world, dt) {
    const p = world.player;
    for (const h of world.gates) {
      const ouverte = world.unlocked.has(h.id);
      if (ouverte && p.x > h.x - 220 && h.open === 0) { h.open = 0.001; world.sound('gate'); world.say('porteOuverte', 2.6); }
      if (h.open > 0 && h.open < 1) { h.open = Math.min(1, h.open + dt * 0.9); world.shake = Math.max(world.shake, 2); }
      const pres = p.x > h.x - 90 && p.x < h.x;
      if (pres && !ouverte && !h.alerte) world.say('porteClose', 3.4, world.manquants(h.id));
      h.alerte = pres;
    }
  },

  limiterHeros(world, limites) {
    const p = world.player;
    for (const h of world.gates) {
      if (h.open >= 0.9) continue;
      if (p.x < h.x) limites.max = Math.min(limites.max, h.x - p.w); else limites.min = Math.max(limites.min, h.x + h.w);
    }
  },

  bloqueProjectile(world, d) {
    return world.gates.some((h) => h.open < 0.9 && overlap(d, { x: h.x, y: 0, w: h.w, h: GROUND }));
  },

  dessinerFond(g, world) {
    for (const h of world.gates) {
      const quete = Object.values(world.quests).find((q) => q.def.recompense?.ouvrir === h.id);
      dessinerHerse(g, h, h.open, quete?.faites.size ?? 0, quete?.def.cibles.length ?? 0, world.t);
    }
  },
};

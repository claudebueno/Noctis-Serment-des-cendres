// Objets à ramasser : un genre = une entrée dans le registre
import { GROUND, overlap } from '../../moteur/outils.js';
import { accorder, daguesMax } from '../heros/pouvoirs.js';

const acquisition = (world, it) => {
  world.souls += 500; world.player.hp = 6; world.sound('relic');
};

export const OBJETS = {
  potion: {
    ramasser(world) {
      const p = world.player;
      if (p.hp >= 6) return false;           // reste en place tant que la vie est pleine
      p.hp = Math.min(6, p.hp + 3); world.sound('pickup'); world.say('potion');
    },
  },
  coeur: { ramasser(world) { const p = world.player; p.hp = Math.min(6, p.hp + 1); world.souls += 20; world.sound('pickup'); } },
  dague: { ramasser(world) { const p = world.player; p.daggers = Math.min(daguesMax(world), p.daggers + 5); world.sound('pickup'); } },
  ame: { ramasser(world) { world.souls += 150; world.sound('pickup'); } },
  relique: {
    precieux: true,
    textes: ['reliqueTrouvee'],
    ramasser(world, it) {
      acquisition(world, it); world.acquire(it);
      world.say('reliqueTrouvee', 3.4, it);
    },
  },
  fragment: {
    precieux: true, hauteur: 32,
    textes: ['fragmentTrouve'],
    ramasser(world, it) {
      acquisition(world, it); world.acquire(it);
    },
    apres(world) {
      const trouves = world.niveau.objets.filter((q) => q.genre === 'fragment' && world.collected.has(q.id)).length;
      world.say('fragmentTrouve', 3, trouves);
    },
  },
};

export const Objets = {
  // Inscrit un objet unique parmi les acquis et prévient les quêtes
  acquire(it) {
    this.collected.add(it.id);
    if (it.pouvoir) accorder(this, it.pouvoir);
    this.signal('ramasse', it.id);
    this.emit('objet.ramasse', it.id);
  },

  updateItems(dt) {
    const p = this.player, niveau = this.niveau;
    this.items = this.items.filter((it) => {
      if (!it.fixed) {
        const prev = it.y;
        it.vy = Math.min((it.vy || 0) + 700 * dt, 260); it.y += it.vy * dt;
        let floor = null;
        for (const q of niveau.plateformes) if (it.x > q.x && it.x < q.x + q.w && prev <= q.y - 12 && it.y >= q.y - 14) floor = q.y - 14;
        if (niveau.sols.some(({ de, a }) => it.x > de && it.x < a) && it.y > GROUND - 14) floor = GROUND - 14;
        if (floor !== null) { it.y = floor; it.vy = 0; }
        if (it.y > GROUND + 100) return false;
      }
      const genre = OBJETS[it.kind], h = genre.hauteur || 28;
      if (!overlap(p, { x: it.x - 12, y: it.y - h / 2, w: 24, h })) return true;
      if (genre.ramasser(this, it) === false) return true;
      this.burst(it.x, it.y, genre.precieux ? '#ffe3a0' : '#c9e0da', genre.precieux ? 30 : 8, 130, 60);
      genre.apres?.(this, it);
      return false;
    });
  },
};

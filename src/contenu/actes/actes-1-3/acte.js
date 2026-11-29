// Actes I à III : un parcours continu des remparts au sanctuaire
import { VIEW_H, clamp } from '../../../moteur/outils.js';
import { POUVOIRS } from '../../../gameplay/heros/pouvoirs.js';
import { assembler } from '../../assembler.js';
import remparts from './parcours/remparts.js';
import nef from './parcours/nef.js';
import sanctuaire from './parcours/sanctuaire.js';
import quetes from './quetes.js';
import textes from './textes.fr.js';
import decor from './decor.js';

const RELIQUES = quetes[0].cibles;
const zoneEn = (niveau, x) => niveau.zones.findLast((z) => x >= z.de) || niveau.zones[0];

export default assembler({
  id: 'actes-1-3',
  titre: 'Actes I à III',
  parcours: [remparts, nef, sanctuaire],
  quetes, textes, decor,
  largeur: 8800,
  systemes: ['rouages', 'brasiers', 'herse'],
  horlogeContinue: true,      // les plateformes mobiles suivent l'horloge du monde
  chuteDuCorps: true,
  chronoActif: (world) => !world.bossDead,

  modes: {
    aventure: {
      depart: { x: 90, y: 380 }, dagues: 10, pouvoirs: [],
      intro: ['La nuit commence. Trouvez les quatre reliques.', 2.8],
      entree: { libelle: 'Entrer dans la nuit', principale: true },
      record: 'aventure', sauvegarde: true,
    },
    duel: {
      depart: { x: 7660, y: 380 }, dagues: 15, pouvoirs: POUVOIRS, acquis: RELIQUES, ennemis: false,
      intro: ['Duel direct : les quatre pouvoirs sont à vous.', 2.8],
      entree: { libelle: 'Défier le gardien', note: 'Duel direct ↗︎' },
      record: 'duel', relancer: 'Relancer le duel (R)',
    },
  },

  // La caméra suit le héros, un peu en avant de son regard
  camera(world, { vw, vh }) {
    const p = world.player, arene = world.niveau.boss.arene;
    let x = p.x + p.w / 2 - vw * (0.5 - p.face * 0.08);
    let lo = 0, hi = world.niveau.largeur - vw;
    if (world.arenaLocked) {
      lo = arene.left - 20; hi = arene.right + 20 - vw;
      if (hi < lo) { x = lo = hi = (arene.left + arene.right - vw) / 2; }
    }
    return { x: clamp(x, lo, Math.max(lo, hi)), y: VIEW_H - vh, douceurX: 0.12, douceurY: 1 };
  },

  // Ce que montre le bandeau de jeu
  hud(world) {
    const p = world.player, b = world.boss, zone = zoneEn(world.niveau, p.x + p.w / 2);
    const restantes = world.niveau.objets.filter((o) => o.genre === 'relique' && !world.collected.has(o.id));
    const O = textes.objectif;
    let objectif;
    if (world.bossDead) objectif = O.victoire;
    else if (b) objectif = O.boss;
    else if (zone.id === 'sanctuaire') objectif = restantes.length ? O.manqueAuBout : O.herse;
    else if (restantes.some((r) => r.x < p.x - 500)) objectif = O.oubliee;
    else objectif = O[zone.id] ?? zone.nom;
    return {
      acte: textes.actes[zone.id] ?? zone.nom,
      pause: textes.actes[zone.id] ?? zone.nom,
      compteur: textes.compteur(RELIQUES.length - restantes.length, RELIQUES.length),
      barre: b ? b.hp / b.maxHp : clamp(p.x / world.niveau.boss.arene.left, 0, 1),
      barreLabel: b ? textes.barreBoss : textes.barreProgression,
      objectif,
    };
  },

  bilan(world) {
    const V = textes.victoire;
    return [V.recompte, world.mode === 'duel' ? V.duel : `${world.collected.size} sur ${RELIQUES.length}`];
  },
});

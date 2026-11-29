// Acte IV : l'ascension du beffroi
import { GROUND, clamp } from '../../../moteur/outils.js';
import { POUVOIRS } from '../../../gameplay/heros/pouvoirs.js';
import { assembler } from '../../assembler.js';
import rouages from './parcours/rouages.js';
import vents from './parcours/vents.js';
import cendres from './parcours/cendres.js';
import cloche from './parcours/cloche.js';
import quetes from './quetes.js';
import textes from './textes.fr.js';
import decor from './decor.js';
import { mecanismes, sonneuse } from './reglages.js';

const parcoursCloche = { ...cloche, boss: { ...cloche.boss, reglages: sonneuse } };
// chaque parcours après le premier commence par un brasier, dans l'ordre
const zoneCourante = (world) => world.niveau.zones[world.point + 1] ?? world.niveau.zones.at(-1);
const compter = (world) => {
  const fragments = world.niveau.objets.filter((o) => o.genre === 'fragment');
  return [fragments.filter((o) => world.collected.has(o.id)).length, fragments.length];
};

export default assembler({
  id: 'acte-4',
  titre: 'Acte IV',
  parcours: [rouages, vents, cendres, parcoursCloche],
  quetes, textes, decor,
  reglages: mecanismes,
  largeur: 720,
  systemes: ['rouages', 'cloches', 'grappin', 'vent', 'trappes', 'cendres', 'brasiers', 'aube'],
  chronoActif: (world) => !world.winTimer,

  modes: {
    aventure: {
      depart: { x: 90, y: 380 }, dagues: 15, pouvoirs: POUVOIRS,      // les pouvoirs des trois premiers actes
      intro: ['Un glas retentit. Gravissez le beffroi et retrouvez les trois fragments.', 4],
      entree: { libelle: 'Gravir le beffroi', note: 'Acte IV ↗︎' },
      record: 'acte IV', sauvegarde: true,
    },
  },

  // pendant le combat, léger recul sur les écrans étroits
  cadrage: (world, { echelle, largeur }) => (world.boss ? Math.min(echelle, largeur / 560) : echelle),

  // La caméra monte avec le héros ; au combat elle cadre l'arène
  camera(world, { vw, vh }) {
    const p = world.player, b = world.boss, L = world.niveau.largeur, sol = world.niveau.boss.y;
    const focus = b && !world.bossDead ? (p.x + p.w / 2) * 0.65 + (b.x + b.w / 2) * 0.35 : p.x + p.w / 2;
    const x = vw >= L ? (L - vw) / 2 : clamp(focus - vw / 2, -12, L + 12 - vw);
    const y = b ? sol + 80 - vh : Math.min(GROUND + 80 - vh, p.y + p.h / 2 - vh * 0.58);
    return { x, y, douceurX: 0.12, douceurY: 0.1 };
  },

  hud(world) {
    const p = world.player, b = world.boss, zone = zoneCourante(world), O = textes.objectif;
    let objectif;
    if (world.greatBell) objectif = world.winTimer ? O.victoire : O.sonner;
    else if (b) objectif = b.state === 'stunned' ? O.vulnerable : O.boss;
    else objectif = world.collected.has(`fragment.${zone.id}`) ? O.monter(zone.nom) : O.chercher(zone.nom);
    return {
      acte: textes.acte,
      pause: `Acte IV · ${zone.nom}`,
      compteur: textes.compteur(...compter(world)),
      barre: b ? b.hp / b.maxHp : clamp((GROUND - (p.y + p.h)) / (GROUND - world.niveau.boss.y), 0, 1),
      barreLabel: b ? textes.barreBoss : textes.barreProgression,
      objectif,
    };
  },

  bilan: (world) => ['Fragments', compter(world).join(' sur ')],
});

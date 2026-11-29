// Registre des mécanismes. Un niveau liste ceux qu'il utilise ; l'ordre de la liste est l'ordre d'exécution.
// Crochets possibles, tous facultatifs :
//   creer(world)                       à chaque reprise
//   avantHeros(world, dt)              avant le déplacement du héros
//   controlerHeros(world, dt) → bool   prend la main sur le héros
//   apresHeros(world, dt)
//   declencheurs(world, dt)            après les objets
//   frappe(world, zone, mémoire) → bool   réaction à un coup
//   limiterHeros(world, limites)       murs temporaires
//   bloqueProjectile(world, dague) → bool
//   apparaitre(world, id)              récompense de quête
//   dessinerFond / dessiner / dessinerDevant / dessinerPremierPlan (g, world, scene)
import rouages from './rouages.js';
import cloches from './cloches.js';
import grappin from './grappin.js';
import vent from './vent.js';
import trappes from './trappes.js';
import cendres from './cendres.js';
import brasiers from './brasiers.js';
import aube from './aube.js';
import herse from './herse.js';

export const SYSTEMES = { rouages, cloches, grappin, vent, trappes, cendres, brasiers, aube, herse };

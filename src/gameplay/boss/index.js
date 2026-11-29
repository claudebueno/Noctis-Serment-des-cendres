// Registre des boss. Contrat de chacun :
//   ames, textes (messages que l'acte doit fournir), creer(world, def), apparaitre(world), maj(world, boss, dt),
//   recevoirCoup(world, boss, degats, zone), surMort(world, boss),
//   dessiner(g, world), ondes: [couleur, éclat], surCloche?(world, boss)
import gardien from './gardien/index.js';
import sonneuse from './sonneuse/index.js';

export const BOSS = { gardien, sonneuse };

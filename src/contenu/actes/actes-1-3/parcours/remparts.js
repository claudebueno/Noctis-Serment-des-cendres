// Parcours « Les Remparts »
// Données seules : coordonnées en unités de jeu, l'axe y descend (sol principal à y = 380).
export default {
  zone: { id: 'remparts', de: 0, nom: 'Les Remparts' },
  sols: [
    { id: 'remparts.sol-1', de: 0, a: 1180 },
    { id: 'remparts.sol-2', de: 1300, a: 2250 },
    { id: 'remparts.sol-3', de: 2390, a: 4100 },
  ],
  plateformes: [
    { id: 'remparts.p1', x: 210, y: 300, w: 170 },
    { id: 'remparts.p2', x: 420, y: 225, w: 160 },
    { id: 'remparts.p3', x: 760, y: 300, w: 150 },
    { id: 'remparts.p4', x: 930, y: 225, w: 130 },
    { id: 'remparts.p5', x: 1500, y: 300, w: 160 },
    { id: 'remparts.p6', x: 1720, y: 225, w: 150 },
    { id: 'remparts.p7', x: 1930, y: 300, w: 130 },
    { id: 'remparts.p8', x: 2620, y: 300, w: 140 },
    { id: 'remparts.p9', x: 2800, y: 225, w: 130 },
    { id: 'remparts.p10', x: 2990, y: 150, w: 150 },
  ],
  points: [
    { id: 'brasier.remparts', x: 1400, y: 380, activation: 'toucher', dagues: 10, duree: 2.6, etiquette: 'LE BRASIER' },
  ],
  objets: [
    { id: 'potion.1', genre: 'potion', x: 55, y: 362 },
    { id: 'potion.2', genre: 'potion', x: 2160, y: 362 },
    { id: 'relique.maillon', genre: 'relique', x: 540, y: 198, nom: 'Le Maillon d’argent', don: 'votre fouet s’allonge', pouvoir: 'fouet-long' },
    { id: 'relique.plume', genre: 'relique', x: 3065, y: 122, nom: 'La Plume du corbeau', don: 'vous portez 30 dagues', pouvoir: 'sacoche' },
  ],
  chandeliers: [
    { id: 'remparts.chandelier-1', x: 150, y: 380, contenu: 'dague' },
    { id: 'remparts.chandelier-2', x: 680, y: 380, contenu: 'ame' },
    { id: 'remparts.chandelier-3', x: 1100, y: 380, contenu: 'dague' },
    { id: 'remparts.chandelier-4', x: 1620, y: 300, contenu: 'dague' },
    { id: 'remparts.chandelier-5', x: 2080, y: 380, contenu: 'coeur' },
    { id: 'remparts.chandelier-6', x: 2480, y: 380, contenu: 'dague' },
    { id: 'remparts.chandelier-7', x: 3300, y: 380, contenu: 'ame' },
    { id: 'remparts.chandelier-8', x: 3420, y: 380, contenu: 'dague' },
  ],
  ennemis: [
    { id: 'remparts.ennemi-1', type: 'squelette', x: 640, y: 380 },
    { id: 'remparts.ennemi-2', type: 'squelette', x: 1010, y: 380 },
    { id: 'remparts.ennemi-3', type: 'chauve-souris', x: 820, y: 235 },
    { id: 'remparts.ennemi-4', type: 'squelette', x: 1760, y: 380 },
    { id: 'remparts.ennemi-5', type: 'squelette', x: 2060, y: 380 },
    { id: 'remparts.ennemi-6', type: 'chauve-souris', x: 1620, y: 190 },
    { id: 'remparts.ennemi-7', type: 'chauve-souris', x: 2320, y: 235 },
    { id: 'remparts.ennemi-8', type: 'squelette', x: 2720, y: 380 },
    { id: 'remparts.ennemi-9', type: 'chauve-souris', x: 3010, y: 250 },
    { id: 'remparts.ennemi-10', type: 'squelette', x: 3180, y: 380 },
  ],
};

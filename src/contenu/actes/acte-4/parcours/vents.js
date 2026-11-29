// Parcours « La Galerie des vents »
// Données seules : coordonnées en unités de jeu, l'axe y descend (sol principal à y = 380).
export default {
  zone: { id: 'vents', nom: 'La Galerie des vents', de: -420 },
  plateformes: [
    { id: 'palier.vents', x: 0, y: -420, w: 720, palier: true, porte: 'trappe.vents' },
    { id: 'vents.p1', x: 180, y: -495, w: 130 },
    { id: 'vents.p2', x: 420, y: -570, w: 130 },
    { id: 'vents.p3', x: 600, y: -645, w: 110 },
    { id: 'vents.p4', x: 200, y: -860, w: 150 },
    { id: 'vents.p5', x: 20, y: -935, w: 90 },
    { id: 'vents.p6', x: 420, y: -935, w: 120 },
    { id: 'vents.p7', x: 500, y: -1150, w: 150 },
  ],
  anneaux: [
    { id: 'vents.anneau-1', x: 480, y: -790 },
    { id: 'vents.anneau-2', x: 330, y: -1080 },
  ],
  points: [
    { id: 'brasier.vents', x: 70, y: -420, activation: 'atterrir', dagues: 15, duree: 2.4, nom: 'La Galerie des vents' },
  ],
  portes: [
    { id: 'trappe.vents', genre: 'trappe', y: -420 },
  ],
  objets: [
    { id: 'potion.vents', genre: 'potion', x: 690, y: -663 },
    { id: 'fragment.vents', genre: 'fragment', x: 55, y: -960 },
  ],
  chandeliers: [
    { id: 'vents.chandelier-1', x: 660, y: -420, contenu: 'dague' },
    { id: 'vents.chandelier-2', x: 240, y: -860, contenu: 'coeur' },
  ],
  ennemis: [
    { id: 'vents.ennemi-1', type: 'automate', x: 480, y: -420, min: 330, max: 640 },
    { id: 'vents.ennemi-2', type: 'chauve-souris', x: 330, y: -650 },
    { id: 'vents.ennemi-3', type: 'corbeau', x: 110, y: -770 },
    { id: 'vents.ennemi-4', type: 'chauve-souris', x: 380, y: -1050 },
  ],
  // Chemin prévu, saut après saut : le test de l'acte vérifie qu'il est réalisable
  trajet: [
    'palier.vents',
    'vents.p1',
    'vents.p2',
    'vents.p3',
    'vents.p4',
    'vents.p5',
    'vents.p4',
    'vents.p6',
    'vents.p7',
    'palier.cendres',
  ],
  vent: { bas: -420, haut: -1230 },
};

// Parcours « La Fuite des cendres »
// Données seules : coordonnées en unités de jeu, l'axe y descend (sol principal à y = 380).
export default {
  zone: { id: 'cendres', nom: 'La Fuite des cendres', de: -1230 },
  plateformes: [
    { id: 'palier.cendres', x: 0, y: -1230, w: 720, palier: true, porte: 'trappe.cendres' },
    { id: 'cendres.p1', x: 480, y: -1305, w: 140 },
    { id: 'cendres.p2', x: 250, y: -1383, w: 130 },
    { id: 'cendres.p3', x: 40, y: -1461, w: 130 },
    { id: 'cendres.p4', x: 240, y: -1539, w: 120 },
    { id: 'cendres.p5', x: 520, y: -1750, w: 150 },
    { id: 'cendres.p6', x: 300, y: -1828, w: 120 },
    { id: 'cendres.p7', x: 70, y: -1906, w: 130 },
    { id: 'cendres.p8', x: 260, y: -1984, w: 120 },
    { id: 'cendres.p9', x: 200, y: -2140, w: 140 },
  ],
  rouages: [
    { id: 'cendres.m1', zone: 'cendres', x1: 380, x2: 500, y1: -2062, y2: -2062, w: 100, speed: 1.3, phase: 0 },
  ],
  anneaux: [
    { id: 'cendres.anneau-1', x: 430, y: -1670 },
  ],
  points: [
    { id: 'brasier.cendres', x: 70, y: -1230, activation: 'atterrir', dagues: 15, duree: 2.4, nom: 'La Fuite des cendres' },
  ],
  portes: [
    { id: 'trappe.cendres', genre: 'trappe', y: -1230 },
  ],
  objets: [
    { id: 'potion.cendres', genre: 'potion', x: 95, y: -1924 },
    { id: 'fragment.cendres', genre: 'fragment', x: 350, y: -1855 },
  ],
  chandeliers: [
    { id: 'cendres.chandelier-1', x: 80, y: -1461, contenu: 'dague' },
    { id: 'cendres.chandelier-2', x: 645, y: -1750, contenu: 'dague' },
  ],
  ennemis: [
    { id: 'cendres.ennemi-1', type: 'corbeau', x: 620, y: -1490 },
    { id: 'cendres.ennemi-2', type: 'chauve-souris', x: 560, y: -1960 },
  ],
  // Chemin prévu, saut après saut : le test de l'acte vérifie qu'il est réalisable
  trajet: [
    'palier.cendres',
    'cendres.p1',
    'cendres.p2',
    'cendres.p3',
    'cendres.p4',
    'cendres.p5',
    'cendres.p6',
    'cendres.p7',
    'cendres.p8',
    'cendres.m1',
    'cendres.p9',
    'palier.cloche',
  ],
  cendres: { depart: 'brasier.cendres', plancher: -1230, refuge: -2140 },
};

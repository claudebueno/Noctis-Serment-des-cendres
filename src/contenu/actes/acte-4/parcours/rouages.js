// Parcours « La Salle des rouages »
// Données seules : coordonnées en unités de jeu, l'axe y descend (sol principal à y = 380).
export default {
  zone: { id: 'rouages', nom: 'La Salle des rouages', de: 380 },
  sols: [
    { id: 'sol.beffroi', de: 0, a: 720 },
  ],
  plateformes: [
    { id: 'rouages.p1', x: 40, y: 305, w: 150 },
    { id: 'rouages.p2', x: 260, y: 235, w: 120 },
    { id: 'rouages.p3', x: 560, y: 85, w: 130 },
    { id: 'rouages.p4', x: 230, y: -100, w: 140 },
    { id: 'rouages.p5', x: 40, y: -170, w: 110 },
    { id: 'rouages.p6', x: 560, y: -260, w: 130 },
    { id: 'rouages.p7', x: 330, y: -340, w: 130 },
  ],
  rouages: [
    { id: 'rouages.m1', zone: 'rouages', x1: 400, x2: 540, y1: 160, y2: 160, w: 100, speed: 1.3, phase: 0 },
    { id: 'rouages.m2', zone: 'rouages', x1: 420, x2: 420, y1: 85, y2: -90, w: 100, speed: 0.95, phase: 0 },
    { id: 'rouages.m3', zone: 'rouages', x1: 380, x2: 500, y1: -185, y2: -185, w: 100, speed: 1.2, phase: 1.5 },
  ],
  cloches: [
    { id: 'rouages.cloche-1', type: 'rouages', zone: 'rouages', x: 345, y: 235 },
    { id: 'rouages.cloche-2', type: 'rouages', zone: 'rouages', x: 655, y: 85 },
  ],
  objets: [
    { id: 'fragment.rouages', genre: 'fragment', x: 90, y: -195 },
  ],
  chandeliers: [
    { id: 'rouages.chandelier-1', x: 660, y: 380, contenu: 'dague' },
    { id: 'rouages.chandelier-2', x: 60, y: 305, contenu: 'dague' },
    { id: 'rouages.chandelier-3', x: 670, y: -260, contenu: 'ame' },
  ],
  ennemis: [
    { id: 'rouages.ennemi-1', type: 'automate', x: 480, y: 380, min: 330, max: 620 },
    { id: 'rouages.ennemi-2', type: 'chauve-souris', x: 330, y: 60 },
    { id: 'rouages.ennemi-3', type: 'chauve-souris', x: 180, y: -270 },
  ],
  // Chemin prévu, saut après saut : le test de l'acte vérifie qu'il est réalisable
  trajet: [
    'sol.beffroi',
    'rouages.p1',
    'rouages.p2',
    'rouages.m1',
    'rouages.p3',
    'rouages.m2',
    'rouages.p4',
    'rouages.p5',
    'rouages.p4',
    'rouages.m3',
    'rouages.p6',
    'rouages.p7',
    'palier.vents',
  ],
};

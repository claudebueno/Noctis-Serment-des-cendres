// Parcours « La Chambre de la cloche »
// Données seules : coordonnées en unités de jeu, l'axe y descend (sol principal à y = 380).
export default {
  zone: { id: 'cloche', nom: 'La Chambre de la cloche', de: -2215 },
  plateformes: [
    { id: 'palier.cloche', x: 0, y: -2215, w: 720, palier: true, porte: 'trappe.cloche' },
  ],
  rouages: [
    { id: 'cloche.m1', zone: 'cloche', x1: 150, x2: 260, y1: -2312, y2: -2312, w: 90, speed: 1, phase: 0 },
    { id: 'cloche.m2', zone: 'cloche', x1: 470, x2: 360, y1: -2312, y2: -2312, w: 90, speed: 1, phase: 0 },
  ],
  anneaux: [
    { id: 'cloche.anneau-1', x: 190, y: -2465 },
    { id: 'cloche.anneau-2', x: 530, y: -2465 },
  ],
  cloches: [
    { id: 'cloche.cloche-1', type: 'voile', zone: 'cloche', x: 140, y: -2215 },
    { id: 'cloche.cloche-2', type: 'voile', zone: 'cloche', x: 580, y: -2215 },
  ],
  points: [
    { id: 'brasier.cloche', x: 50, y: -2215, activation: 'atterrir', dagues: 15, duree: 2.4, nom: 'La Chambre de la cloche' },
  ],
  portes: [
    { id: 'trappe.cloche', genre: 'trappe', y: -2215 },
  ],
  objets: [
    { id: 'potion.cloche', genre: 'potion', x: 660, y: -2233 },
  ],
  chandeliers: [
    { id: 'cloche.chandelier-1', x: 30, y: -2215, contenu: 'dague' },
    { id: 'cloche.chandelier-2', x: 690, y: -2215, contenu: 'dague' },
  ],
  boss: { id: 'boss.sonneuse', type: 'sonneuse', zone: 'cloche', y: -2215, arene: { left: 0, right: 720 }, declencheur: { type: 'point', point: 'brasier.cloche' } },
  aube: { id: 'cloche.aube', x: 360, y: -2215 },
};

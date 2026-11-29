// Parcours « Le Sanctuaire »
// Données seules : coordonnées en unités de jeu, l'axe y descend (sol principal à y = 380).
export default {
  zone: { id: 'sanctuaire', de: 7150, nom: 'Le Sanctuaire' },
  plateformes: [
    { id: 'sanctuaire.p1', x: 7720, y: 292, w: 130 },
    { id: 'sanctuaire.p2', x: 8380, y: 292, w: 130 },
  ],
  points: [
    { id: 'brasier.sanctuaire', x: 7300, y: 380, activation: 'toucher', dagues: 10, duree: 2.6, etiquette: 'LE BRASIER' },
  ],
  chandeliers: [
    { id: 'sanctuaire.chandelier-1', x: 7200, y: 380, contenu: 'dague' },
    { id: 'sanctuaire.chandelier-2', x: 7780, y: 292, contenu: 'dague' },
    { id: 'sanctuaire.chandelier-3', x: 8440, y: 292, contenu: 'coeur' },
  ],
  portes: [
    { id: 'porte.sanctuaire', genre: 'herse', x: 7500, w: 34, pointOuvert: 'brasier.sanctuaire' },
  ],
  boss: { id: 'boss.gardien', type: 'gardien', x: 8420, y: 380, arene: { left: 7590, right: 8660 }, declencheur: { type: 'position', x: 7710 } },
};

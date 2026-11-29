// Types disponibles : collecter, vaincre, activer, atteindre
// Récompenses : { ouvrir: porte }, { victoire: délai en secondes }, { apparaitre: élément }
export default [
  {
    id: 'quete.reliques', type: 'collecter', objectif: 'Rassembler les quatre reliques',
    cibles: ['relique.maillon', 'relique.plume', 'relique.sablier', 'relique.braise'],
    recompense: { ouvrir: 'porte.sanctuaire' },
  },
  {
    id: 'quete.gardien', type: 'vaincre', objectif: 'Terrasser le Gardien des cendres',
    cibles: ['boss.gardien'],
    recompense: { victoire: 2.6 },
  },
];

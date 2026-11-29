// Textes communs de l'interface (ceux d'un acte sont dans son dossier)
export default {
  records: 'Vos records : ',
  continuer: 'Continuer',
  reprise: 'Reprise au dernier brasier.',
  maintenirR: 'Maintenez R pour revenir au brasier.',
  esquivePrete: 'Esquive prête',
  esquiveEnCours: 'Esquive en cours',
  vie: (n) => `Vie : ${n} sur 6`,
  ames: (n) => `${String(n).padStart(4, '0')} âmes`,
  pause: { surtitre: 'Pause', reprendre: 'Reprendre', brasier: 'Revenir au dernier brasier', regles: 'Les règles de la nuit' },
  retourTitre: 'Retour au titre',
  reprendreBrasier: 'Reprendre au brasier (R)',
  bilan: { temps: 'Temps', ames: 'Âmes', chutes: 'Chutes', record: 'Nouveau record sur cet appareil.' },
  aide: {
    surtitre: 'Aide', titre: 'Les règles de la nuit', fermer: 'Fermer', commandes: 'Commandes', nuit: 'La nuit',
    touches: [
      ['← → ou Q D', 'Se déplacer'],
      ['Espace ou ↑', 'Sauter, puis sauter une seconde fois en l’air'],
      ['J', 'Fouet'],
      ['K', 'Lancer une dague'],
      ['Maj', 'Esquive : un élan qui vous rend intouchable un instant'],
      ['Échap', 'Pause'],
      ['R', 'Reprendre au dernier brasier (maintenir en jeu)'],
    ],
    tactile: 'Au tactile, utilisez les boutons sous l’écran.',
    points: [
      'Les chandeliers brisés lâchent dagues, vie ou âmes.',
      'Les brasiers soignent. Votre progression est enregistrée sur cet appareil : « Continuer » la reprend au dernier brasier.',
      'Le fouet détruit os et boules de feu.',
    ],
  },
};

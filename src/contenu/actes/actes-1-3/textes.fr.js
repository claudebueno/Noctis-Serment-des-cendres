// Tous les textes des actes I à III
export default {
  // messages en jeu
  reliqueTrouvee: (relique) => `${relique.nom} : ${relique.don}.`,
  brasier: 'Brasier ravivé. Votre veille est sauvegardée.',
  porteOuverte: 'Les quatre reliques ouvrent le sanctuaire.',
  porteClose: (n) => `Le sanctuaire reste clos : il manque ${n} relique${n > 1 ? 's' : ''}, en hauteur vers la gauche.`,
  bossApparait: 'Le Gardien des cendres se relève.',
  bossVaincu: 'Le serment est accompli.',

  // interface
  actes: { remparts: 'Acte I · Les Remparts', nef: 'Acte II · La Nef des murmures', sanctuaire: 'Acte III · Le Sanctuaire' },
  compteur: (n, total) => `${n} sur ${total} reliques`,
  barreProgression: 'Progression vers le sanctuaire',
  barreBoss: 'Vie du Gardien',
  objectif: {
    victoire: 'L’aube se lève sur Valombre',
    boss: 'Le Gardien des cendres · Esquivez, puis frappez',
    manqueAuBout: 'Il manque des reliques · Rebroussez chemin',
    herse: 'Le Sanctuaire · Franchissez la herse',
    oubliee: 'Une relique est restée derrière vous, en hauteur',
    remparts: 'Les Remparts · Rejoignez le sanctuaire vers la droite',
    nef: 'La Nef des murmures · Rassemblez les reliques',
  },

  pause: 'La nuit retient son souffle.',
  mort: { titre: 'La nuit vous réclame', texte: 'Les cendres se souviennent. Relevez-vous.' },
  victoire: {
    surtitre: 'Le serment est accompli', titre: 'L’aube se lève',
    texte: 'Le Gardien retourne aux cendres. Pour la première fois depuis des siècles, Valombre voit le jour.',
    rejouer: 'Rejouer', recompte: 'Reliques', duel: 'Duel direct',
  },

  aide: {
    objectif: 'Rassemblez les <b>quatre reliques</b> cachées en hauteur, ouvrez la herse du sanctuaire et terrassez le Gardien des cendres.',
    points: [
      'Chaque relique soigne et accorde un pouvoir.',
      'Le Gardien annonce chaque attaque. Sautez par-dessus ses ondes de choc.',
    ],
  },
};

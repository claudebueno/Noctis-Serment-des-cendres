// Tous les textes de l'acte IV
export default {
  // messages en jeu
  fragmentTrouve: (n) => `Fragment du battant (${n} sur 3) : la trappe s’ouvre.`,
  brasier: (point) => `${point.nom}. Brasier ravivé.`,
  trappeScellee: 'La trappe est scellée : trouvez le fragment de battant.',
  cendresMontent: 'Les cendres montent. Grimpez !',
  frapperAuGlas: 'Frappez la cloche quand elle prépare son glas.',
  bossApparait: 'La Sonneuse brise le silence. Frappez la petite cloche quand elle prépare son glas.',
  voileDechire: 'Le voile se déchire : frappez !',
  heureFigee: 'L’heure se fige.',
  clocheDescend: 'La grande cloche descend. Sonnez l’aube d’un coup de fouet.',
  aubeSonnee: 'L’aube sonne sur Valombre.',

  // interface
  acte: 'Acte IV · Le Beffroi',
  compteur: (n, total) => `${n} sur ${total} fragments`,
  barreProgression: 'Hauteur gravie',
  barreBoss: 'Vie de la Sonneuse',
  objectif: {
    victoire: 'L’aube se lève sur Valombre',
    sonner: 'Sonnez la grande cloche',
    vulnerable: 'Elle est vulnérable : frappez',
    boss: 'Frappez la petite cloche pendant l’annonce du glas',
    monter: (zone) => `${zone} · Montez`,
    chercher: (zone) => `${zone} · Trouvez le fragment du battant`,
  },

  pause: 'Les heures attendent.',
  mort: { titre: 'L’heure vous a rattrapé', texte: 'Le glas sonne encore. Relevez-vous.' },
  victoire: {
    surtitre: 'Le serment est tenu', titre: 'L’aube sonne enfin',
    texte: 'Le Veilleur achève ce que son ancêtre avait fui. Les heures reprennent leur course sur Valombre.',
    rejouer: 'Rejouer l’acte IV',
  },

  // proposé à la victoire de l'acte précédent
  annonce: { bouton: 'Monter au beffroi · Acte IV', texte: 'Au loin, un glas retentit. La nuit se referme.' },

  aide: {
    titre: 'Acte IV · Le Beffroi',
    points: [
      '<b>Grappin :</b> près d’un anneau qui brille, Fouet pour s’accrocher, Saut pour s’élancer, Fouet pour lâcher.',
      'Frappez une cloche pour figer les rouages quelques secondes.',
      'L’automate pare de face : esquivez à travers lui, puis frappez son dos.',
      'Les étendards annoncent le sens des rafales.',
      'La Sonneuse n’est vulnérable qu’après un coup sur la petite cloche pendant l’annonce de son glas.',
    ],
  },
};

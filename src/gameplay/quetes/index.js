// Quêtes : des descriptions de données qui réagissent aux événements de la partie.
// Une quête est terminée quand toutes ses cibles ont reçu l'événement attendu par son type.
export const TYPES = {
  collecter: 'ramasse',   // objets ramassés
  vaincre: 'vaincu',      // ennemis ou boss abattus
  activer: 'active',      // mécanismes déclenchés
  atteindre: 'atteint',   // brasiers rejoints
};

// Effets possibles d'une quête terminée : { ouvrir, victoire, apparaitre }
export const RECOMPENSES = {
  ouvrir: (world, porte) => world.unlocked.add(porte),
  victoire: (world, delai) => { world.winTimer = delai; },
  apparaitre: (world, id) => world.hook('apparaitre', id),
};

export const Quetes = {
  initQuetes() {
    this.quests = Object.fromEntries((this.niveau.quetes || []).map((def) => [def.id, { def, faites: new Set(), terminee: false }]));
  },

  signal(evenement, cible) {
    this.emit('progression', { evenement, cible });
    for (const q of Object.values(this.quests)) {
      if (q.terminee || TYPES[q.def.type] !== evenement || !q.def.cibles.includes(cible)) continue;
      q.faites.add(cible);
      if (!q.def.cibles.every((c) => q.faites.has(c))) continue;
      q.terminee = true;
      for (const [genre, valeur] of Object.entries(q.def.recompense || {})) RECOMPENSES[genre](this, valeur);
      this.emit('quete.terminee', q.def.id);
    }
  },

  // Combien de cibles manquent à la quête qui ouvre cette porte ?
  manquants(porte) {
    const q = Object.values(this.quests).find((x) => x.def.recompense?.ouvrir === porte);
    return q ? q.def.cibles.filter((c) => !q.faites.has(c)).length : 0;
  },
};

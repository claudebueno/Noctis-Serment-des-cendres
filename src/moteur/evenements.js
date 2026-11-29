// Bus d'événements : le gameplay annonce, l'interface et le son écoutent
export function creerBus() {
  const ecouteurs = new Map();
  return {
    on(nom, fn) {
      if (!ecouteurs.has(nom)) ecouteurs.set(nom, new Set());
      ecouteurs.get(nom).add(fn);
      return () => ecouteurs.get(nom).delete(fn);
    },
    emit(nom, donnees) { for (const fn of ecouteurs.get(nom) || []) fn(donnees); },
  };
}

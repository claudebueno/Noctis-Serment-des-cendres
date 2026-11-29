// Réunit les parcours d'un acte en une description de niveau complète
const LISTES = ['sols', 'plateformes', 'rouages', 'anneaux', 'cloches', 'points', 'portes', 'objets', 'chandeliers', 'ennemis'];
const UNIQUES = ['boss', 'vent', 'cendres', 'aube'];

export function assembler({ parcours, ...acte }) {
  const niveau = { ...acte, parcours, zones: parcours.map((p) => p.zone) };
  for (const cle of LISTES) niveau[cle] = parcours.flatMap((p) => p[cle] || []);
  for (const cle of UNIQUES) {
    const porteurs = parcours.filter((p) => p[cle]);
    if (porteurs.length > 1) throw new Error(`${acte.id} : « ${cle} » est défini dans plusieurs parcours`);
    niveau[cle] = porteurs[0]?.[cle] ?? acte[cle];
  }
  return niveau;
}

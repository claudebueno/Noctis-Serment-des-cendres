// Chaque fragment du battant ouvre la trappe du palier suivant
const fragment = (zone, trappe, objectif) => ({
  id: `quete.fragment-${zone}`, type: 'collecter', objectif, cibles: [`fragment.${zone}`], recompense: { ouvrir: trappe },
});

export default [
  fragment('rouages', 'trappe.vents', 'Trouver le premier fragment du battant'),
  fragment('vents', 'trappe.cendres', 'Trouver le deuxième fragment du battant'),
  fragment('cendres', 'trappe.cloche', 'Trouver le dernier fragment du battant'),
  { id: 'quete.sonneuse', type: 'vaincre', objectif: 'Vaincre la Sonneuse', cibles: ['boss.sonneuse'], recompense: { apparaitre: 'cloche.aube' } },
  { id: 'quete.aube', type: 'activer', objectif: 'Sonner l’aube', cibles: ['cloche.aube'], recompense: { victoire: 3.49 } },   // 210 images
];

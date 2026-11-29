// Messages communs à tous les actes (un acte peut les remplacer)
export default {
  plusDeDagues: 'Plus de dagues. Brisez les chandeliers.',
  pieux: 'Les pieux vous ont mordu.',
  potion: 'Potion écarlate : vie restaurée.',
  daguesReprises: 'Vous reprenez vos dagues.',
  daguesVolees: (n) => `Un corbeau vous vole ${n} dague${n > 1 ? 's' : ''}. Abattez-le !`,
  rouagesFiges: 'Les rouages se figent.',
};

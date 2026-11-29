// Équilibrage du beffroi : tout se modifie ici
export const mecanismes = {
  grappin: { saut: -640, portee: 140, corde: [50, 95], cordeRepos: 62, gravite: 900, elan: 3.2, angleMax: 1.35 },
  cloches: { gelRouages: 3 },
  vent: { calme: 2.6, alerte: 0.9, souffle: 1.7, force: 125, auSol: 0.35 },
  cendres: { departSous: 130, vitesse: 30, acceleration: 0.4, vitesseBonus: 14 },
};

export const sonneuse = {
  pv: 56, annonceGlas: 2.1, annonceGlasRage: 1.75, etourdie: 3.6,
  cycle: ['toll', 'swing', 'toll', 'notes'],
  balancier: { hauteur: 350, longueur: 320, amplitude: 1.08, duree: 2.1, rayon: 34 },
  heureFigee: { periode: 6, arret: 1.2 },
};

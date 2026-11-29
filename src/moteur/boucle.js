// Boucle à pas fixe : la simulation avance à 60 Hz, le rendu suit l'écran
import { STEP } from './outils.js';

export function demarrerBoucle({ enCours, simuler, apresImage, rendre, mesure }) {
  let dernier = 0, reste = 0, images = 0, duree = 0, horloge = 0;
  const image = (maintenant) => {
    const dt = dernier ? Math.min(0.1, (maintenant - dernier) / 1000) : STEP;
    dernier = maintenant; horloge += dt; images++; duree += dt;
    if (duree >= 0.5) { mesure(Math.round(images / duree)); images = 0; duree = 0; }
    if (enCours()) {
      reste += dt;
      while (reste >= STEP && enCours()) { simuler(STEP); reste -= STEP; }
      apresImage(dt);
    } else reste = 0;
    rendre(horloge);
    requestAnimationFrame(image);
  };
  requestAnimationFrame(image);
  return { reprendre() { dernier = 0; } };
}

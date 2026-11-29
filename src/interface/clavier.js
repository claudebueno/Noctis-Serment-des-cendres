// Clavier : traduit les touches en actions du jeu
import { KEYMAP } from '../moteur/entrees.js';
import T from './textes.fr.js';

export function brancherClavier(jeu) {
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'Escape' || (e.code === 'KeyP' && !e.repeat)) {
      e.preventDefault();
      if (jeu.etat === 'play') jeu.pause(); else if (jeu.etat === 'pause') jeu.reprendre(); else if (jeu.etat === 'help') jeu.fermerAide();
      return;
    }
    if (e.code === 'KeyR') {
      if (jeu.etat === 'dead' || jeu.etat === 'pause') jeu.auBrasier();
      else if (jeu.etat === 'play') { jeu.toucheR = true; if (!e.repeat) jeu.annoncer(T.maintenirR, 1.2); }
      return;
    }
    const a = KEYMAP[e.code];
    if (a && jeu.etat === 'play') { e.preventDefault(); if (!e.repeat) jeu.input.set(a, e.code, true); }
  });
  window.addEventListener('keyup', (e) => {
    if (e.code === 'KeyR') { jeu.toucheR = false; return; }
    const a = KEYMAP[e.code];
    if (a) jeu.input.set(a, e.code, false);
  });
}

// Point d'entrée : la campagne est confiée à l'interface
import campagne from './contenu/campagne.js';
import { creerJeu } from './interface/jeu.js';

const jeu = creerJeu({ campagne }).demarrer();
document.fonts?.ready.then(() => jeu.rendre(0));

// les tests automatiques posent ce drapeau pour accéder à la partie
if (window.NOCTIS_TEST) window.noctis = jeu;

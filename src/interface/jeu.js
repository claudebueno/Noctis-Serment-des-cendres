// Chef d'orchestre de la page : états (titre, jeu, panneaux), enchaînement des actes, sauvegarde
import { VIEW_H, VIEW_MIN_W, clamp } from '../moteur/outils.js';
import { creerEntrees } from '../moteur/entrees.js';
import { creerBus } from '../moteur/evenements.js';
import { creerCamera } from '../moteur/camera.js';
import { creerSauvegarde } from '../moteur/sauvegarde.js';
import { demarrerBoucle } from '../moteur/boucle.js';
import { Sound } from '../moteur/son.js';
import { glow, reducedMotion } from '../moteur/dessin.js';
import { creerMonde } from '../gameplay/monde.js';
import { $, bouton } from './dom.js';
import { dessinerMenu } from './titre.js';
import { peindreTitre, oiseaux } from './titre-decor.js';
import { dessinerMonde } from './rendu.js';
import { creerHud } from './hud.js';
import * as panneaux from './panneaux.js';
import { brancherClavier } from './clavier.js';
import { brancherTactile } from './tactile.js';
import T from './textes.fr.js';

export function creerJeu({ campagne, sauvegarde = creerSauvegarde() }) {
  const input = creerEntrees(), events = creerBus(), camera = creerCamera(), hud = creerHud();
  let canvas, g, boucle, tactile, illustration, echelle = 1, retour = 'title', maintienR = 0, delaiMessage = 0;
  let suivie = false;       // la partie en cours est-elle celle qui est enregistrée ?

  // la progression est gardée à chaque brasier et à chaque relique ou fragment
  const enregistrer = () => {
    if (!jeu.world.config.sauvegarde) return;
    sauvegarde.enregistrerReprise(jeu.world.exporter()); suivie = true;
  };
  const noterBilan = () => { if (suivie) sauvegarde.majBilan(jeu.world.time, jeu.world.deaths); };

  const jeu = {
    etat: 'title',        // title | play | pause | help | dead | win
    input, events, sauvegarde, campagne, world: null, toucheR: false,

    changer(etat) {
      jeu.etat = etat;
      const auTitre = etat === 'title' || (etat === 'help' && retour === 'title');
      $('stage').dataset.mode = auTitre ? 'title' : 'game';
      document.querySelector('.app').toggleAttribute('data-playing', !auTitre);
      $('title').hidden = !auTitre;
      $('panel').hidden = etat === 'play' || etat === 'title';
      if (etat === 'play') canvas.focus({ preventScroll: true });
      input.clear(); maintienR = 0;
    },

    // ---------- Parties ----------
    jouer(niveau, mode = 'aventure', options = {}) {
      jeu.world = creerMonde(niveau, { mode, input, events, ...options });
      suivie = !!options.reprise;
      Sound.mood = 'calm';
      hud.vider(); camera.recaler = true;
      jeu.changer('play');
      if (options.reprise) jeu.annoncer(T.reprise, 2.4);
      else jeu.annoncer(...jeu.world.config.intro);
    },
    continuer({ niveau, reprise }) { jeu.jouer(niveau, reprise.mode, { reprise }); },
    // passage à l'acte suivant : les âmes suivent, et la progression est aussitôt gardée
    monter(niveau, ames) {
      jeu.jouer(niveau, 'aventure', { ames });
      enregistrer();
    },
    reprendre() { jeu.changer('play'); },
    auBrasier() { jeu.world.restore(); Sound.mood = 'calm'; camera.recaler = true; jeu.changer('play'); },
    titre() {
      Sound.mood = 'calm'; $('toast').classList.remove('show');
      dessinerMenu({ campagne, sauvegarde, jouer: jeu.jouer, continuer: jeu.continuer });
      jeu.changer('title'); $('btn-start').focus({ preventScroll: true });
    },

    // ---------- Panneaux ----------
    panneau(etat, { surtitre, titre, corps, actions }) {
      $('panel-kicker').textContent = surtitre; $('panel-title').textContent = titre; $('panel-body').innerHTML = corps;
      const boite = $('panel-actions'); boite.textContent = '';
      boite.append(...actions.map(([libelle, fn]) => bouton(libelle, fn)));
      $('toast').classList.remove('show');
      jeu.changer(etat);
      $('panel').scrollTop = 0;
      boite.firstElementChild?.focus({ preventScroll: true });
    },
    pause() {
      if (jeu.etat !== 'play') return;
      noterBilan();
      jeu.panneau('pause', panneaux.pause(jeu.world, { reprendre: jeu.reprendre, brasier: jeu.auBrasier, aide: jeu.aide, titre: jeu.titre }));
    },
    aide() {
      if (jeu.etat === 'help') return jeu.fermerAide();
      if (jeu.etat === 'dead' || jeu.etat === 'win') return;
      retour = jeu.etat === 'title' ? 'title' : 'play';
      jeu.panneau('help', panneaux.aide(campagne, retour === 'title', jeu.fermerAide));
    },
    fermerAide() {
      if (retour === 'title') { jeu.changer('title'); $('btn-start').focus({ preventScroll: true }); } else jeu.reprendre();
    },
    defaite() { noterBilan(); jeu.panneau('dead', panneaux.defaite(jeu.world, { brasier: jeu.auBrasier, titre: jeu.titre })); },
    victoire() {
      const w = jeu.world, niveau = w.niveau, suivant = campagne[campagne.indexOf(niveau) + 1];
      const record = sauvegarde.record(`${niveau.id}.${w.mode}`, w.time);
      if (w.config.sauvegarde) { sauvegarde.terminer(niveau.id); suivie = false; }
      jeu.panneau('win', panneaux.victoire(w, {
        record, suivant,
        monter: () => jeu.monter(suivant, w.souls), rejouer: () => jeu.jouer(niveau, w.mode), titre: jeu.titre,
      }));
    },

    annoncer(texte, secondes = 2.2) {
      const el = $('toast'); el.textContent = texte; el.classList.add('show'); delaiMessage = secondes;
    },
    son() {
      const actif = Sound.enable(!Sound.on);
      document.querySelectorAll('[data-sound-state]').forEach((e) => { e.textContent = actif ? 'on' : 'off'; });
      document.querySelectorAll('[data-action="sound"]').forEach((e) => e.setAttribute('aria-pressed', String(actif)));
    },

    // ---------- Affichage ----------
    redimensionner() {
      const cadre = $('view').getBoundingClientRect();
      const w = Math.max(1, cadre.width), h = Math.max(1, cadre.height);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      echelle = Math.min(w / VIEW_MIN_W, h / VIEW_H) * dpr;
      const k = clamp(600 / Math.max(w, h), 0.5, 1.2);   // peinture basse résolution, grain pixel
      illustration = peindreTitre(Math.round(w * k), Math.round(h * k));
      camera.recaler = true;
    },
    rendre(horloge) {
      if (!illustration) return;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.imageSmoothingEnabled = false;
      if ($('stage').dataset.mode === 'title') return rendreTitre(horloge);
      dessinerMonde(g, canvas, jeu.world, camera, { echelle, enJeu: jeu.etat === 'play' });
      hud.afficher(jeu.world);
    },

    demarrer() {
      canvas = $('game'); g = canvas.getContext('2d');
      const actions = { help: jeu.aide, pause: jeu.pause, sound: jeu.son };
      document.querySelectorAll('[data-action]').forEach((el) => el.addEventListener('click', () => {
        actions[el.dataset.action]();
        if (jeu.etat === 'play') canvas.focus({ preventScroll: true });
      }));
      brancherClavier(jeu);
      tactile = brancherTactile(jeu);
      const absence = () => { jeu.toucheR = false; tactile.relacher(); input.clear(); jeu.pause(); };
      window.addEventListener('blur', absence);
      document.addEventListener('visibilitychange', () => { if (document.hidden) absence(); else boucle.reprendre(); });

      new ResizeObserver(() => { jeu.redimensionner(); jeu.rendre(0); }).observe($('view'));
      dessinerMenu({ campagne, sauvegarde, jouer: jeu.jouer, continuer: jeu.continuer });
      jeu.redimensionner();
      boucle = demarrerBoucle({
        enCours: () => jeu.etat === 'play',
        simuler: (dt) => jeu.world.update(dt),
        apresImage(dt) {
          maintienR = jeu.toucheR ? maintienR + dt : 0;
          if (maintienR > 0.65) { jeu.toucheR = false; jeu.auBrasier(); }
          if (delaiMessage > 0 && (delaiMessage -= dt) <= 0) $('toast').classList.remove('show');
        },
        rendre: jeu.rendre,
        mesure(fps) { if (jeu.etat === 'title') $('fps').textContent = `${fps} FPS · ${Math.round(1000 / Math.max(1, fps))} ms`; },
      });
      return jeu;
    },
  };

  function rendreTitre(horloge) {
    const t = reducedMotion ? 0 : horloge;
    g.drawImage(illustration, 0, 0, canvas.width, canvas.height);
    const k = canvas.width / illustration.width;
    g.setTransform(k, 0, 0, k, 0, 0);
    oiseaux(g, t, illustration.width, illustration.height);
    for (let i = 0; i < 5; i++) {
      const x = ((i * 190 + t * (6 + i * 2)) % (illustration.width + 300)) - 150;
      glow(g, x, illustration.height * (0.7 + (i % 3) * 0.045), 75, '150,170,195', 0.1);
    }
  }

  // ---------- Ce que le jeu annonce ----------
  events.on('son', ({ nom, options }) => Sound.play(nom, options));
  events.on('musique', (ambiance) => { Sound.mood = ambiance; });
  events.on('message', ({ texte, duree }) => jeu.annoncer(texte, duree));
  events.on('point.atteint', enregistrer);
  events.on('objet.ramasse', enregistrer);
  events.on('heros.mort', jeu.defaite);
  events.on('partie.gagnee', jeu.victoire);

  return jeu;
}

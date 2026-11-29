// Bandeau de jeu : ne touche la page que lorsqu'une valeur change
import { formatTime } from '../moteur/outils.js';
import { delaiEsquive } from '../gameplay/heros/pouvoirs.js';
import { $ } from './dom.js';
import T from './textes.fr.js';

export function creerHud() {
  let cache = {};
  const poser = (cle, valeur, appliquer) => { if (cache[cle] !== valeur) { cache[cle] = valeur; appliquer(valeur); } };
  const texte = (id) => (v) => { $(id).textContent = v; };
  return {
    vider() { cache = {}; },
    afficher(world) {
      const p = world.player, h = world.niveau.hud(world);
      poser('vie', p.hp, (v) => {
        [...$('pips').children].forEach((el, i) => el.classList.toggle('off', i >= v));
        $('pips').setAttribute('aria-label', T.vie(v));
      });
      poser('esquive', Math.round((1 - p.dashCd / delaiEsquive(world)) * 50) * 2, (v) => { $('dodge-fill').style.width = v + '%'; });
      poser('prete', p.dashCd <= 0, (v) => { $('dodge-label').textContent = v ? T.esquivePrete : T.esquiveEnCours; });
      poser('acte', h.acte, texte('act'));
      poser('compteur', h.compteur, texte('relics'));
      poser('boss', !!world.boss, (v) => $('bar').classList.toggle('boss', v));
      poser('barre', Math.round(h.barre * 400) / 4, (v) => { $('bar-fill').style.width = v + '%'; });
      poser('barreTitre', h.barreLabel, (v) => { $('bar').setAttribute('title', v); });
      poser('objectif', h.objectif, texte('objective'));
      poser('temps', formatTime(world.time), texte('time'));
      poser('ames', world.souls, (v) => { $('souls').textContent = T.ames(v); });
      poser('dagues', p.daggers, texte('ammo'));
    },
  };
}

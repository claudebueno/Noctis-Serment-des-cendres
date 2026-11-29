// Contenu des panneaux : pause, aide, défaite, victoire. Chaque fonction renvoie une description.
import { formatTime } from '../moteur/outils.js';
import T from './textes.fr.js';

export function pause(world, { reprendre, brasier, aide, titre }) {
  return {
    surtitre: world.niveau.hud(world).pause, titre: T.pause.surtitre, corps: `<p>${world.niveau.textes.pause}</p>`,
    actions: [[T.pause.reprendre, reprendre], [T.pause.brasier, brasier], [T.pause.regles, aide], [T.retourTitre, titre]],
  };
}

export function aide(campagne, depuisTitre, fermer) {
  const A = T.aide, [premier, ...autres] = campagne;
  const liste = (points) => `<ul>${points.map((p) => `<li>${p}</li>`).join('')}</ul>`;
  const corps = `<p>${premier.textes.aide.objectif}</p>
    <h3>${A.commandes}</h3>
    <dl>${A.touches.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
    <p>${A.tactile}</p>
    <h3>${A.nuit}</h3>
    ${liste([...A.points, ...premier.textes.aide.points])}
    ${autres.map((n) => (n.textes.aide ? `<h3>${n.textes.aide.titre}</h3>${liste(n.textes.aide.points)}` : '')).join('')}`;
  return { surtitre: A.surtitre, titre: A.titre, corps, actions: [[depuisTitre ? A.fermer : T.pause.reprendre, fermer]] };
}

export function defaite(world, { brasier, titre }) {
  const M = world.niveau.textes.mort;
  return {
    surtitre: `${formatTime(world.time)} · ${world.souls} âmes`, titre: M.titre, corps: `<p>${M.texte}</p>`,
    actions: [[world.config.relancer || T.reprendreBrasier, brasier], [T.retourTitre, titre]],
  };
}

export function victoire(world, { record, suivant, monter, rejouer, titre }) {
  const V = world.niveau.textes.victoire, annonce = suivant?.textes.annonce;
  const lignes = [[T.bilan.temps, formatTime(world.time)], [T.bilan.ames, world.souls], [T.bilan.chutes, world.deaths], world.niveau.bilan(world)];
  const corps = `<p>${V.texte}</p><dl>${lignes.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`
    + (record ? `<p><b>${T.bilan.record}</b></p>` : '') + (annonce ? `<p><i>${annonce.texte}</i></p>` : '');
  const actions = [[V.rejouer, rejouer], [T.retourTitre, titre]];
  if (annonce) actions.unshift([annonce.bouton, monter]);
  return { surtitre: V.surtitre, titre: V.titre, corps, actions };
}

// Écran titre : les entrées de menu et les records viennent de la campagne
import { formatTime } from '../moteur/outils.js';
import { $ } from './dom.js';
import T from './textes.fr.js';

const echapper = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

function entree({ libelle, note, principale }, id, action) {
  const b = document.createElement('button');
  b.type = 'button'; b.dataset.entree = id; b.className = principale ? 'cta' : 'duel';
  b.innerHTML = principale
    ? `<span>${echapper(libelle)}</span><span aria-hidden="true">→</span>`
    : `<span>${echapper(libelle)}</span><small>${echapper(note || '')}</small>`;
  if (principale) b.id = 'btn-start';
  b.addEventListener('click', action);
  return b;
}

// Point de reprise utilisable (le niveau et le mode existent toujours)
export function repriseValide(campagne, reprise) {
  const niveau = reprise && campagne.find((n) => n.id === reprise.niveau);
  return niveau?.modes[reprise.mode] ? { niveau, reprise } : null;
}

export function dessinerMenu({ campagne, sauvegarde, jouer, continuer }) {
  const boite = $('entries'), suite = repriseValide(campagne, sauvegarde.reprise());
  boite.textContent = '';
  for (const niveau of campagne) {
    for (const [mode, def] of Object.entries(niveau.modes)) {
      if (def.entree) boite.append(entree(def.entree, `${niveau.id}.${mode}`, () => jouer(niveau, mode)));
    }
  }
  if (suite) {
    // le parcours du brasier enregistré, sinon le premier
    const parcours = suite.niveau.parcours.find((p) => p.points?.some((q) => q.id === suite.reprise.point)) || suite.niveau.parcours[0];
    boite.firstElementChild.after(entree({ libelle: T.continuer, note: `${parcours.zone.nom} ↗︎` }, 'continuer', () => continuer(suite)));
  }

  const records = sauvegarde.lire().records, morceaux = [];
  for (const niveau of campagne) {
    for (const [mode, def] of Object.entries(niveau.modes)) {
      const t = records[`${niveau.id}.${mode}`];
      if (t >= 0) morceaux.push(`${def.record} ${formatTime(t)}`);
    }
  }
  $('record').hidden = !morceaux.length;
  $('record').textContent = T.records + morceaux.join(' · ');
}

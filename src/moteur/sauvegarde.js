// Sauvegarde versionnée : records et point de reprise, dans le stockage du navigateur
export const VERSION = 2;
const CLE = 'noctis.sauvegarde';
// records de la version 1.x, repris à la première lecture
const ANCIENS = { 'noctis.best': 'actes-1-3.aventure', 'noctis.bestDuel': 'actes-1-3.duel', 'noctis.bestActe4': 'acte-4.aventure' };
// MIGRATIONS[n] transforme une sauvegarde de version n en version n + 1
const MIGRATIONS = {};

const vide = () => ({ version: VERSION, records: {}, termines: [], reprise: null });

export function creerSauvegarde(stockage = globalThisStorage()) {
  let memoire = null, verrouillee = false;
  const brut = (cle) => { try { return stockage.getItem(cle); } catch { return null; } };

  const charger = () => {
    const texte = brut(CLE);
    if (texte) {
      try {
        let d = JSON.parse(texte);
        // une sauvegarde plus récente que le jeu n'est ni lue ni écrasée
        if (d.version > VERSION) { verrouillee = true; return vide(); }
        while (d.version < VERSION && MIGRATIONS[d.version]) d = MIGRATIONS[d.version](d);
        if (d.version === VERSION) return { ...vide(), ...d };
      } catch { /* illisible : on repart de zéro */ }
      return vide();
    }
    const d = vide();
    for (const [ancien, cle] of Object.entries(ANCIENS)) {
      const t = parseFloat(brut(ancien));
      if (t >= 0) d.records[cle] = t;
    }
    return d;
  };
  const donnees = () => memoire || (memoire = charger());
  const ecrire = () => {
    if (verrouillee) return;
    try { stockage.setItem(CLE, JSON.stringify(donnees())); } catch { /* stockage indisponible */ }
  };

  return {
    lire: donnees,
    // renvoie true si le temps est un nouveau record
    record(cle, temps) {
      if (donnees().records[cle] <= temps) return false;
      donnees().records[cle] = temps; ecrire(); return true;
    },
    reprise: () => donnees().reprise,
    enregistrerReprise(etat) { donnees().reprise = etat; ecrire(); },
    // le temps et les chutes de la partie en cours restent comptés même si l'on quitte entre deux brasiers
    majBilan(temps, chutes) {
      const r = donnees().reprise;
      if (!r) return;
      Object.assign(r, { temps, chutes }); ecrire();
    },
    // un acte gagné en partie « sauvegardée » n'a plus de point de reprise
    terminer(niveau) {
      const d = donnees();
      if (!d.termines.includes(niveau)) d.termines.push(niveau);
      if (d.reprise?.niveau === niveau) d.reprise = null;
      ecrire();
    },
  };
}

function globalThisStorage() {
  try { return globalThis.localStorage; } catch { return null; }
}

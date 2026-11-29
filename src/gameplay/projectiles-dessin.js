// Dagues, projectiles ennemis et ondes de choc
import { GROUND } from '../moteur/outils.js';
import { R, poly, glow } from '../moteur/dessin.js';

export function dessinerDague(g, d) {
  const f = Math.sign(d.vx), tip = f > 0 ? d.x + d.w : d.x;
  R(g, d.x + 2, d.y + 2, d.w - 4, 3, '#d5e2ea');
  poly(g, [tip, d.y + 3.5, tip - f * 6, d.y, tip - f * 6, d.y + 7], '#eef6fa');
  R(g, f > 0 ? d.x + 2 : d.x + d.w - 5, d.y, 3, 7, '#b49a6c');
}

function boule(g, s) {
  glow(g, s.x, s.y, s.r * 3, '255,130,50', 0.55);
  g.fillStyle = '#ffb45c'; g.beginPath(); g.arc(s.x, s.y, s.r, 0, 7); g.fill();
  R(g, s.x - 3, s.y - 3, 5, 5, '#fff0c0');
}

// Un genre de projectile = une entrée
const GENRES = {
  os(g, s, t) {
    g.save(); g.translate(s.x, s.y); g.rotate(t * 14);
    R(g, -8, -2, 16, 4, '#d8dccb'); R(g, -9, -4, 4, 8, '#d8dccb'); R(g, 5, -4, 4, 8, '#d8dccb'); g.restore();
  },
  feu: boule,
  braise: boule,
  note(g, s) {
    glow(g, s.x, s.y, s.r * 3, '170,140,255', 0.55);
    g.fillStyle = '#cfc2ff'; g.beginPath(); g.arc(s.x, s.y + 3, s.r * 0.7, 0, 7); g.fill();
    R(g, s.x + 3, s.y - 10, 3, 13, '#cfc2ff'); R(g, s.x + 3, s.y - 10, 9, 3, '#cfc2ff');
  },
};

export function dessinerProjectile(g, s, t) {
  if (s.delay > 0) {   // marque au sol avant une pluie de braises
    const a = 0.35 + Math.sin(t * 22) * 0.2;
    R(g, s.x - 14, GROUND - 3, 28, 3, `rgba(255,150,70,${a + 0.3})`);
    R(g, s.x - 1, GROUND - 30, 2, 24, `rgba(255,150,70,${a * 0.6})`);
    return;
  }
  GENRES[s.kind](g, s, t);
}

export function dessinerOnde(g, w, t, [corps, coeur] = ['#ff9a4c', '#ffe3a0']) {
  const base = w.y + w.h, h = w.h + Math.sin(t * 30) * 3;
  poly(g, [w.x - 16, base, w.x - 5, base - h * 0.6, w.x + Math.sign(w.vx) * 5, base - h - 5, w.x + 8, base - h * 0.5, w.x + 16, base], corps);
  poly(g, [w.x - 7, base, w.x, base - h * 0.7, w.x + 7, base], coeur);
}

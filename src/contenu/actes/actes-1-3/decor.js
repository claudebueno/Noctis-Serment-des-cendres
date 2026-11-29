// Décors des actes I à III : un thème par parcours
import { GROUND, VIEW_H, clamp, rng } from '../../../moteur/outils.js';
import { R, poly, glow, makeCanvas, reducedMotion } from '../../../moteur/dessin.js';
import { paintCastle, paintClouds, TONE_FAR } from '../../commun/chateau.js';

// début de chaque thème sur l'axe horizontal (les mêmes que les zones des parcours)
const THEMES = [
  { de: 0, zone: 'remparts', fond: 'horizon', colonnesSurFosses: false, lisses: true, croix: false, skyTop: '#0b141e', skyBot: '#132230', pillar: '#263b44', cap: '#3a4f57', rail: '#2c4049', banner: '#52303f', top: '#97a58b', mid: '#5e7169', block: '#344b54', joint: '#27383f' },
  { de: 3500, zone: 'nef', fond: 'ogives', colonnesSurFosses: false, lisses: true, croix: false, skyTop: '#100f1f', skyBot: '#1e1b33', pillar: '#2a2944', cap: '#43405f', rail: '#33304e', banner: '#2f3f5c', top: '#a29bab', mid: '#686079', block: '#393755', joint: '#2a2840' },
  { de: 7150, zone: 'sanctuaire', fond: 'rosace', colonnesSurFosses: false, lisses: false, croix: true, braises: true, skyTop: '#170c10', skyBot: '#2c151a', pillar: '#37262d', cap: '#57393c', rail: '#432d33', banner: '#6b2a2f', top: '#c0a27e', mid: '#84604f', block: '#483238', joint: '#33232a' },
];
// sur les remparts, les colonnes restent dressées au-dessus des fosses
THEMES[0].colonnesSurFosses = true;

const theme = (x) => THEMES.findLast((th) => x >= th.de) || THEMES[0];
const themeHeros = (world) => theme(world.player.x + world.player.w / 2);
let horizon = null;

// Bande d'horizon répétable pour le jeu
function peindreHorizon() {
  const w = 1600, h = 380, c = makeCanvas(w, h), g = c.getContext('2d'), rnd = rng(23);
  paintClouds(g, rnd, w - 80, 20, 180, 40, 'rgba(70,95,125,.055)');
  for (const [y, color] of [[270, '#121d29'], [312, '#0f1823']]) {
    const pts = [0, h];
    for (let x = 0; x <= w; x += 20) {
      const k = (x / w) * Math.PI * 2;
      pts.push(x, y + Math.sin(k * 5 + y) * 26 + Math.sin(k * 13) * 12 + (x === 0 || x === w ? 0 : (rnd() - 0.5) * 12));
    }
    pts.push(w, h); poly(g, pts, color);
  }
  glow(g, 700, 150, 240, '70,100,135', 0.22);
  paintCastle(g, 720, 268, 0.9, TONE_FAR, 0.09, 31);
  paintClouds(g, rnd, w - 80, 300, 360, 24, 'rgba(90,115,140,.05)');
  return c;
}

function lointain(g, fond, camX, w, top, t) {
  if (fond === 'horizon') {
    horizon = horizon || peindreHorizon();
    const off = -((camX * 0.14) % horizon.width);
    for (let x = off; x < w; x += horizon.width) g.drawImage(horizon, x, 0);
    for (let i = 0; i < 40; i++) {
      const x = ((i * 263 - camX * 0.05) % w + w) % w, y = ((i * 97) % (200 + top)) - top + 20;
      R(g, x, y, 1, 1, i % 7 === 0 && Math.sin(t * 2 + i) > 0.6 ? '#cfd8e0' : '#4b6070');
    }
    return;
  }
  const span = fond === 'ogives' ? 260 : 340, off = -((camX * 0.35) % span);
  for (let x = off - span; x < w + span; x += span) {
    const mx = x + span / 2;
    if (fond === 'ogives') {
      // ogives et vitraux de la nef
      poly(g, [mx - 60, GROUND, mx - 60, 170, mx - 40, 115, mx, 82, mx + 40, 115, mx + 60, 170, mx + 60, GROUND], '#16152a');
      glow(g, mx, 200, 110, '100,110,200', 0.16);
      const glass = ['#34457a', '#5a3a6e', '#2f5b6e', '#6e3a4a'];
      for (let c = 0; c < 3; c++) {
        for (let r = 0; r < 6; r++) R(g, mx - 29 + c * 21, 150 + r * 19 + (c === 1 ? -16 : 0), 16, 16, glass[(c + r * 2 + Math.abs(Math.round((x + camX * 0.35) / span))) % 4]);
        poly(g, [mx - 29 + c * 21, 149 + (c === 1 ? -16 : 0), mx - 21 + c * 21, 135 + (c === 1 ? -16 : 0), mx - 13 + c * 21, 149 + (c === 1 ? -16 : 0)], glass[c]);
      }
      R(g, x - 14, -top, 28, GROUND + top, '#121123');
    } else {
      // rosace du sanctuaire
      glow(g, mx, 170, 130, '210,80,60', 0.18 + Math.sin(t * 1.7) * 0.03);
      g.fillStyle = '#1c0f14'; g.beginPath(); g.arc(mx, 170, 68, 0, 7); g.fill();
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        g.fillStyle = i % 2 ? '#6d2a2c' : '#8a4a2e';
        g.beginPath(); g.moveTo(mx, 170); g.arc(mx, 170, 58, a + 0.06, a + 0.46); g.closePath(); g.fill();
      }
      g.fillStyle = '#c78a4a'; g.beginPath(); g.arc(mx, 170, 14, 0, 7); g.fill();
      R(g, x - 18, -top, 36, GROUND + top, '#1a0e13');
    }
  }
}

function colonnade(g, niveau, camX, w, t) {
  const span = 205, first = Math.floor((camX - span) / span);
  for (let i = first; i * span < camX + w + span; i++) {
    const x = i * span + 85;
    if (x < 0 || niveau.portes.some((q) => x > q.x - 80 && x < q.x + 60)) continue;
    const th = theme(x), capY = 31;
    if (!th.colonnesSurFosses && !niveau.sols.some(({ de, a }) => x > de && x < a)) continue;
    const sx = x;
    R(g, sx, capY + 18, 27, GROUND - capY - 18, th.pillar);
    R(g, sx - 9, capY, 45, 18, th.cap);
    if (th.lisses) { R(g, sx + 29, 52, 145, 4, th.rail); R(g, sx + 29, 78, 145, 2, th.rail); }
    if (th.croix || i % 4 !== 3) {
      const bx = sx + 45, sway = Math.sin(t * 1.4 + i) * 2;
      poly(g, [bx, 82, bx + 44, 82, bx + 44 + sway, 170, bx + 22 + sway, 156, bx + sway, 170], th.banner);
      if (th.croix) { R(g, bx + 20, 100, 4, 34, '#c9a05a'); R(g, bx + 13, 108, 18, 4, '#c9a05a'); }
    }
  }
}

function sols(g, liste, camX, w, bottom) {
  // pieux au fond des fosses
  for (let i = 0; i < liste.length - 1; i++) {
    const a = liste[i].a, b = liste[i + 1].de;
    if (b < camX || a > camX + w) continue;
    R(g, a, GROUND + 32, b - a, bottom - GROUND - 32, '#0a141c');
    for (let x = a + 6; x < b - 12; x += 21) {
      poly(g, [x, GROUND + 80, x + 7, GROUND + 50, x + 14, GROUND + 80], '#46565c');
      R(g, x + 6, GROUND + 56, 1, 20, '#6c7c80');
    }
    R(g, a, GROUND + 80, b - a, bottom - GROUND - 80, '#101c24');
  }
  for (const { de: a, a: b } of liste) {
    if (b < camX || a > camX + w) continue;
    for (let x = Math.max(a, Math.floor((camX - 60) / 43) * 43); x < Math.min(b, camX + w + 43); ) {
      const next = Math.min(b, (Math.floor(x / 43) + 1) * 43), th = theme(x);
      R(g, x, GROUND, next - x, bottom - GROUND, th.block);
      for (let y = GROUND + 10, row = 0; y < bottom; y += 23, row++) {
        R(g, x, y, next - x, 2, th.joint);
        R(g, x, y + 2, next - x, 1, th.mid + '55');
      }
      if (x % 43 === 0) R(g, x, GROUND + 10, 2, bottom - GROUND, th.joint);
      R(g, x, GROUND, next - x, 5, th.top); R(g, x, GROUND + 5, next - x, 4, th.mid);
      x = next;
    }
  }
}

function plateforme(g, x, y, w, mobile) {
  const th = theme(x);
  R(g, x, y, w, 5, th.top); R(g, x, y + 5, w, 5, th.mid); R(g, x, y + 10, w, 8, th.block);
  if (mobile) {
    R(g, x + 6, y + 18, w - 12, 3, th.joint);
    for (const cx of [x + 10, x + w - 12]) for (let yy = y - 8; yy > -200; yy -= 10) R(g, cx, yy, 2, 6, '#2a3a42');
  } else poly(g, [x + w * 0.38, y + 18, x + w * 0.62, y + 18, x + w * 0.62, y + 30], th.block);
}

export default {
  // ciel et lointain, en coordonnées d'écran
  fond(g, { world, camX, camY, vw, vh, shx, shy }) {
    const th = themeHeros(world), top = vh - VIEW_H;
    g.translate(shx, top + shy);
    const ciel = g.createLinearGradient(0, -(top + 10), 0, GROUND);
    ciel.addColorStop(0, th.skyTop); ciel.addColorStop(1, th.skyBot);
    g.fillStyle = ciel; g.fillRect(0, -(top + 10), vw + 20, vh + 20);
    lointain(g, th.fond, camX, vw, top, world.t);
  },

  arriere(g, { world, camX, vw }) { colonnade(g, world.niveau, camX, vw, world.t); },

  terrain(g, { world, camX, camY, vw, vh, vu }) {
    sols(g, world.niveau.sols, camX, vw, camY + vh + 12);
    for (const q of world.niveau.plateformes) if (vu(q.x, q.y, q.w)) plateforme(g, q.x, q.y, q.w);
  },

  mobile(g, m) { plateforme(g, m.x, m.y, m.w, true); },

  // braises en suspension dans le sanctuaire
  apres(g, { world, camX, camY, vw }) {
    if (!themeHeros(world).braises || reducedMotion) return;
    const t = world.t;
    for (let i = 0; i < 26; i++) {
      const x = camX + ((i * 151 + t * (8 + (i % 5) * 4)) % vw), y = GROUND - ((i * 83 + t * (18 + (i % 4) * 9)) % (GROUND - camY));
      R(g, x, y, 2, 2, 'rgba(255,160,90,.6)');
    }
  },

  // lumière de l'aube après la victoire
  voile(world) {
    return world.bossDead ? `rgba(255,225,175,${clamp((2.6 - world.winTimer) / 2.6, 0, 1) * 0.42})` : null;
  },
};

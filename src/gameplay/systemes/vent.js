// Rafales entre deux altitudes (niveau.vent = { bas, haut }), annoncées par les étendards
import { clamp } from '../../moteur/outils.js';
import { R, poly } from '../../moteur/dessin.js';

function rafales(g, wind, zone, largeur, camX, camY, vw, vh, t) {
  if (wind.phase !== 'warn' && wind.phase !== 'blow') return;
  const strong = wind.phase === 'blow', n = strong ? 34 : 10;
  for (let i = 0; i < n; i++) {
    const x = camX + ((((i * 173 + wind.dir * t * (strong ? 620 : 150)) % vw) + vw) % vw), y = camY + ((i * 89) % vh);
    R(g, x, y, strong ? 40 : 18, 1.5, `rgba(200,225,230,${strong ? 0.4 : 0.25})`);
  }
  // étendards : ils annoncent la direction de la rafale
  for (let y = zone.bas - 80; y > zone.haut; y -= 170) {
    for (const x of [6, largeur - 12]) {
      const reach = wind.dir * (strong ? 46 : 24) + Math.sin(t * 20 + y) * 4;
      R(g, x + 2, y - 4, 3, 46, '#8a7048');
      poly(g, [x + 4, y, x + 4 + reach, y + 8, x + 4 + reach * 0.7, y + 16, x + 4 + reach, y + 26, x + 4, y + 30], '#7a3340');
    }
  }
}

export default {
  reglages: 'vent',

  creer(world) { world.wind = { clock: 0, phase: 'calm', dir: 1 }; },

  apresHeros(world, dt) {
    const w = world.wind, p = world.player, feet = p.y + p.h, V = world.niveau.reglages.vent, zone = world.niveau.vent;
    if (!(feet <= zone.bas + 1 && feet > zone.haut)) { w.clock = 0; w.phase = 'off'; return; }
    w.clock += dt;
    const total = V.calme + V.alerte + V.souffle, t = w.clock % total;
    const phase = t < V.calme ? 'calm' : t < V.calme + V.alerte ? 'warn' : 'blow';
    w.dir = Math.floor(w.clock / total) % 2 ? 1 : -1;
    if (phase === 'blow' && w.phase !== 'blow') world.sound('rafale');
    w.phase = phase;
    if (phase === 'blow' && !world.swing && p.dash <= 0) {
      p.x = clamp(p.x + w.dir * V.force * (p.ground ? V.auSol : 1) * dt, 0, world.niveau.largeur - p.w);
    }
  },

  dessinerFond(g, world, { camX, camY, vw, vh }) {
    rafales(g, world.wind, world.niveau.vent, world.niveau.largeur, camX, camY, vw, vh, world.t);
  },
};

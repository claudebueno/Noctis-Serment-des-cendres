// Décor du beffroi : mur à ogives, mécanismes, poutres
import { GROUND, clamp } from '../../../moteur/outils.js';
import { R, poly, rouage } from '../../../moteur/dessin.js';

const LARGEUR = 720, HORLOGE_Y = -2465;

function mur(g, camY, vw, vh, t, dawn) {
  const gr = g.createLinearGradient(0, 0, 0, vh);
  gr.addColorStop(0, dawn > 0 ? '#2b2130' : '#0b1114'); gr.addColorStop(1, dawn > 0 ? '#6a4436' : '#152023');
  g.fillStyle = gr; g.fillRect(-20, -20, vw + 40, vh + 40);
  const span = 330, off = -((camY * 0.4) % span);
  for (let k = -1, y = off - span; y < vh + span; y += span, k++) {
    const n = Math.abs(Math.floor((camY * 0.4) / span) + k);
    for (let i = 0; i < 4; i++) {
      const x = vw * (0.14 + i * 0.25);
      if ((i + n) % 2) {
        poly(g, [x - 28, y + 190, x - 28, y + 80, x, y + 42, x + 28, y + 80, x + 28, y + 190], dawn > 0 ? '#c98a5a' : '#1d3040');
        R(g, x - 2, y + 56, 4, 134, '#10181c'); R(g, x - 28, y + 120, 56, 4, '#10181c');
      } else rouage(g, x, y + 140, 54 + ((i + n) % 3) * 16, t * 0.25 * (i % 2 ? 1 : -1), 'rgba(120,98,62,.17)');
    }
  }
}

function parois(g, camX, camY, vw, vh) {
  const W = LARGEUR;
  for (const [from, to, edge] of [[camX - 20, 0, -8], [W, camX + vw + 20, 0]]) {
    if (to <= from) continue;
    R(g, from, camY - 20, to - from, vh + 40, '#1a2225');
    for (let y = Math.floor((camY - 40) / 34) * 34; y < camY + vh + 40; y += 34) {
      R(g, from, y, to - from, 2, '#10171a');
      for (let x = Math.floor(from / 62) * 62 + (Math.abs(y / 34) % 2) * 31; x < to; x += 62) if (x > from) R(g, x, y, 2, 34, '#10171a');
    }
    R(g, edge === 0 ? W : -8, camY - 20, 8, vh + 40, '#6d5a3c');
  }
  const cy = HORLOGE_Y;
  if (cy > camY - 200 && cy < camY + vh + 200) {
    g.strokeStyle = 'rgba(200,172,112,.28)'; g.lineWidth = 6; g.beginPath(); g.arc(360, cy, 130, 0, 7); g.stroke();
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; R(g, 360 + Math.cos(a) * 112 - 3, cy + Math.sin(a) * 112 - 3, 6, 6, 'rgba(200,172,112,.4)'); }
    g.strokeStyle = 'rgba(200,172,112,.45)'; g.lineWidth = 5; g.beginPath(); g.moveTo(360, cy); g.lineTo(360, cy - 92); g.moveTo(360, cy); g.lineTo(416, cy + 34); g.stroke();
  }
}

function poutre(g, x, y, w) {
  R(g, x, y, w, 4, '#c2a56a'); R(g, x, y + 4, w, 10, '#4a3a2c'); R(g, x, y + 14, w, 3, '#2d241d');
  for (let i = x + 8; i < x + w - 4; i += 28) R(g, i, y + 7, 3, 3, '#a98c58');
}

export default {
  fond(g, { world, camY, vw, vh }) { mur(g, camY, vw, vh, world.t, world.winTimer ? 1 : 0); },

  arriere(g, { camX, camY, vw, vh }) { parois(g, camX, camY, vw, vh); },

  terrain(g, { world, camY, vh, vu }) {
    if (vu(0, GROUND, LARGEUR)) { poutre(g, 0, GROUND, LARGEUR); R(g, 0, GROUND + 17, LARGEUR, camY + vh - GROUND, '#161d20'); }
    for (const q of world.niveau.plateformes) {
      if (!vu(q.x, q.y, q.w)) continue;
      poutre(g, q.x, q.y, q.w);
      // hachures rouges sous une trappe scellée
      if (q.palier && !world.unlocked.has(q.porte)) for (let x = 6; x < q.w; x += 24) R(g, x, q.y + 17, 12, 4, '#8a4a48');
    }
  },

  mobile(g, m, t) {
    for (const x of [m.x + 14, m.x + m.w - 16]) for (let y = m.y - 8; y > m.y - 90; y -= 10) R(g, x, y, 2, 6, '#5b5546');
    rouage(g, m.x + m.w / 2, m.y + 24, 11, m.frozen > 0 ? 0 : t * 2 * m.dir, m.frozen > 0 ? '#8fb3ad' : '#8a7048');
    poutre(g, m.x, m.y, m.w);
    if (m.frozen > 0) R(g, m.x, m.y, m.w, 4, '#a8dcd2');
  },

  voile(world) {
    return world.winTimer ? `rgba(255,220,165,${world.winTimer < 0 ? 0.45 : clamp((3.5 - world.winTimer) / 3.5, 0, 1) * 0.45})` : null;
  },
};

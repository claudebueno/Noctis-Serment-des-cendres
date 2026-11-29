// Illustration de l'écran titre
import { clamp, rng } from '../moteur/outils.js';
import { R, poly, glow, makeCanvas } from '../moteur/dessin.js';
import { paintCastle, paintClouds, TONE_TITLE } from '../contenu/commun/chateau.js';

// Illustration de l'écran titre (peinte une fois, à basse résolution)
export function peindreTitre(w, h) {
  const c = makeCanvas(w, h), g = c.getContext('2d'), rnd = rng(5);
  const sky = g.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#0b1220'); sky.addColorStop(0.45, '#243248'); sky.addColorStop(0.72, '#2b3a4e'); sky.addColorStop(1, '#0a0f18');
  g.fillStyle = sky; g.fillRect(0, 0, w, h);
  paintClouds(g, rnd, w, 0, h * 0.55, 46, 'rgba(110,130,160,.07)');
  paintClouds(g, rnd, w, h * 0.05, h * 0.4, 20, 'rgba(8,13,24,.2)');
  for (let i = 0; i < 70; i++) R(g, rnd() * w, rnd() * h * 0.4, 1, 1, 'rgba(220,225,240,.35)');
  const wide = w > h * 1.2;
  const base = h * (wide ? 0.66 : 0.64);
  const s = clamp(Math.min((base - 8) / 285, w / (wide ? 400 : 290)), 0.35, 2.2);
  const cx = w * (wide ? 0.72 : 0.74);
  glow(g, cx - 20 * s, base - 100 * s, 230 * s, '140,165,205', 0.32);
  paintClouds(g, rnd, w, base - 190 * s, base - 70 * s, 16, 'rgba(160,180,210,.07)');
  // montagnes lointaines
  const ridge = (y, amp, color) => {
    const pts = [0, h];
    for (let x = 0; x <= w + 12; x += 12) pts.push(x, y + (rnd() - 0.5) * amp + Math.sin(x * 0.025) * amp);
    pts.push(w, h); poly(g, pts, color);
  };
  ridge(h * 0.66, 12, '#17202e');
  paintCastle(g, cx, base, s, TONE_TITLE, 0.17);
  // étendard rouge
  R(g, cx + 30 * s, base - 168 * s, 8 * s, 48 * s, '#6e2630');
  poly(g, [cx + 30 * s, base - 120 * s, cx + 34 * s, base - 110 * s, cx + 38 * s, base - 120 * s], '#6e2630');
  paintClouds(g, rnd, w, h * 0.66, h * 0.8, 26, 'rgba(150,168,190,.09)');
  // pont-aqueduc en ruine au premier plan
  const mist = g.createLinearGradient(0, h * 0.72, 0, h);
  mist.addColorStop(0, 'rgba(110,135,165,0)'); mist.addColorStop(0.5, 'rgba(110,135,165,.34)'); mist.addColorStop(1, 'rgba(40,55,75,.2)');
  g.fillStyle = mist; g.fillRect(0, h * 0.72, w, h * 0.28);
  const by = h * 0.79, aw = Math.max(34, 52 * s);
  const bx = w * 0.18;
  for (let x = bx; x < w + aw; x += aw) {
    const jag = (rnd() - 0.5) * 7 * s;
    g.fillStyle = '#0e141e'; g.beginPath();
    g.rect(x, by + jag, aw + 1, h - by);
    g.moveTo(x + aw * 0.14, h); g.lineTo(x + aw * 0.14, by + 34 * s);
    g.arc(x + aw * 0.5, by + 34 * s, aw * 0.36, Math.PI, 0); g.lineTo(x + aw * 0.86, h); g.closePath();
    g.fill('evenodd');
    R(g, x, by + jag, aw, 2, '#34404f');
    for (let i = 0; i < 5; i++) if (rnd() < 0.7) R(g, x + i * aw / 5, by + jag - 5 * s, aw / 9, 5 * s, '#111826');
    for (let i = 0; i < 16; i++) R(g, x + rnd() * aw, by + 5 + rnd() * 16 * s, 4, 1.5, '#222d3b');
  }
  // vigne rouge
  for (let i = 0; i < 520; i++) {
    const t = rnd(), x = w - t * t * w * 0.42 - rnd() * 20, y = by + 4 + (1 - t) * rnd() * (h - by) * 0.7 + t * rnd() * 14;
    R(g, x, y, 1 + rnd() * 3, 1 + rnd() * 2, ['#4c1c24', '#6b2429', '#33151f', '#823230'][(rnd() * 4) | 0]);
  }
  const fade = g.createLinearGradient(0, h * 0.84, 0, h);
  fade.addColorStop(0, 'rgba(7,10,17,0)'); fade.addColorStop(1, 'rgba(7,10,17,.85)');
  g.fillStyle = fade; g.fillRect(0, h * 0.84, w, h * 0.16);
  return c;
}

export function oiseaux(g, t, w, h) {
  g.strokeStyle = '#0a0f18'; g.lineWidth = 1.5;
  for (let i = 0; i < 6; i++) {
    const x = ((i * 137 + t * (12 + i * 2)) % (w + 80)) - 40, y = h * (0.12 + (i % 3) * 0.09) + Math.sin(t + i) * 6;
    const f = Math.sin(t * 6 + i * 2) * 3;
    g.beginPath(); g.moveTo(x - 6, y - f); g.lineTo(x, y); g.lineTo(x + 6, y - f); g.stroke();
  }
}

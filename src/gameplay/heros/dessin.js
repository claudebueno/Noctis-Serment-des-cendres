// Le Veilleur
import { clamp } from '../../moteur/outils.js';
import { R, poly } from '../../moteur/dessin.js';

export function dessinerHeros(g, p, t, whipLen) {
  g.save();
  g.translate(Math.round(p.x + p.w / 2), Math.round(p.y + p.h));
  g.scale(p.face, 1);
  if (p.dead) { g.rotate(-1.45); g.translate(0, -4); }
  const run = p.ground && Math.abs(p.vx) > 20, step = run ? Math.sin(t * 16) * 5 : p.ground ? 0 : 4;
  const flap = Math.sin(t * (run ? 13 : 3)) * 3 + (run || !p.ground ? 8 : 0);
  poly(g, [-5, -34, -17 - flap, -8 - (p.ground ? 0 : 6), -9 - flap * 0.4, -7, -3, -17], '#8f3a40');
  R(g, -8 - step * 0.5, -15, 6, 13, '#2d3a45'); R(g, 2 + step * 0.5, -15, 6, 13, '#394753');
  R(g, -9 - step, -3, 9, 3, '#b49a6c'); R(g, 1 + step, -3, 9, 3, '#c9ad7a');
  R(g, -8, -33, 16, 18, '#4b5d69'); R(g, -8, -33, 5, 18, '#3a4954'); R(g, -9, -18, 18, 4, '#b49a6c');
  R(g, -6, -42, 12, 9, '#dcc29c'); R(g, 2, -39, 2, 2, '#1a1a20'); R(g, -7, -42, 3, 7, '#5a3a30');
  R(g, -12, -45, 25, 4, '#5a3236'); R(g, -7, -52, 14, 8, '#472a30'); R(g, -7, -46, 14, 2, '#c9a05a');
  const a = p.attack;
  if (a > 0) {
    const k = p.attackTime / p.attackDur;
    if (k < 0.28) {            // armé : lanière en arrière
      R(g, -12, -34, 8, 5, '#c9b68a');
      g.strokeStyle = '#b8945a'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-11, -32);
      g.quadraticCurveTo(-34, -52, -44, -26); g.stroke();
    } else {
      R(g, 5, -32, 11, 5, '#c9b68a');
      const ext = clamp((k - 0.28) / 0.2, 0, 1), len = whipLen * ext, sag = k > 0.72 ? (k - 0.72) * 80 : 0;
      g.strokeStyle = p.burning ? '#ffb45c' : '#d8b878'; g.lineWidth = 3; g.lineCap = 'round';
      g.beginPath(); g.moveTo(15, -30);
      g.quadraticCurveTo(15 + len * 0.5, -36 + sag, 11 + len, -29 + sag * 1.4); g.stroke();
      R(g, 9 + len, -31 + sag * 1.4, 5, 4, p.burning ? '#ffe0a0' : '#f0e0b8');
    }
  } else {
    R(g, 5, -31, 5, 12, '#c9b68a');
    g.strokeStyle = '#b8945a'; g.lineWidth = 2; g.beginPath(); g.moveTo(8, -20);
    g.bezierCurveTo(26, -18, 24, 2, 11, -3); g.bezierCurveTo(5, -6, 8, -12, 14, -9); g.stroke();
  }
  g.restore();
}

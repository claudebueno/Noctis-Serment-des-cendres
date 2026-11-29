// Automate horloger : son bouclier pare de face, il se retourne lentement
import { clamp } from '../../moteur/outils.js';
import { R, rouage } from '../../moteur/dessin.js';
export default {
  stats: { w: 28, h: 48, hp: 4, souls: 220, vitesse: 45, delaiDemiTour: 0.7 },
  porteeY: 600,

  pare(world, e) {
    const p = world.player;
    if (Math.sign(p.x + p.w / 2 - (e.x + e.w / 2)) !== e.face) return false;
    world.sound('parade');
    world.burst(e.x + e.w / 2 + e.face * 14, e.y + 24, '#ffe3a0', 8, 140);
    return true;
  },

  maj(world, e, dt, { dx }) {
    const p = world.player;
    const sees = Math.abs(dx) < 260 && Math.abs(p.y + p.h - (e.y + e.h)) < 60;
    let wanted = e.face;
    if (sees) wanted = Math.sign(dx) || e.face;
    else if (e.x + e.w / 2 >= e.max) wanted = -1;
    else if (e.x + e.w / 2 <= e.min) wanted = 1;
    // le demi-tour est lent : c'est le moment de frapper dans le dos
    if (wanted !== e.face) { e.turn += dt; if (e.turn >= e.delaiDemiTour) { e.face = wanted; e.turn = 0; } e.moving = false; return; }
    e.turn = 0;
    const nx = clamp(e.x + e.face * e.vitesse * dt, e.min - e.w / 2, e.max - e.w / 2);
    e.moving = Math.abs(nx - e.x) > 0.1; e.x = nx;
  },

  dessiner(g, e, t) {
    const s = e.moving ? Math.sin(t * 8) * 3 : 0;
    R(g, -9 - s, -14, 6, 14, '#5b5148'); R(g, 3 + s, -14, 6, 14, '#756858');
    R(g, -12, -36, 23, 23, '#8a7048'); R(g, -12, -36, 7, 23, '#6a553a');
    rouage(g, -2, -25, 6, t * 3, '#d3a96a');
    R(g, -8, -48, 16, 12, '#a08555'); R(g, 1, -44, 6, 3, e.turn > 0 ? '#ff8a70' : '#a8dcd2');
    rouage(g, -13, -30, 7, -t * 4, '#6c747a');
    R(g, 10, -42, 7, 36, '#9aa7ad'); R(g, 12, -40, 3, 32, '#d0dade'); R(g, 10, -26, 7, 4, '#d3a96a');
  },
};

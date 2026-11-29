// Corbeau voleur : prend des dagues, les rend quand on l’abat
import { clamp, lerp, overlap } from '../../moteur/outils.js';
import { R, poly } from '../../moteur/dessin.js';
import { daguesMax } from '../heros/pouvoirs.js';
export default {
  stats: { w: 28, h: 20, hp: 2, souls: 120, vitesse: 190, vol: 3 },
  porteeY: 600,
  contact: false,           // le contact est un vol, géré ci-dessous

  maj(world, e, dt, { dx, dy, dist }) {
    const p = world.player, d = dist || 1;
    e.face = Math.sign(e.state === 'flee' ? e.vx : dx) || 1;
    if (e.state === 'idle') {
      e.x = lerp(e.x, e.ox + Math.sin(world.t * 1.1 + e.seed) * 60, dt * 1.5);
      e.y = lerp(e.y, e.oy + Math.sin(world.t * 2.4 + e.seed) * 10, dt * 1.5);
      if (e.cd <= 0 && d < 260) { e.state = 'swoop'; e.cd = 1.8; world.sound('warn'); }
    } else if (e.state === 'swoop') {
      e.vx = lerp(e.vx, dx / d * e.vitesse, dt * 4); e.vy = lerp(e.vy, dy / d * e.vitesse, dt * 4);
      e.x += e.vx * dt; e.y += e.vy * dt;
      if (e.cd <= 0) { e.state = 'idle'; e.cd = 2; }
    } else {
      e.x = clamp(e.x + e.vx * dt, 10, world.niveau.largeur - 40); e.y += e.vy * dt;
      if (e.cd <= 0) { e.state = 'idle'; e.cd = 3; }
    }
    if (!overlap(p, e) || p.inv > 0 || p.dash > 0 || e.state !== 'swoop') return;
    if (p.daggers > 0) {
      const n = Math.min(e.vol, p.daggers);
      p.daggers -= n; e.loot += n; world.sound('dagger');
      world.say('daguesVolees', 2.4, n);
    } else world.hurt(1, e.x + e.w / 2);
    Object.assign(e, { state: 'flee', cd: 1.6, vx: (dx > 0 ? -1 : 1) * 120, vy: -90 });
  },

  mort(world, e) {
    if (!e.loot) return;
    world.player.daggers = Math.min(daguesMax(world), world.player.daggers + e.loot);
    world.say('daguesReprises', 1.6); e.loot = 0;
  },

  dessiner(g, e, t) {
    const f = Math.sin(t * 15 + e.seed) * 8;
    poly(g, [-3, -12, -17, -18 - f, -26, -9 - f * 0.6, -13, -7, -4, -5], '#2b2b3a');
    poly(g, [-2, -12, 6, -23 - f, 14, -19 - f * 0.6, 6, -8], '#3a3a4e');
    R(g, -9, -13, 18, 9, '#34344a'); R(g, 6, -18, 9, 8, '#45455e');
    poly(g, [15, -16, 23, -13, 15, -11], '#d3a96a'); R(g, 10, -16, 3, 2, '#ffe3a0');
    poly(g, [-9, -9, -19, -3, -8, -5], '#2b2b3a');
    if (e.loot) { R(g, 18, -10, 2, 10, '#d5e2ea'); R(g, 16, -3, 6, 2, '#b49a6c'); }
  },
};

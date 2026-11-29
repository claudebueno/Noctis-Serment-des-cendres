// Fouet-grappin : s'accrocher aux anneaux (niveau.anneaux), se balancer, s'élancer.
import { clamp, lerp } from '../../moteur/outils.js';
import { R, glow } from '../../moteur/dessin.js';

const reglages = (world) => world.niveau.reglages.grappin;

// Anneau le plus proche, au-dessus du héros et à portée
export function cible(world) {
  const p = world.player, cx = p.x + p.w / 2, cy = p.y + p.h / 2;
  let best = null, dist = reglages(world).portee;
  for (const ring of world.niveau.anneaux) {
    const d = Math.hypot(cx - ring.x, cy - ring.y);
    if (ring.y < cy - 12 && d <= dist) { best = ring; dist = d; }
  }
  return best;
}

function accrocher(world) {
  const p = world.player, input = world.input;
  if (!input.pressed.whip || p.stun > 0 || p.dash > 0 || p.dead) return false;
  const ring = cible(world);
  if (!ring) return false;
  input.take('whip'); input.take('jump');
  const dx = p.x + p.w / 2 - ring.x, dy = p.y + p.h / 2 - ring.y;
  const len = clamp(Math.hypot(dx, dy), ...reglages(world).corde);
  const a = Math.atan2(dx, dy);
  world.swing = { ring, len, a, av: (p.vx / len) * 0.6 };
  Object.assign(p, { attack: 0, ground: false, rider: null, buffer: 0, coyote: 0, boost: false });
  world.sound('crochet');
  return true;
}

export function lacher(world, elan) {
  const p = world.player;
  world.swing = null;
  Object.assign(p, { vy: elan ? reglages(world).saut : 0, jumps: 1, airDash: true, boost: elan, coyote: 0, buffer: 0 });
  if (elan) { world.sound('jump2'); world.burst(p.x + p.w / 2, p.y + p.h, '#c9b68a', 8, 90, 80); }
}

function balancer(world, dt) {
  const s = world.swing, p = world.player, input = world.input, G = reglages(world);
  for (const k of ['inv', 'stun', 'dashCd', 'throwCd']) p[k] = Math.max(0, p[k] - dt);
  if (input.take('jump')) return lacher(world, true);
  if (input.take('whip')) return lacher(world, false);
  if (input.pressed.dash) return lacher(world, false);   // l'élan s'enchaîne à l'image suivante
  input.take('dagger');
  const dir = (input.held.right ? 1 : 0) - (input.held.left ? 1 : 0);
  if (dir) p.face = dir;
  s.av += (-(G.gravite / s.len) * Math.sin(s.a) + dir * G.elan) * dt;
  s.av *= 0.99;
  s.a = clamp(s.a + s.av * dt, -G.angleMax, G.angleMax);
  s.len = lerp(s.len, G.cordeRepos, Math.min(1, dt * 3));
  p.x = clamp(s.ring.x + Math.sin(s.a) * s.len - p.w / 2, 0, world.niveau.largeur - p.w);
  p.y = s.ring.y + Math.cos(s.a) * s.len - p.h / 2;
  p.vx = 0; p.vy = 0; p.ground = false;
}

function anneau(g, ring, active, t) {
  for (let y = ring.y - 14; y > ring.y - 74; y -= 9) R(g, ring.x - 1, y, 2, 6, '#6c747a');
  if (active) glow(g, ring.x, ring.y, 30, '240,205,130', 0.55 + Math.sin(t * 10) * 0.15);
  g.strokeStyle = active ? '#ffe3a0' : '#aab4ba'; g.lineWidth = 4; g.beginPath(); g.arc(ring.x, ring.y, 10, 0, 7); g.stroke();
}

export default {
  reglages: 'grappin',

  controlerHeros(world, dt) {
    if (world.swing) { balancer(world, dt); return true; }
    return accrocher(world);
  },

  dessiner(g, world, scene) {
    const portee = world.swing ? world.swing.ring : cible(world);
    for (const r of world.niveau.anneaux) if (scene.vu(r.x - 12, r.y)) anneau(g, r, r === portee, world.t);
    if (portee && !world.swing) { g.fillStyle = '#ffe3a0'; g.font = '13px Lato, sans-serif'; g.textAlign = 'center'; g.fillText('FOUET', portee.x, portee.y + 28); }
  },

  // la lanière tendue vers l'anneau
  dessinerDevant(g, world) {
    const s = world.swing, p = world.player;
    if (!s) return;
    g.strokeStyle = '#ffb45c'; g.lineWidth = 3; g.beginPath(); g.moveTo(s.ring.x, s.ring.y);
    g.lineTo(p.x + p.w / 2 + p.face * 6, p.y + 14); g.stroke();
  },
};

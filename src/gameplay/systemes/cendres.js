// Cendres montantes. niveau.cendres : { depart (id du brasier où elles s'éveillent), plancher, refuge }
import { R, poly, glow } from '../../moteur/dessin.js';
import { lacher } from './grappin.js';

function nappe(g, y, camX, camY, vw, vh, t) {
  if (y > camY + vh) return;
  const pts = [camX - 20, camY + vh + 40];
  for (let x = camX - 20; x <= camX + vw + 40; x += 20) pts.push(x, y + Math.sin(x * 0.045 + t * 3) * 7 + Math.sin(x * 0.11 - t * 5) * 3);
  pts.push(camX + vw + 40, camY + vh + 40);
  glow(g, camX + vw / 2, y, Math.max(120, vw * 0.55), '255,120,50', 0.28);
  poly(g, pts, 'rgba(76,52,50,.95)');
  for (let i = 0; i < 46; i++) {
    const x = camX + ((i * 97 + t * 20) % vw), dy = (i * 53 - t * (30 + (i % 5) * 12)) % 140;
    R(g, x, y + dy - 40, 3, 3, i % 3 ? '#ff9a4c' : '#ffe3a0');
  }
}

export default {
  textes: ['cendresMontent'],
  reglages: 'cendres',

  apresHeros(world, dt) {
    const p = world.player, feet = p.y + p.h, def = world.niveau.cendres, C = world.niveau.reglages.cendres;
    const depart = world.niveau.points.findIndex((q) => q.id === def.depart);
    if (world.point > depart) { world.ash = null; return; }
    if (!world.ash) {
      if (world.point === depart && feet < def.plancher - 20 && feet > def.refuge) {
        world.ash = { y: def.plancher + C.departSous, t: 0, stopped: false };
        world.sound('gate'); world.say('cendresMontent', 2.4);
      }
      return;
    }
    const a = world.ash;
    if (feet <= def.refuge + 1) a.stopped = true;
    if (!a.stopped) { a.t += dt; a.y -= (C.vitesse + Math.min(C.vitesseBonus, a.t * C.acceleration)) * dt; }
    if (a.stopped || feet < a.y + 8) return;
    if (world.swing) lacher(world, false);
    world.hurt(1, p.x + p.w / 2);
    if (!p.dead && p.vy > -200) { p.vy = -620; p.jumps = 1; p.airDash = true; p.boost = true; }
  },

  dessinerPremierPlan(g, world, { camX, camY, vw, vh }) {
    if (world.ash) nappe(g, world.ash.y, camX, camY, vw, vh, world.t);
  },
};

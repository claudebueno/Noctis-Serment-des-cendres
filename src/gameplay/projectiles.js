// Dagues, projectiles ennemis et ondes de choc
import { GROUND, overlap, rand } from '../moteur/outils.js';
import { degats } from './heros/pouvoirs.js';

export const Projectiles = {
  updateProjectiles(dt) {
    const p = this.player, sols = this.niveau.sols, arene = this.niveau.boss?.arene;
    for (const s of this.shots) if (s.life !== undefined && (s.life -= dt) <= 0) s.dead = true;
    for (const d of this.daggersFlying) {
      d.life -= dt; d.x += d.vx * dt;
      if (this.strike(d, degats(this), new Set())) d.life = 0;
      if (this.hook('bloqueProjectile', d)) d.life = 0;
    }
    this.daggersFlying = this.daggersFlying.filter((d) => d.life > 0);
    for (const s of this.shots) {
      if (s.delay > 0) { s.delay -= dt; continue; }
      s.vy += s.g * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      if (s.kind !== 'os' && Math.random() < 0.5) this.particles.push({ x: s.x, y: s.y, vx: rand(-15, 15), vy: rand(-30, 0), life: 0.3, color: '#ff9a4c', size: 3, grav: 0 });
      if (overlap(p, { x: s.x - s.r + 2, y: s.y - s.r + 2, w: s.r * 2 - 4, h: s.r * 2 - 4 }) && p.inv <= 0 && p.dash <= 0) { this.hurt(1, s.x); s.dead = true; }
      const onGround = s.y > GROUND - 4 && sols.some(({ de, a }) => s.x > de && s.x < a);
      if (onGround || s.y > GROUND + 140 || Math.abs(s.x - p.x) > 900) { s.dead = true; if (onGround) this.burst(s.x, GROUND - 3, s.kind === 'os' ? '#c9cdbf' : '#ff9a4c', 7, 90); }
    }
    this.shots = this.shots.filter((s) => !s.dead);
    for (const w of this.waves) {
      w.life -= dt; w.x += w.vx * dt;
      if (overlap(p, { x: w.x - w.w / 2, y: w.y + 4, w: w.w, h: w.h - 4 })) this.hurt(1, w.x);
    }
    this.waves = this.waves.filter((w) => w.life > 0 && (!arene || (w.x > arene.left && w.x < arene.right)));
  },
};

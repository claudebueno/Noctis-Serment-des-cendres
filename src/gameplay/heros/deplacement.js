// Course, sauts, esquive, déclenchement des coups et collisions avec le terrain
import { GROUND, GRAVITY, clamp, rand } from '../../moteur/outils.js';
import { porteeFouet, delaiEsquive, degats } from './pouvoirs.js';

export const Deplacement = {
  // Un système peut prendre la main sur le héros (le grappin par exemple)
  moveHero(dt) {
    if (this.systems.some((s) => s.controlerHeros?.(this, dt))) return;
    const p = this.player, input = this.input;
    // après un crochet, l'impulsion garde toute sa hauteur même si le saut est relâché
    const held = input.held.jump;
    if (p.boost) input.held.jump = true;
    this.updatePlayer(dt);
    input.held.jump = held;
    if (p.ground || p.vy >= 0) p.boost = false;
  },

  updatePlayer(dt) {
    const p = this.player, input = this.input, dir = (input.held.right ? 1 : 0) - (input.held.left ? 1 : 0);
    p.inv = Math.max(0, p.inv - dt); p.stun = Math.max(0, p.stun - dt);
    p.dashCd = Math.max(0, p.dashCd - dt); p.throwCd = Math.max(0, p.throwCd - dt);
    p.coyote = p.ground ? 0.09 : Math.max(0, p.coyote - dt);
    p.buffer = Math.max(0, p.buffer - dt);
    if (input.take('jump')) p.buffer = 0.12;
    if (p.ground && p.rider) p.x += p.rider.dx;

    const wantDash = input.take('dash'), wantWhip = input.take('whip'), wantDagger = input.take('dagger');
    if (p.stun <= 0) {
      if (dir && p.attack <= 0 && p.dash <= 0) p.face = dir;
      if (wantDash && p.dashCd <= 0 && (p.ground || p.airDash)) {
        if (dir) p.face = dir;
        p.dash = 0.2; p.dashCd = delaiEsquive(this); p.inv = Math.max(p.inv, 0.3); p.attack = 0;
        if (!p.ground) p.airDash = false;
        this.sound('dash');
      }
      if (wantWhip && p.attack <= 0 && p.dash <= 0) {
        if (dir) p.face = dir;
        p.attack = p.attackDur; p.attackTime = 0; p.hits = new Set(); this.sound('whip');
      }
      if (wantDagger && p.throwCd <= 0) {
        if (p.daggers > 0) {
          p.daggers--; p.throwCd = 0.28; this.sound('dagger');
          this.daggersFlying.push({ x: p.x + (p.face > 0 ? p.w : -18), y: p.y + 15, w: 18, h: 6, vx: 540 * p.face, life: 0.85 });
        } else this.say('plusDeDagues');
      }
      const target = dir * 190;
      // au sol, le fouet immobilise ; en l'air, l'élan est conservé
      p.vx = p.attack > 0 && p.ground ? 0 : target;
      if (p.buffer > 0 && p.dash <= 0) {
        if (p.coyote > 0) { p.vy = -525; p.jumps = 1; p.buffer = 0; p.coyote = 0; p.ground = false; this.sound('jump'); this.burst(p.x + p.w / 2, p.y + p.h, '#7c8c84', 5, 60); }
        else if (p.jumps < 2) { p.vy = -475; p.jumps = 2; p.buffer = 0; this.sound('jump2'); this.burst(p.x + p.w / 2, p.y + p.h, '#c9b68a', 9, 90, 80); }
      }
      if (!input.held.jump && p.vy < -190) p.vy = -190;
    }

    if (p.attack > 0) {
      p.attack -= dt; p.attackTime += dt;
      const k = p.attackTime / p.attackDur;
      if (k > 0.34 && k < 0.78) {
        const len = porteeFouet(this);
        this.strike({ x: p.face > 0 ? p.x + p.w - 2 : p.x + 2 - len, y: p.y + 7, w: len, h: 26 }, degats(this), p.hits);
      }
    }

    if (p.dash > 0) {
      p.dash -= dt; p.vx = 500 * p.face; p.vy = 0;
      this.particles.push({ x: p.x + p.w / 2, y: p.y + rand(8, 38), vx: -p.face * 30, vy: 0, life: 0.2, color: '#8fb3ad', size: 5, grav: 0 });
    } else p.vy = Math.min(p.vy + GRAVITY * dt, 720);

    // déplacements et collisions
    const prevBottom = p.y + p.h;
    p.x += p.vx * dt;
    const limites = { min: 0, max: this.niveau.largeur - p.w };
    if (this.arenaLocked) { const a = this.niveau.boss.arene; limites.min = a.left; limites.max = a.right - p.w; }
    else this.hook('limiterHeros', limites);
    p.x = clamp(p.x, limites.min, limites.max);
    p.y += p.vy * dt;
    const bottom = p.y + p.h;
    p.ground = false; p.rider = null;
    if (p.vy >= 0) {
      const land = (x, y, w) => p.x + p.w > x + 2 && p.x < x + w - 2 && prevBottom <= y + 1 && bottom >= y;
      const set = (y) => { p.y = y - p.h; p.vy = 0; p.ground = true; p.jumps = 0; p.airDash = true; };
      for (const q of this.niveau.plateformes) if (!p.ground && land(q.x, q.y, q.w)) set(q.y);
      for (const m of this.movers) if (!p.ground && land(m.x, m.y, m.w)) { set(m.y); p.rider = m; }
      for (const { de, a } of this.niveau.sols) if (!p.ground && land(de, GROUND, a - de)) { set(GROUND); p.safeX = clamp(p.x, de + 24, a - p.w - 24); }
    }
    if (!p.ground && p.jumps === 0 && p.coyote <= 0) p.jumps = 1;

    if (p.y > GROUND + 45) {
      this.hurt(1, p.x, true);
      if (!p.dead) {
        Object.assign(p, { x: p.safeX, y: GROUND - p.h, vx: 0, vy: 0, dash: 0, inv: 1.4, ground: true });
        this.say('pieux');
      }
    }
  },
};

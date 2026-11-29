// Coups portés et reçus
import { overlap } from '../../moteur/outils.js';
import { ENNEMIS } from '../ennemis/index.js';
import { BOSS } from '../boss/index.js';

export const Combat = {
  // Un coup porté dans une zone : parades, boss, décors réactifs, ennemis, chandeliers, projectiles
  strike(box, dmg, memory) {
    let touched = false;
    for (const e of this.enemies) {
      const type = ENNEMIS[e.type];
      if (!type.pare || e.hp <= 0 || memory.has(e) || !overlap(box, e) || !type.pare(this, e)) continue;
      memory.add(e); touched = true;
    }
    const b = this.boss;
    if (b && b.hp > 0 && !memory.has(b) && overlap(box, b)) {
      memory.add(b); touched = true;
      BOSS[this.niveau.boss.type].recevoirCoup(this, b, dmg, box);
    }
    if (this.hook('frappe', box, memory)) touched = true;
    for (const e of this.enemies) {
      if (e.hp <= 0 || memory.has(e) || !overlap(box, e)) continue;
      const type = ENNEMIS[e.type];
      memory.add(e); touched = true; e.hp -= dmg; e.flash = 0.15;
      const away = Math.sign(e.x - this.player.x) || 1;
      if (type.recul !== false) e.x += away * 9;
      this.burst(e.x + e.w / 2, e.y + e.h / 2, '#f0e0b8', 6);
      if (e.hp <= 0) {
        this.souls += e.souls; this.sound('kill');
        this.burst(e.x + e.w / 2, e.y + e.h / 2, type.eclats || '#c9cdbf', 18, 180);
        if (Math.random() < 0.3) this.items.push({ kind: Math.random() < 0.7 ? 'dague' : 'coeur', x: e.x + e.w / 2, y: e.y + e.h / 2, vy: -180 });
        type.mort?.(this, e);
        this.signal('vaincu', e.id);
      } else this.sound('hit');
    }
    this.candles = this.candles.filter((c) => {
      if (!overlap(box, c.box)) return true;
      touched = true; this.sound('hit');
      this.burst(c.x, c.y - 30, '#ffc870', 12);
      this.items.push({ kind: c.contenu, x: c.x, y: c.y - 30, vy: -200 });
      return false;
    });
    for (const s of this.shots) if (!s.heavy && overlap(box, { x: s.x - s.r, y: s.y - s.r, w: s.r * 2, h: s.r * 2 })) { s.dead = true; touched = true; this.souls += 10; this.burst(s.x, s.y, '#ffd0a0', 6); }
    if (touched) this.hitstop = 0.035;
    return touched;
  },

  hurt(dmg, fromX, force) {
    const p = this.player;
    if (p.dead || this.bossDead || (!force && (p.inv > 0 || p.dash > 0))) return;
    p.hp = Math.max(0, p.hp - dmg); p.inv = 1.2; p.stun = 0.22; p.attack = 0;
    p.vx = (p.x + p.w / 2 < fromX ? -1 : 1) * 170; p.vy = -240; p.ground = false;
    this.swing = null; p.boost = false;
    this.shake = 7; this.sound('hurt');
    this.burst(p.x + p.w / 2, p.y + 20, '#d9777a', 14, 170);
    if (p.hp <= 0) { p.dead = true; p.vy = -200; this.deathTimer = 1.1; this.deaths++; }
  },
};

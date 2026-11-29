// Le Gardien des cendres : boss du sanctuaire (acte III)
import { clamp, rand, overlap, GRAVITY } from '../../../moteur/outils.js';
import { blesser, effondrement, changerEtat } from '../commun.js';
import { dessinerGardien } from './dessin.js';

const VIE = 60;

export default {
  ames: 2000,
  textes: ['bossApparait', 'bossVaincu'],
  ondes: ['#ff9a4c', '#ffe3a0'],

  creer(world, def) {
    return { x: def.x, y: def.y - 92, sol: def.y, w: 46, h: 92, vx: 0, vy: 0, hp: VIE, maxHp: VIE, face: -1, state: 'intro', timer: 1.5, flash: 0, last: '' };
  },

  apparaitre(world) {
    world.arenaLocked = true; world.music('boss'); world.sound('gate');
    world.say('bossApparait', 2.6);
  },

  maj(world, b, dt) {
    const p = world.player, arene = world.niveau.boss.arene, sol = b.sol;
    if (b.hp <= 0) return;
    const rage = b.hp < b.maxHp / 2, dx = p.x + p.w / 2 - (b.x + b.w / 2), dist = Math.abs(dx);
    const L = arene.left + 8, Rr = arene.right - b.w - 8;
    b.flash = Math.max(0, b.flash - dt); b.timer -= dt;
    const facePlayer = () => { b.face = Math.sign(dx) || 1; };
    const aller = (state, timer) => changerEtat(world, b, state, timer);
    const recover = (t) => aller('recover', rage ? t * 0.72 : t);
    switch (b.state) {
      case 'intro': facePlayer(); if (b.timer <= 0) aller('walk', 0.7); break;
      case 'walk': {
        facePlayer();
        if (dist > 70) b.x = clamp(b.x + b.face * (rage ? 105 : 72) * dt, L, Rr);
        if (b.timer <= 0 || dist < 75) {
          const pool = dist < 110 ? ['slash', 'slash', 'leap'] : ['charge', 'leap', 'cast', 'cast'];
          if (rage) pool.push('rain', 'rain');
          let pick;
          do pick = pool[(Math.random() * pool.length) | 0]; while (pick === b.last && Math.random() < 0.75);
          b.last = pick;
          aller('tell-' + pick, ({ slash: 0.55, charge: 0.65, leap: 0.45, cast: 0.6, rain: 0.8 })[pick] * (rage ? 0.82 : 1));
        }
        break;
      }
      case 'recover': if (b.timer <= 0) aller('walk', rand(0.4, 1)); break;
      case 'tell-slash': if (b.timer <= 0) { aller('slash', 0.2); world.sound('whip'); } break;
      case 'slash': {
        const box = { x: b.face > 0 ? b.x + b.w - 6 : b.x - 82, y: b.y + 18, w: 88, h: b.h - 18 };
        if (overlap(p, box)) world.hurt(1, b.x + b.w / 2);
        if (b.timer <= 0) recover(0.85);
        break;
      }
      case 'tell-charge': if (b.timer <= 0) aller('charge', 1.5); break;
      case 'charge': {
        b.x += b.face * (rage ? 470 : 390) * dt;
        world.particles.push({ x: b.x + b.w / 2, y: sol - 4, vx: -b.face * rand(20, 90), vy: -rand(10, 60), life: 0.35, color: '#a8705a', size: 4, grav: 60 });
        if (b.x <= L || b.x >= Rr || b.timer <= 0) { b.x = clamp(b.x, L, Rr); world.shake = 8; world.sound('slam'); recover(1.1); }
        break;
      }
      case 'tell-leap':
        facePlayer();
        if (b.timer <= 0) { b.vy = -640; b.vx = clamp(dx / 0.85, -430, 430); aller('leap', 2); }
        break;
      case 'leap':
        b.vy += GRAVITY * dt; b.y += b.vy * dt; b.x = clamp(b.x + b.vx * dt, L, Rr);
        if (b.y >= sol - b.h && b.vy > 0) {
          b.y = sol - b.h; world.shake = 11; world.sound('slam');
          for (const d of [-1, 1]) world.waves.push({ x: b.x + b.w / 2 + d * 28, y: sol - 22, w: 20, h: 22, vx: d * (rage ? 300 : 245), life: 1.7 });
          recover(1);
        }
        break;
      case 'tell-cast':
        facePlayer();
        if (b.timer <= 0) {
          const n = rage ? 5 : 3, ox = b.x + b.w / 2 + b.face * 16, oy = b.y - 14;
          for (let i = 0; i < n; i++) {
            const flight = 0.75 + i * 0.17, tx = p.x + p.w / 2 + (i - (n - 1) / 2) * 34;
            world.shots.push({ kind: 'feu', x: ox, y: oy, vx: (tx - ox) / flight, vy: (sol - 24 - oy - 0.5 * 600 * flight * flight) / flight, g: 600, r: 9 });
          }
          world.sound('fire'); recover(1.15);
        }
        break;
      case 'tell-rain':
        if (b.timer <= 0) {
          for (let i = 0; i < 9; i++) {
            const x = i === 0 ? p.x + p.w / 2 : rand(arene.left + 30, arene.right - 30);
            world.shots.push({ kind: 'braise', x, y: sol - 440, vx: 0, vy: 260, g: 160, r: 8, delay: 0.7 + i * 0.13, heavy: true });
          }
          world.sound('fire'); recover(1.7);
        }
        break;
    }
    if (b.state !== 'intro' && overlap(p, { x: b.x + 8, y: b.y + 12, w: b.w - 16, h: b.h - 12 })) world.hurt(1, b.x + b.w / 2);
  },

  recevoirCoup(world, b, dmg, box) { blesser(world, b, dmg, box); },

  surMort(world, b) {
    effondrement(world, b, ['#8a7a82', '#ffb45c']);
    world.say('bossVaincu', 2.4);
  },

  dessiner(g, world) {
    const b = world.boss;
    if (world.bossDead) return;
    g.save(); if (b.flash > 0) g.globalAlpha = 0.55;
    dessinerGardien(g, b, world.t); g.restore();
  },
};

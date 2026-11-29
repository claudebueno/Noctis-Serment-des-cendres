// La Sonneuse des heures mortes : boss du beffroi (acte IV).
// Les réglages viennent de la description du niveau (def.reglages).
import { clamp, lerp, rand, overlap } from '../../../moteur/outils.js';
import { blesser, effondrement, changerEtat } from '../commun.js';
import { lacher } from '../../systemes/grappin.js';
import { figer } from '../../systemes/rouages.js';
import { dessinerSonneuse, dessinerBalancier } from './dessin.js';

const centre = (def) => (def.arene.left + def.arene.right) / 2;

// Position de la lame du balancier selon l'avancement (0 à 1)
function lame(def, progress, dir) {
  const B = def.reglages.balancier, a = -dir * B.amplitude * Math.cos(Math.PI * progress);
  return { a, x: centre(def) + Math.sin(a) * B.longueur, y: def.y - B.hauteur + Math.cos(a) * B.longueur };
}

function etourdir(world, b) {
  changerEtat(world, b, 'stunned', world.niveau.boss.reglages.etourdie);
  world.shake = 8; world.sound('slam');
  world.say('voileDechire', 1.8);
}

function onde(world, b) {
  const x = b.x + b.w / 2, y = b.sol - 22;
  for (const d of [-1, 1]) world.waves.push({ x: x + d * 22, y, w: 20, h: 22, vx: d * 245, life: 3 });
  world.shake = 9; world.sound('glas');
}

// Sous la moitié de sa vie : les plateformes s'arrêtent puis repartent à l'envers
function heureFigee(world, b, dt) {
  const def = world.niveau.boss, H = def.reglages.heureFigee;
  if (!b.raged) { b.raged = true; b.hour = 0; world.say('heureFigee', 1.8); }
  b.hour -= dt;
  if (b.hour > 0) return;
  b.hour = H.periode;
  figer(world, def.zone, H.arret);
  for (const m of world.movers) if (m.zone === def.zone) m.dir *= -1;
  world.sound('cloche', { freq: 220, vol: 0.12 });
}

export default {
  ames: 3000,
  textes: ['bossApparait', 'frapperAuGlas', 'voileDechire', 'heureFigee'],
  ondes: ['#a99be0', '#eee8ff'],

  creer(world, def) {
    const R = def.reglages, x = centre(def) - 20;
    return { x, y: def.y - 230, sol: def.y, w: 40, h: 80, hp: R.pv, maxHp: R.pv, state: 'intro', timer: 2.4,
      step: 0, face: -1, flash: 0, tx: x, swingDir: 1, blade: null, volley: 0, hour: R.heureFigee.periode, raged: false };
  },

  apparaitre(world) {
    world.music('boss'); world.sound('glas');
    world.say('bossApparait', 4);
  },

  maj(world, b, dt) {
    const p = world.player, def = world.niveau.boss, C = def.reglages, floor = b.sol;
    if (b.hp <= 0) return;
    const rage = b.hp <= b.maxHp / 2, cx = b.x + b.w / 2, dx = p.x + p.w / 2 - cx;
    b.flash = Math.max(0, b.flash - dt); b.timer -= dt;
    if (rage) heureFigee(world, b, dt);
    if (b.state !== 'stunned') b.face = Math.sign(dx) || 1;
    const hover = floor - 190 + Math.sin(world.t * 2) * 10;
    const float = (y, k = 3) => { b.y = lerp(b.y, y, Math.min(1, dt * k)); };
    const aller = (state, timer) => changerEtat(world, b, state, timer);

    switch (b.state) {
      case 'intro': float(hover); if (b.timer <= 0) aller('drift', 0.8); break;
      case 'drift':
        float(hover); b.x = lerp(b.x, b.tx, Math.min(1, dt * 2.2));
        if (b.timer <= 0) {
          const next = C.cycle[b.step++ % C.cycle.length];
          if (next === 'swing') b.swingDir *= -1;
          aller('tell-' + next, next === 'toll' ? (rage ? C.annonceGlasRage : C.annonceGlas) : next === 'swing' ? 1.2 : 0.7);
        }
        break;
      case 'tell-toll':
        float(floor - 150, 2);
        if (b.timer <= 0) { onde(world, b); b.volley = rage ? 1 : 0; aller('toll', 0.6); }
        break;
      case 'toll':
        if (b.timer <= 0) { if (b.volley > 0) { b.volley--; onde(world, b); b.timer = 0.6; } else aller('recover', 1.2); }
        break;
      case 'tell-swing':
        float(floor - 300);
        if (b.timer <= 0) { aller('swing', C.balancier.duree); world.sound('whip'); }
        break;
      case 'swing': {
        float(floor - 300);
        b.blade = lame(def, clamp(1 - b.timer / C.balancier.duree, 0, 1), b.swingDir);
        const px = clamp(b.blade.x, p.x, p.x + p.w), py = clamp(b.blade.y, p.y, p.y + p.h);
        if (Math.hypot(b.blade.x - px, b.blade.y - py) < C.balancier.rayon - 6 && p.inv <= 0 && p.dash <= 0) {
          if (world.swing) lacher(world, false);
          world.hurt(1, b.blade.x);
        }
        if (b.timer <= 0) { b.blade = null; aller('recover', 0.9); }
        break;
      }
      case 'tell-notes':
        float(hover);
        if (b.timer <= 0) {
          const n = rage ? 5 : 3, ox = cx, oy = b.y + 26, base = Math.atan2(p.y + p.h / 2 - oy, p.x + p.w / 2 - ox);
          for (let i = 0; i < n; i++) {
            const a = base + (i - (n - 1) / 2) * 0.3;
            world.shots.push({ kind: 'note', x: ox, y: oy, vx: Math.cos(a) * 185, vy: Math.sin(a) * 185, g: 0, r: 8, life: 3.5 });
          }
          world.sound('cloche', { freq: 880, vol: 0.1 }); aller('recover', 1.2);
        }
        break;
      case 'stunned': float(floor - b.h, 9); if (b.timer <= 0) aller('recover', 0.8); break;
      case 'recover':
        float(hover, 2);
        if (b.timer <= 0) { const c = centre(def); b.tx = rand(c - 210, c + 170); aller('drift', rage ? 0.7 : 1.2); }
        break;
    }
    const calm = b.state === 'stunned' || b.state === 'intro';
    if (!calm && overlap(p, { x: b.x + 8, y: b.y + 10, w: b.w - 16, h: b.h - 20 })) world.hurt(1, cx);
  },

  // Le voile la protège : elle n'est blessée qu'étourdie
  recevoirCoup(world, b, dmg, box) {
    if (b.state === 'stunned') return blesser(world, b, dmg, box);
    world.sound('parade');
    world.burst(b.x + b.w / 2, box.y + box.h / 2, '#a99be0', 10, 130, 40);
  },

  surCloche(world, b) {
    if (b.state === 'tell-toll') etourdir(world, b);
    else if (b.hp > 0) world.say('frapperAuGlas', 2);
  },

  surMort(world, b) {
    b.blade = null;
    effondrement(world, b, ['#e6c98c', '#a99be0']);
  },

  dessiner(g, world) {
    const b = world.boss, def = world.niveau.boss, t = world.t;
    if (world.bossDead) return;
    const pivot = { x: centre(def), y: def.y - def.reglages.balancier.hauteur };
    // la trajectoire du balancier est montrée pendant l'annonce
    if (b.state === 'tell-swing') for (let k = 0; k <= 4; k++) { const q = lame(def, k / 4, b.swingDir); dessinerBalancier(g, q.a, q.x, q.y, pivot, true); }
    g.save(); if (b.flash > 0) g.globalAlpha = 0.55; dessinerSonneuse(g, b, t); g.restore();
    if (b.blade) dessinerBalancier(g, b.blade.a, b.blade.x, b.blade.y, pivot, false);
  },
};

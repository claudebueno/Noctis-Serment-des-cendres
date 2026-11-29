// Scène de jeu : assemble le décor de l'acte, les mécanismes et les acteurs
import { rand, clamp } from '../moteur/outils.js';
import { R, reducedMotion } from '../moteur/dessin.js';
import { suivre } from '../moteur/camera.js';
import { ENNEMIS } from '../gameplay/ennemis/index.js';
import { BOSS } from '../gameplay/boss/index.js';
import { dessinerHeros } from '../gameplay/heros/dessin.js';
import { porteeFouet } from '../gameplay/heros/pouvoirs.js';
import { dessinerChandelier, dessinerObjet } from '../gameplay/objets/dessin.js';
import { dessinerDague, dessinerProjectile, dessinerOnde } from '../gameplay/projectiles-dessin.js';

export function dessinerMonde(g, canvas, world, camera, { echelle, enJeu }) {
  const niveau = world.niveau, decor = niveau.decor, p = world.player, t = world.t;
  const s = niveau.cadrage ? niveau.cadrage(world, { echelle, largeur: canvas.width }) : echelle;
  const vw = canvas.width / s, vh = canvas.height / s;
  const cible = niveau.camera(world, { vw, vh });
  suivre(camera, cible, cible.douceurX, cible.douceurY);
  const { x: camX, y: camY } = camera;
  const secousse = reducedMotion || !enJeu ? 0 : world.shake;
  const shx = rand(-secousse, secousse) * 0.5, shy = rand(-secousse, secousse) * 0.5;
  const scene = {
    world, camX, camY, vw, vh, shx, shy,
    // l'élément de largeur w posé en (x, y) est-il proche de l'écran ?
    vu: (x, y, w = 0) => x + w > camX - 80 && x < camX + vw + 80 && y > camY - 120 && y < camY + vh + 120,
  };
  const systemes = (crochet) => { for (const sys of world.systems) sys[crochet]?.(g, world, scene); };

  g.setTransform(s, 0, 0, s, 0, 0);
  decor.fond(g, scene);
  g.setTransform(s, 0, 0, s, Math.round((shx - camX) * s), Math.round((shy - camY) * s));
  decor.arriere?.(g, scene);
  systemes('dessinerFond');
  decor.terrain(g, scene);
  systemes('dessiner');
  for (const c of world.candles) if (scene.vu(c.x, c.y)) dessinerChandelier(g, c.x, c.y, t);
  for (const it of world.items) if (scene.vu(it.x, it.y)) dessinerObjet(g, it.kind, it.x, it.y, t);

  for (const e of world.enemies) {
    if (e.hp <= 0 || !scene.vu(e.x, e.y, e.w)) continue;
    g.save(); g.translate(Math.round(e.x + e.w / 2), Math.round(e.y + e.h)); g.scale(e.face, 1);
    if (e.flash > 0) g.globalAlpha = 0.45;
    ENNEMIS[e.type].dessiner(g, e, t);
    g.restore();
  }
  const boss = world.boss && BOSS[niveau.boss.type];
  boss?.dessiner(g, world);
  systemes('dessinerDevant');

  g.save();
  if (p.inv > 0 && !p.dead && p.dash <= 0 && Math.floor(t * 18) % 2) g.globalAlpha = 0.4;
  dessinerHeros(g, p, t, porteeFouet(world));
  g.restore();

  for (const d of world.daggersFlying) dessinerDague(g, d);
  for (const q of world.shots) dessinerProjectile(g, q, t);
  for (const w of world.waves) dessinerOnde(g, w, t, boss?.ondes);
  systemes('dessinerPremierPlan');
  for (const q of world.particles) { g.globalAlpha = clamp(q.life * 3, 0, 1); R(g, q.x - q.size / 2, q.y - q.size / 2, q.size, q.size, q.color); }
  g.globalAlpha = 1;
  decor.apres?.(g, scene);

  const voile = decor.voile?.(world);
  if (voile) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = voile; g.fillRect(0, 0, canvas.width, canvas.height); }
}

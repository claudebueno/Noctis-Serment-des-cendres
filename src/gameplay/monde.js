// Le monde d'une partie : état, reprise et enchaînement d'une image.
// Il ne connaît ni la page ni le son : il annonce ce qui arrive par des événements.
import { GROUND, GRAVITY, rand } from '../moteur/outils.js';
import { creerBus } from '../moteur/evenements.js';
import TEXTES from './textes.fr.js';
import { Deplacement } from './heros/deplacement.js';
import { Combat } from './heros/combat.js';
import { pouvoirs } from './heros/pouvoirs.js';
import { creerEnnemis, majEnnemis } from './ennemis/index.js';
import { BOSS } from './boss/index.js';
import { Objets } from './objets/index.js';
import { Projectiles } from './projectiles.js';
import { SYSTEMES } from './systemes/index.js';
import { Quetes } from './quetes/index.js';

const Base = {
  // ---------- Annonces ----------
  emit(nom, donnees) { this.events.emit(nom, donnees); },
  sound(nom, options) { this.emit('son', { nom, options }); },
  music(ambiance) { this.emit('musique', ambiance); },
  text(cle, ...args) {
    const t = this.niveau.textes?.[cle] ?? TEXTES[cle] ?? cle;
    return typeof t === 'function' ? t(...args) : t;
  },
  say(cle, duree, ...args) { this.emit('message', { texte: this.text(cle, ...args), duree }); },

  burst(x, y, color, n = 8, speed = 120, grav = 300) {
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2), v = rand(speed * 0.3, speed);
      this.particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, life: rand(0.25, 0.7), color, size: rand(1.5, 3.5), grav });
    }
  },

  // Exécute un crochet sur tous les systèmes actifs du niveau, dans l'ordre déclaré
  hook(nom, ...args) {
    let reponse = false;
    for (const s of this.systems) if (s[nom]?.(this, ...args)) reponse = true;
    return reponse;
  },

  // ---------- Reprise au dernier brasier (les acquis sont conservés) ----------
  restore() {
    const p = this.player, mode = this.config, niveau = this.niveau;
    const point = niveau.points[this.point];
    const x = point ? point.x - p.w / 2 : mode.depart.x, y = (point ? point.y : mode.depart.y) - p.h;
    Object.assign(p, {
      x, y, safeX: x, vx: 0, vy: 0, face: 1, ground: true, jumps: 0, coyote: 0, buffer: 0, rider: null, boost: false,
      hp: 6, inv: 1, stun: 0, attack: 0, attackTime: 0, attackDur: 0.34, hits: new Set(), throwCd: 0,
      dash: 0, dashCd: 0, airDash: true, dead: false, burning: this.powers.has('braise'),
    });
    p.daggers = Math.max(p.daggers || 0, mode.dagues);
    this.enemies = mode.ennemis === false ? [] : creerEnnemis(niveau.ennemis);
    this.candles = niveau.chandeliers.map((c) => ({ ...c, box: { x: c.x - 9, y: c.y - 44, w: 18, h: 44 } }));
    this.items = niveau.objets.filter((o) => !this.collected.has(o.id)).map((o) => ({ ...o, kind: o.genre, fixed: true }));
    this.daggersFlying = []; this.shots = []; this.waves = []; this.particles = [];
    this.movers = []; this.bells = []; this.swing = null; this.ash = null; this.wind = null; this.gates = []; this.greatBell = null;
    this.boss = null; this.bossDead = false; this.arenaLocked = false; this.winTimer = 0; this.deathTimer = 0;
    this.shake = 0; this.hitstop = 0;
    this.hook('creer');
  },

  // ---------- Une image de simulation ----------
  update(dt) {
    this.t += dt;
    this.shake = Math.max(0, this.shake - dt * 24);
    for (const q of this.particles) { q.life -= dt; q.vy += q.grav * dt; q.x += q.vx * dt; q.y += q.vy * dt; }
    this.particles = this.particles.filter((q) => q.life > 0);
    if (this.hitstop > 0) { this.hitstop -= dt; return; }
    const p = this.player;
    if (p.dead) {
      this.deathTimer -= dt;
      if (this.niveau.chuteDuCorps) { p.vy += GRAVITY * dt; p.y = Math.min(p.y + p.vy * dt, GROUND - p.h); }
      if (this.deathTimer <= 0 && this.deathTimer > -1) { this.deathTimer = -2; this.emit('heros.mort'); }
      return;
    }
    if (this.niveau.chronoActif(this)) this.time += dt;
    this.hook('avantHeros', dt);
    this.moveHero(dt);
    this.hook('apresHeros', dt);
    majEnnemis(this, dt);
    if (this.boss) BOSS[this.niveau.boss.type].maj(this, this.boss, dt);
    this.updateProjectiles(dt);
    this.updateItems(dt);
    p.burning = this.powers.has('braise');
    this.hook('declencheurs', dt);
    this.checkBossTrigger();
    if (this.winTimer > 0) {
      this.winTimer -= dt;
      if (this.winTimer <= 0) { this.winTimer = -1; this.emit('partie.gagnee'); }
    }
  },

  checkBossTrigger() {
    const def = this.niveau.boss;
    if (!def || this.boss) return;
    const d = def.declencheur;
    if (d.type === 'position' ? this.player.x > d.x : this.niveau.points[this.point]?.id === d.point) this.spawnBoss();
  },

  spawnBoss() {
    const def = this.niveau.boss, boss = BOSS[def.type];
    this.boss = boss.creer(this, def);
    boss.apparaitre(this);
  },

  killBoss() {
    const boss = BOSS[this.niveau.boss.type];
    this.bossDead = true; this.shots = []; this.waves = []; this.souls += boss.ames;
    boss.surMort(this, this.boss);
    this.signal('vaincu', this.niveau.boss.id);
  },

  // ---------- Sauvegarde ----------
  exporter() {
    return {
      niveau: this.niveau.id, mode: this.mode, point: this.niveau.points[this.point]?.id ?? null,
      pouvoirs: [...this.powers], acquis: [...this.collected], ouvertes: [...this.unlocked],
      quetes: Object.fromEntries(Object.entries(this.quests).map(([id, q]) => [id, [...q.faites]])),
      ames: this.souls, temps: this.time, chutes: this.deaths, dagues: this.player.daggers,
    };
  },
};

const Monde = Object.assign(Base, Deplacement, Combat, Objets, Projectiles, Quetes);

/**
 * @param niveau  description d'un acte (voir contenu/actes)
 * @param options mode de jeu, entrées, bus d'événements, âmes reportées, reprise sauvegardée
 */
export function creerMonde(niveau, { mode = 'aventure', input, events = creerBus(), ames = 0, reprise = null } = {}) {
  const config = niveau.modes[mode];
  if (!config) throw new Error(`Mode inconnu pour ${niveau.id} : ${mode}`);
  const world = Object.assign(Object.create(Monde), {
    niveau, mode, config, input, events,
    systems: niveau.systemes.map((id) => SYSTEMES[id]),
    t: 0, time: 0, souls: ames, deaths: 0, point: -1,
    powers: pouvoirs(config.pouvoirs), collected: new Set(), unlocked: new Set(),
    player: { w: 20, h: 44 },
  });
  world.initQuetes();
  // acquis dès le départ (duel direct)
  for (const id of config.acquis || []) { world.collected.add(id); world.signal('ramasse', id); }
  if (reprise) {
    world.point = niveau.points.findIndex((q) => q.id === reprise.point);
    world.powers = pouvoirs(reprise.pouvoirs ?? config.pouvoirs);
    world.collected = new Set(reprise.acquis); world.unlocked = new Set(reprise.ouvertes);
    for (const [id, faites] of Object.entries(reprise.quetes ?? {})) {
      const q = world.quests[id];
      if (q) { q.faites = new Set(faites); q.terminee = q.def.cibles.every((c) => q.faites.has(c)); }
    }
    Object.assign(world, { souls: reprise.ames ?? 0, time: reprise.temps ?? 0, deaths: reprise.chutes ?? 0 });
    world.player.daggers = reprise.dagues;
  }
  world.restore();
  return world;
}

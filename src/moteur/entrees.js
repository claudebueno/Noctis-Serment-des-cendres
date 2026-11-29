// État des commandes, indépendant du clavier ou du tactile
export function creerEntrees() {
  return {
  held: { left: false, right: false, jump: false, whip: false, dagger: false, dash: false },
  pressed: {},
  sources: {},   // une action reste active tant qu'une touche ou un doigt la maintient
  set(action, source, down) {
    const set = this.sources[action] || (this.sources[action] = new Set());
    if (down) {
      if (!set.size) this.pressed[action] = true;
      set.add(source);
    } else set.delete(source);
    this.held[action] = set.size > 0;
  },
  take(action) { const p = !!this.pressed[action]; this.pressed[action] = false; return p; },
  clear() {
    this.pressed = {};
    for (const k in this.sources) { this.sources[k].clear(); this.held[k] = false; }
  },
};
}

export const KEYMAP = {
  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
  Space: 'jump', ArrowUp: 'jump', KeyW: 'jump',
  KeyJ: 'whip', KeyX: 'whip', KeyK: 'dagger', KeyC: 'dagger',
  ShiftLeft: 'dash', ShiftRight: 'dash', KeyL: 'dash',
};

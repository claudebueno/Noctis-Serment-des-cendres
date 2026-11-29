// Pouvoirs du héros, désignés par leur nom (les reliques les accordent)
export const POUVOIRS = ['fouet-long', 'sacoche', 'sablier', 'braise'];
export const pouvoirs = (liste = []) => new Set(liste);

export const porteeFouet = (w) => (w.powers.has('fouet-long') ? 94 : 74);
export const daguesMax = (w) => (w.powers.has('sacoche') ? 30 : 20);
export const delaiEsquive = (w) => (w.powers.has('sablier') ? 0.55 : 0.95);
export const degats = (w) => (w.powers.has('braise') ? 2 : 1);

export function accorder(world, pouvoir) {
  world.powers.add(pouvoir);
  if (pouvoir === 'sacoche') world.player.daggers = 30;
}

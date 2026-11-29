export const $ = (id) => document.getElementById(id);

export function bouton(libelle, action) {
  const b = document.createElement('button');
  b.type = 'button'; b.textContent = libelle; b.addEventListener('click', action);
  return b;
}

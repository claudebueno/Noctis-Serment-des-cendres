// Caméra : rejoint sa cible en douceur, ou s'y place d'un coup
export function creerCamera() { return { x: 0, y: 0, recaler: true }; }

export function suivre(camera, cible, douceurX = 0.12, douceurY = 0.1) {
  if (camera.recaler) { camera.x = cible.x; camera.y = cible.y; camera.recaler = false; return; }
  camera.x += (cible.x - camera.x) * douceurX;
  camera.y += (cible.y - camera.y) * douceurY;
}

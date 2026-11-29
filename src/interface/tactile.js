// Commandes tactiles : plusieurs doigts, et glissement d'un bouton à l'autre
import { $ } from './dom.js';

export function brancherTactile(jeu) {
  const pad = $('touch'), doigts = new Map();
  const lacher = (id) => {
    const btn = doigts.get(id);
    if (!btn) return;
    jeu.input.set(btn.dataset.key, 'touch' + id, false); doigts.delete(id);
    if (![...doigts.values()].includes(btn)) btn.classList.remove('on');
  };
  const appuyer = (id, btn) => { doigts.set(id, btn); btn.classList.add('on'); if (jeu.etat === 'play') jeu.input.set(btn.dataset.key, 'touch' + id, true); };
  pad.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('button[data-key]');
    if (!btn) return;
    e.preventDefault();
    if (btn.hasPointerCapture?.(e.pointerId)) btn.releasePointerCapture(e.pointerId);
    appuyer(e.pointerId, btn);
  });
  window.addEventListener('pointermove', (e) => {
    if (!doigts.has(e.pointerId)) return;
    const btn = document.elementFromPoint(e.clientX, e.clientY)?.closest('#touch button[data-key]');
    if (btn && btn !== doigts.get(e.pointerId)) { lacher(e.pointerId); appuyer(e.pointerId, btn); }
  });
  window.addEventListener('pointerup', (e) => lacher(e.pointerId));
  window.addEventListener('pointercancel', (e) => lacher(e.pointerId));
  pad.addEventListener('contextmenu', (e) => e.preventDefault());
  return { relacher: () => [...doigts.keys()].forEach(lacher) };
}

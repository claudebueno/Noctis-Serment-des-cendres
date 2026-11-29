import { R, poly, glow } from '../../../moteur/dessin.js';

export function dessinerGardien(g, b, t) {
  const rage = b.hp < b.maxHp / 2;
  g.save();
  g.translate(Math.round(b.x + b.w / 2), Math.round(b.y + b.h));
  g.scale(b.face, 1);
  glow(g, 0, -55, 90, rage ? '230,70,40' : '150,90,110', rage ? 0.3 : 0.18);
  const s = b.state === 'walk' ? Math.sin(t * 7) * 5 : 0;
  const crouch = b.state === 'tell-leap' || b.state === 'tell-charge' ? 6 : 0;
  poly(g, [-14, -76 + crouch, -48 - Math.sin(t * 3) * 6, -4, -30, -12, -24, -2, -6, -30], '#521d28');
  R(g, -19 - s, -30, 14, 28, '#23242e'); R(g, 7 + s, -30, 14, 28, '#32323f');
  R(g, -23 - s, -6, 21, 6, '#55505a'); R(g, 5 + s, -6, 21, 6, '#6a626c');
  g.translate(0, crouch);
  R(g, -23, -70, 46, 42, '#3d3b49'); R(g, -23, -70, 14, 42, '#2b2a36'); R(g, -23, -34, 46, 6, '#8a6a42');
  R(g, -4, -60, 14, 14, rage ? '#ff7a3c' : '#a8484a'); R(g, 0, -56, 6, 6, '#ffd27a');
  R(g, -30, -76, 22, 14, '#57505f'); R(g, 10, -76, 22, 14, '#6b6270'); R(g, 10, -76, 22, 3, '#c9a05a'); R(g, -30, -76, 22, 3, '#c9a05a');
  R(g, -13, -95, 27, 24, '#4c4857'); R(g, -1, -86, 17, 5, '#0c0a0e'); R(g, 3, -85, 4, 3, '#ffb45c'); R(g, 11, -85, 4, 3, '#ffb45c');
  poly(g, [-12, -92, -30, -102, -28, -118, -19, -104, -6, -95], '#c9bfa8');
  poly(g, [11, -94, 29, -104, 27, -120, 19, -106, 6, -96], '#e0d6bc');
  // hallebarde : la position annonce l'attaque
  let ang = 0.15;
  if (b.state === 'tell-slash') ang = -1.9;
  else if (b.state === 'slash') ang = 1.55;
  else if (b.state === 'charge' || b.state === 'tell-charge') ang = 1.5;
  else if (b.state === 'tell-cast' || b.state === 'tell-rain') ang = -0.35;
  g.save(); g.translate(20, -52); g.rotate(ang);
  R(g, -3, -58, 5, 92, '#6b5238');
  poly(g, [-3, -58, -20, -66, -22, -82, -3, -76], '#b9c2cc'); poly(g, [2, -58, 14, -70, 2, -92, -3, -78], '#d9e0e6');
  R(g, -7, -4, 13, 10, '#8a8090');
  g.restore();
  if (b.state === 'tell-slash') glow(g, -8, -112, 22, '255,110,80', 0.7);
  if (b.state === 'tell-cast' || b.state === 'tell-rain') glow(g, 8, -122, 30, '255,150,60', 0.8);
  g.restore();
}

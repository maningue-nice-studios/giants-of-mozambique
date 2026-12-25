// The lorry that takes the leaves to the factory: a cab, a bed with high sides of slats, green up to the brim. Drawn freely.
const { sin, cos, PI } = Math;
export function lorry(B, [x, y, z], yaw) { const at = (r, u, f) => [x + r * cos(yaw) + f * sin(yaw), y + u, z - r * sin(yaw) + f * cos(yaw)], box = (w, h, d, c, r, u, f, o = {}) => B.box(w, h, d, c, { at: at(r, u, f), rot: [0, yaw, 0], ...o });
  box(2.1, .3, 6.6, '#2f3130', 0, .85, 0); box(2.2, 1.25, 1.5, '#2f5f86', 0, 1.65, 2.5); box(2, .8, 1.2, '#2f5f86', 0, 2.6, 2.35); box(1.85, .6, .06, '#141a1e', 0, 2.62, 2.98, { rough: .15 }); for (const k of [-1, 1]) box(.05, .55, .9, '#141a1e', k * 1.01, 2.62, 2.4, { rough: .15 }); box(1.7, .3, .1, '#c9c6bb', 0, 1.35, 3.28);
  box(2.3, .14, 4.4, '#7a6a50', 0, 1.1, -1.1); for (const k of [-1, 1]) for (const h of [1.4, 1.75, 2.1]) box(.05, .22, 4.4, '#8b7550', k * 1.13, h, -1.1); for (const f of [1.08, -3.28]) for (const h of [1.4, 1.75, 2.1]) box(2.3, .22, .05, '#8b7550', 0, h, f);
  B.ball(1, '#6c962e', { at: at(0, 1.95, -1.1), rot: [0, yaw, 0], scale: [1.08, .55, 2.1], n: 12, rough: 1 });
  for (const [r, f] of [[-.95, 2.2], [.95, 2.2], [-.95, -1.9], [.95, -1.9]]) B.cyl(.48, .48, .3, '#17181a', { at: at(r, .48, f), rot: [0, yaw, PI / 2], n: 14, rough: .9 }); }

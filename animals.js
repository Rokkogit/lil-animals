// Little animals built from balls and cones, about 12 cm tall, facing +z.
import * as THREE from 'three';
const mats = {};
const mat = c => (mats[c] ??= new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 }));
const sphere = new THREE.SphereGeometry(1, 24, 18), cone = new THREE.ConeGeometry(1, 2, 20);
// Sizes and positions are in centimetres.
const put = (g, geo, c, [x, y, z], [a, b, d], rx = 0, rz = 0) => {
  const m = new THREE.Mesh(geo, mat(c)); m.position.set(x, y, z); m.scale.set(a, b, d); m.rotation.set(rx, 0, rz); m.castShadow = true; g.add(m);
};
const ball = (g, ...a) => put(g, sphere, ...a), spike = (g, ...a) => put(g, cone, ...a);
const both = f => { f(-1); f(1); };

function base(color, belly) {
  const g = new THREE.Group();
  ball(g, color, [0, 3.6, 0], [3.6, 3.5, 3.9]);
  ball(g, belly, [0, 3.2, 1.2], [2.7, 2.7, 3]);
  ball(g, color, [0, 7.4, 1.4], [3.3, 3, 3]);
  both(s => { ball(g, color, [s * 1.9, 0.7, 2.2], [1.2, 0.8, 1.6]); ball(g, color, [s * 2.2, 0.7, -1.8], [1.2, 0.8, 1.5]); });
  return g;
}
const eyes = (g, y = 7.9, x = 1.45, z = 3.9) => both(s => { ball(g, '#1d1420', [s * x, y, z], [0.55, 0.7, 0.4]); ball(g, '#ffffff', [s * x + 0.18, y + 0.25, z + 0.35], [0.18, 0.2, 0.12]); });
const cheeks = g => both(s => ball(g, '#ff9db0', [s * 2.2, 6.7, 3.4], [0.6, 0.4, 0.35]));

export const KINDS = {
  bunny() {
    const g = base('#f3ece4', '#ffffff'); eyes(g); cheeks(g);
    both(s => { ball(g, '#f3ece4', [s * 1.3, 12, 0.6], [0.95, 3.3, 0.7], 0, -s * 0.15); ball(g, '#ffb9c6', [s * 1.3, 12, 1.05], [0.5, 2.5, 0.4], 0, -s * 0.15); });
    ball(g, '#ff8fa5', [0, 7.1, 4.3], [0.45, 0.35, 0.3]); ball(g, '#ffffff', [0, 3.6, -4], [1.4, 1.4, 1.4]); return g;
  },
  chick() {
    const g = base('#ffd23f', '#ffe68a'); eyes(g); spike(g, '#ff8a1f', [0, 7, 4.8], [0.8, 0.7, 0.6], Math.PI / 2);
    both(s => ball(g, '#f7bf1b', [s * 3.5, 4, 0], [0.7, 1.9, 2.2], 0, s * 0.35)); spike(g, '#ffd23f', [0, 10.8, 1], [0.5, 0.9, 0.5], 0.2); return g;
  },
  frog() {
    const g = base('#5fc453', '#d7f2a5');
    both(s => ball(g, '#5fc453', [s * 1.9, 10, 2], [1.3, 1.3, 1.2])); eyes(g, 10.2, 1.9, 3); cheeks(g);
    ball(g, '#2f7a35', [0, 6.6, 4.1], [1.3, 0.14, 0.3]); return g;
  },
  fox() {
    const g = base('#f0762b', '#fff1e2'); eyes(g); ball(g, '#fff1e2', [0, 6.6, 3.5], [1.7, 1.2, 1.4]); ball(g, '#1d1420', [0, 7, 4.9], [0.45, 0.35, 0.3]);
    both(s => { spike(g, '#f0762b', [s * 2, 10.6, 1], [1.2, 1.5, 0.8], 0, -s * 0.25); });
    ball(g, '#f0762b', [0, 4, -5], [1.6, 1.6, 3.2], 0.5); ball(g, '#ffffff', [0, 5.6, -7.6], [1.1, 1.1, 1.4], 0.5); return g;
  },
  piglet() {
    const g = base('#ffa9b8', '#ffc4cf'); eyes(g); ball(g, '#ff8299', [0, 6.8, 4.4], [1.2, 0.9, 0.6]);
    both(s => { ball(g, '#a8415a', [s * 0.42, 6.8, 4.95], [0.2, 0.3, 0.12]); spike(g, '#ff8299', [s * 2.1, 10, 1.6], [1, 1, 0.6], 0.5, -s * 0.4); }); return g;
  },
};

export function basket() {
  const g = new THREE.Group(), c = mat('#b9793a');
  c.side = THREE.DoubleSide;
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.07, 32, 1, true), c); wall.position.y = 0.035;
  const floor = new THREE.Mesh(new THREE.CircleGeometry(0.101, 32), mat('#ffe3b0')); floor.rotation.x = -Math.PI / 2; floor.position.y = 0.012;
  g.add(wall, floor);
  for (const [y, r] of [[0.07, 0.131], [0.045, 0.123], [0.02, 0.107]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.006, 8, 40), mat('#d99a55')); t.rotation.x = Math.PI / 2; t.position.y = y; g.add(t); }
  g.traverse(o => { o.castShadow = true; }); return g;
}

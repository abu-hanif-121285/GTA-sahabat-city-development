import * as THREE from 'three';
import type { Obstacle } from './world';

const materials = new Map<string, THREE.MeshStandardMaterial>();
function finish(color: string, metal = 0) {
  const key = `${color}-${metal}`;
  if (!materials.has(key)) materials.set(key, new THREE.MeshStandardMaterial({ color, metalness: metal, roughness: metal ? .39 : .78 }));
  return materials.get(key)!;
}
function add(parent: THREE.Group, geometry: THREE.BufferGeometry, color: string, x: number, y: number, z: number, metal = 0) {
  const part = new THREE.Mesh(geometry, finish(color, metal));
  part.position.set(x, y, z);
  part.castShadow = true;
  part.receiveShadow = true;
  parent.add(part);
  return part;
}
function box(p: THREE.Group, x: number, y: number, z: number, w: number, h: number, d: number, color: string, metal = 0) { return add(p, new THREE.BoxGeometry(w, h, d), color, x, y, z, metal); }
function cyl(p: THREE.Group, x: number, y: number, z: number, top: number, bottom: number, height: number, color: string, metal = 0, sides = 16) { return add(p, new THREE.CylinderGeometry(top, bottom, height, sides), color, x, y, z, metal); }
function sphere(p: THREE.Group, x: number, y: number, z: number, rx: number, ry: number, rz: number, color: string, metal = 0) { const part = add(p, new THREE.SphereGeometry(1, 12, 8), color, x, y, z, metal); part.scale.set(rx, ry, rz); return part; }
function line(p: THREE.Group, points: THREE.Vector3[], radius: number, color: string, metal = 0) { return add(p, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 12, radius, 5), color, 0, 0, 0, metal); }

function mosqueDetails(world: THREE.Group, obstacles: Obstacle[]) {
  const x = -28, z = -31;
  // Vertical gilded ribs make the existing central half-sphere read as a real golden dome.
  cyl(world, x, 9.74, z, 7.65, 7.65, .25, '#f7d878', .22, 32);
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const points: THREE.Vector3[] = [];
    for (let n = 0; n <= 12; n++) {
      const t = .06 + (Math.PI / 2 - .1) * (n / 12);
      points.push(new THREE.Vector3(x + 7.46 * Math.sin(t) * Math.cos(a), 9.73 + 6.26 * Math.cos(t), z + 7.46 * Math.sin(t) * Math.sin(a)));
    }
    line(world, points, .047, i % 2 ? '#e1a33c' : '#ffeba2', .26);
  }
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    const px = x + Math.cos(a) * 7.48, pz = z + Math.sin(a) * 7.48;
    sphere(world, px, 9.63, pz, .23, .21, .23, '#ffefa6', .24);
  }
  // Crescent finial and slender gold stem.
  cyl(world, x, 17.15, z, .105, .105, 1.15, '#f9d97a', .4, 10);
  const crescent = add(world, new THREE.TorusGeometry(.42, .10, 10, 22, Math.PI * 1.52), '#ffe7a0', x, 17.96, z, .47);
  crescent.rotation.z = .39;
  sphere(world, x + .45, 18.19, z, .11, .11, .11, '#ffe8a0', .38);

  // Decorated drum with repeated high windows and a deep gold cornice.
  cyl(world, x, 8.44, z, 7.67, 7.67, .12, '#f7e7c1', 0, 32);
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * Math.PI * 2;
    const px = x + 7.56 * Math.sin(a), pz = z + 7.56 * Math.cos(a);
    const trim = box(world, px, 9.08, pz, .38, .69, .09, '#efcd78'); trim.rotation.y = a;
    const inset = box(world, px + .013 * Math.sin(a), 9.08, pz + .013 * Math.cos(a), .20, .42, .12, '#4d9c9a'); inset.rotation.y = a;
  }

  // Four small cupolas soften the rectilinear roof silhouette.
  for (const dx of [-10.6, 10.6]) for (const dz of [-6.2, 6.2]) {
    const sx = x + dx, sz = z + dz;
    cyl(world, sx, 9.24, sz, 1.1, 1.2, 1.1, '#fff3d9', 0, 14);
    sphere(world, sx, 10.04, sz, 1.17, .67, 1.17, '#e5b34c', .24);
    sphere(world, sx, 10.82, sz, .12, .22, .12, '#ffe4a0', .35);
  }

  // A symmetrical second minaret gives the courtyard its landmark silhouette.
  const mx = -12, mz = -34;
  cyl(world, mx, 9.7, mz, 1.60, 1.77, 19.4, '#f9efdb', 0, 16);
  cyl(world, mx, 19.25, mz, 2.17, 2.17, .43, '#e7c37b', .12, 16);
  cyl(world, mx, 20.65, mz, 1.55, 1.69, 2.35, '#fbf3e3', 0, 16);
  sphere(world, mx, 22.04, mz, 1.95, 1.05, 1.95, '#e5b347', .23);
  cyl(world, mx, 23.4, mz, .11, .11, 1.35, '#ffd579', .35, 10);
  sphere(world, mx, 24.12, mz, .18, .18, .18, '#ffeab6', .35);
  obstacles.push({ x: mx, z: mz, w: 3.7, d: 3.7 });
  // Both towers receive balconies and long glazed openings.
  for (const towerX of [-44, -12]) {
    for (const height of [7.8, 13.25]) {
      cyl(world, towerX, height, -34, 2.03, 2.03, .23, '#e5c278', .16, 16);
      cyl(world, towerX, height + .27, -34, 1.83, 1.83, .08, '#fff5e3', 0, 16);
    }
    for (const side of [-1, 1]) for (const height of [4.1, 11.6, 19.8]) {
      const front = towerX + side * 1.55;
      const slit = box(world, front, height, -34, .12, 1.08, .31, '#77afae');
      slit.rotation.y = Math.PI / 2;
      const glint = box(world, front + side * .022, height + .04, -34, .025, .62, .06, '#d8f1e3'); glint.rotation.y = Math.PI / 2;
    }
  }

  // Columns, layered entrance, tall glazed windows and intricate tiled porch.
  box(world, x, 8.45, -21.8, 25.6, .22, .60, '#faf4dc');
  box(world, x, 7.88, -21.76, 25.3, .16, .46, '#e9c678', .11);
  for (const cx of [-39.3, -35.5, -31.8, -24.2, -20.5, -16.7]) {
    cyl(world, cx, 2.95, -21.25, .24, .27, 5.9, '#fff5e1', 0, 12);
    cyl(world, cx, 5.95, -21.25, .37, .27, .21, '#e8c776', .12, 12);
    cyl(world, cx, .25, -21.25, .39, .39, .28, '#dcc28f', 0, 12);
  }
  for (const cx of [-37.05, -32.85, -23.25, -18.95]) {
    const archTop = sphere(world, cx, 5.05, -21.63, .89, .88, .07, '#fff3d3');
    archTop.scale.y = .78;
    box(world, cx, 3.04, -21.56, 1.58, 2.8, .08, '#5aaca4');
    box(world, cx, 3.0, -21.46, .05, 2.72, .06, '#dfc785');
    box(world, cx, 3.26, -21.44, 1.49, .055, .06, '#d9bf86');
  }
  box(world, x, 3.30, -21.32, 3.18, 5.10, .17, '#1e6e69');
  box(world, x, 3.25, -21.20, .07, 5.00, .05, '#eed29b');
  sphere(world, x - .22, 2.70, -21.15, .07, .07, .05, '#fbe0a4', .3);
  sphere(world, x + .22, 2.70, -21.15, .07, .07, .05, '#fbe0a4', .3);
  for (let i = 0; i < 4; i++) {
    box(world, x, .24 + i * .17, -19.72 + i * .32, 6.8 - i * .55, .15, 1.35, i % 2 ? '#e8d2a7' : '#f4e5c6');
  }
  // A low courtyard border with softly colored ceramic accents.
  for (let i = 0; i < 12; i++) {
    const tx = -42.5 + i * 2.65;
    box(world, tx, .32, -13.60, 2.4, .04, 1.30, i % 2 ? '#efddb9' : '#f9e9ca');
    box(world, tx, .27, -14.32, 2.41, .04, .075, '#cda975');
  }
}

function floweringGarden(world: THREE.Group) {
  // Clustered blooms, soft green foliage and golden centres create the lush garden in the key art.
  const beds: [number, number, number][] = [
    [-43, -17.3, 3.5],[-38.2,-17.3,3.1],[-17.7,-17.2,3],[-12.7,-17.2,2.7],
    [-9.4,-16.8,2],[-9.4,-7.7,2.2],[9.7,-13.7,2.2],[10.1,-7.5,2.2],
    [15,-19,2.6],[20,-19,2.7],[46,-19,2.8],[49,-13.7,2.6],
    [-44,14,2.8],[-39,15,2.6],[21,20,2.4],[42,18,2.5],
  ];
  for (const [x, z, width] of beds) {
    box(world, x, .16, z, width + .45, .27, 1.18, '#f3ddb7');
    box(world, x, .33, z, width + .25, .13, .97, '#4d955a');
    const count = Math.round(width * 3.1);
    for (let i = 0; i < count; i++) {
      const px = x - width / 2 + (i + .4) * width / count;
      const pz = z + (i % 3 - 1) * .25;
      const height = .54 + (i % 3) * .08;
      cyl(world, px, height, pz, .025, .033, .41, '#449c55', 0, 5);
      sphere(world, px - .10, .51, pz, .15, .055, .085, '#469756');
      sphere(world, px + .10, .54, pz, .14, .06, .085, '#69b76b');
      const flowers = ['#f683a8','#ffb63e','#f3e8ca','#c88ed7','#ec727b','#fbd178'];
      for (let petal = 0; petal < 4; petal++) {
        const a = petal * Math.PI / 2;
        sphere(world, px + Math.cos(a) * .10, height + .24 + Math.sin(i) * .035, pz + Math.sin(a) * .10, .11, .09, .10, flowers[(i + petal * 2) % flowers.length]);
      }
      sphere(world, px, height + .24, pz, .066, .068, .066, '#ffe997');
    }
  }
  // Sculpted hedges along the mosque steps, with depth instead of isolated flat flowers.
  for (const zz of [-18.7, -16.5]) {
    for (const xx of [-43, -40.8, -15.6, -13.4]) {
      sphere(world, xx, .65, zz, .82, .55, .62, '#4c9a5c');
      sphere(world, xx - .25, 1.00, zz - .10, .54, .32, .45, '#75bc71');
    }
  }
}

function townDetails(world: THREE.Group) {
  // The walk from spawn to the mosque receives warm stone pavers like the illustrated preview.
  for (let x = -4.0; x <= 4.0; x += 1.35) for (let z = 3.3; z <= 15.4; z += 1.65) {
    box(world, x, .103, z, 1.24, .028, 1.52, (Math.round(x * 10 + z * 3) % 4 === 0) ? '#eadfc7' : '#f7ebd5');
  }
  for (const edge of [-4.75,4.75]) box(world, edge, .12, 9.4, .19, .068, 13.1, '#d7c4a5');
  // Painted shop and school details create depth at the building facades.
  for (const floor of [4.8, 8.3]) {
    for (const bx of [21, 27, 33, 39, 45]) {
      box(world, bx, floor - 1.36, -24.39, 3.58, .20, .42, '#f7e7c5');
      box(world, bx - 1.83, floor, -24.55, .16, 2.35, .30, '#fff5d9');
      box(world, bx + 1.83, floor, -24.55, .16, 2.35, .30, '#fff5d9');
    }
  }
  for (const px of [-44,-36,-28,-20]) {
    box(world, px, 5.83, 29.7, 7.4, .14, .45, '#fff2d7');
    box(world, px, 4.95, 29.4, 7.4, .11, .25, '#eec676');
  }
  // Leafy shrubs around central plaza and the park add scale and warm color contrast.
  for (const [x,z] of [[-11,-19],[11,-19],[-11,-7],[11,-7],[-9,13],[9,13],[18,15],[44,17],[-46,12],[-13,13]] as [number,number][]) {
    for (let i=0;i<3;i++) sphere(world,x + (i-1)*.58,.49,z+(i%2)*.24,.62,.48,.54,i%2?'#70b866':'#4a9a58');
  }
  // A few pavement light points and flowering urns near the fountain.
  for (const a of [0,Math.PI/2,Math.PI,Math.PI*1.5]) {
    const xx = Math.sin(a)*9.3, zz=-12+Math.cos(a)*7.7;
    cyl(world,xx,.43,zz,.71,.55,.74,'#ead4a5',0,12);
    sphere(world,xx,.80,zz,.78,.45,.75,'#4b9b58');
    for(let i=0;i<4;i++) sphere(world,xx+Math.sin(i*1.57)*.43,1.15,zz+Math.cos(i*1.57)*.40,.20,.18,.20,i%2?'#f7b34e':'#ed85a4');
  }
}

export function enhanceWorld(world: THREE.Group, obstacles: Obstacle[]) {
  mosqueDetails(world, obstacles);
  floweringGarden(world);
  townDetails(world);
}

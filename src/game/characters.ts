import * as THREE from 'three';

export interface CharacterRig {
  group: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  head: THREE.Group;
}

function material(color: string, roughness = .68, metalness = 0) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}
function piece(geometry: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D) {
  const part = new THREE.Mesh(geometry, mat);
  part.position.set(x, y, z);
  part.castShadow = true;
  part.receiveShadow = true;
  parent.add(part);
  return part;
}
function curve(parent: THREE.Object3D, points: THREE.Vector3[], mat: THREE.Material, radius = .016) {
  return piece(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 14, radius, 5, false), mat, 0, 0, 0, parent);
}
function ball(parent: THREE.Object3D, mat: THREE.Material, x: number, y: number, z: number, rx: number, ry = rx, rz = rx) {
  const part = piece(new THREE.SphereGeometry(1, 16, 12), mat, x, y, z, parent);
  part.scale.set(rx, ry, rz);
  return part;
}

export function createCharacter(color = '#36a99b', female = false, scale = 1): CharacterRig {
  const group = new THREE.Group();
  group.name = 'SahabatRig';
  const skin = material('#f5c59d', .56);
  const skinShade = material('#eaa988', .65);
  const blush = material('#e99585', .71);
  const hair = material('#342a29', .83);
  const eyes = material('#fffdf4', .29);
  const iris = material('#63412b', .27);
  const pupil = material('#1e1c21', .17);
  const sparkle = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const smile = material('#9a5148', .66);
  const ivory = material('#f7f6ea', .78);
  const warmIvory = material('#e9e7d9', .78);
  const dark = material('#344769', .84);
  const blue = material('#376ba4', .55);
  const blueLight = material('#5591ca', .5);
  const blueDark = material('#2d5682', .67);
  const gold = material('#e7bf62', .4, .2);
  const outfit = material(color, .82);
  outfit.name = 'cloth';
  const scarf = female ? outfit : warmIvory;

  // Rounded child proportions and a long modest tunic, with bright embroidered detail.
  const torso = piece(new THREE.CapsuleGeometry(.39, .58, 5, 12), female ? outfit : ivory, 0, 1.18, 0, group);
  torso.scale.set(1, 1, .79);
  if (female) {
    const skirt = piece(new THREE.CylinderGeometry(.36, .58, .72, 20, 1), outfit, 0, .69, 0, group);
    skirt.scale.z = .82;
    piece(new THREE.CylinderGeometry(.59, .59, .065, 20), material('#eacbca'), 0, .325, 0, group).scale.z = .82;
  } else {
    const hem = piece(new THREE.CylinderGeometry(.38, .42, .25, 18), ivory, 0, .67, 0, group);
    hem.scale.z = .78;
    piece(new THREE.BoxGeometry(.48, .025, .018), gold, 0, .62, .325, group);
  }
  // Collar and buttons remain visible even when the child turns to face the camera.
  ball(group, female ? material('#f7e6df') : warmIvory, 0, 1.64, .24, .185, .10, .11);
  piece(new THREE.BoxGeometry(.065, .5, .038), female ? warmIvory : outfit, 0, 1.31, .325, group);
  for (let j = 0; j < 3; j++) ball(group, gold, 0, 1.48 - j * .135, .353, .028, .028, .02);
  if (female) {
    curve(group, [new THREE.Vector3(-.22, 1.36, .318), new THREE.Vector3(0, 1.26, .349), new THREE.Vector3(.22, 1.36, .318)], gold, .018);
  }

  // Separate animated rig groups are deliberately named for the exported GLB and mixer.
  const head = new THREE.Group(); head.name = 'head'; head.position.y = 1.95; group.add(head);
  if (female) {
    ball(head, scarf, 0, .05, -.045, .52, .56, .47);
    // The lighter layered shawl falls below the chin and folds over the shoulders.
    const wrap = piece(new THREE.ConeGeometry(.50, .65, 22), scarf, 0, -.47, -.04, head);
    wrap.rotation.z = Math.PI; wrap.scale.z = .83;
    ball(head, material('#f2b4b3'), 0, -.34, .13, .39, .27, .24);
    ball(head, skin, 0, .05, .17, .405, .435, .30);
    curve(head, [new THREE.Vector3(-.34, -.15, .34), new THREE.Vector3(-.21, -.30, .40), new THREE.Vector3(0, -.35, .36), new THREE.Vector3(.21, -.30, .40), new THREE.Vector3(.34, -.15, .34)], material('#e2a3a4'), .031);
    curve(head, [new THREE.Vector3(-.32, .29, .33), new THREE.Vector3(0, .48, .32), new THREE.Vector3(.32, .29, .33)], gold, .016);
  } else {
    ball(head, skin, 0, .045, 0, .455, .47, .42);
    ball(head, hair, 0, .33, -.03, .47, .25, .40);
    for (const x of [-.39, .39]) ball(head, hair, x, .25, .07, .10, .18, .18);
    const cap = piece(new THREE.CylinderGeometry(.425, .455, .19, 24), ivory, 0, .478, -.02, head);
    cap.scale.z = .96;
    ball(head, ivory, 0, .56, -.02, .43, .10, .39);
    const band = piece(new THREE.CylinderGeometry(.46, .46, .058, 24), warmIvory, 0, .39, -.02, head); band.scale.z = .96;
    for (const x of [-.26, -.13, 0, .13, .26]) {
      const dot = piece(new THREE.BoxGeometry(.06, .025, .012), gold, x, .43, .415, head);
      dot.rotation.z = x * .9;
    }
  }

  // Friendly, expressive face: whites, brown irises, black pupils, catchlights, brows, cheeks.
  const faceZ = female ? .432 : .404;
  for (const side of [-1, 1]) {
    const x = side * .166;
    ball(head, eyes, x, .08, faceZ, .104, .118, .047);
    ball(head, iris, x + side * .012, .074, faceZ + .041, .067, .080, .027);
    ball(head, pupil, x + side * .014, .074, faceZ + .063, .043, .058, .016);
    ball(head, sparkle, x - .018, .111, faceZ + .078, .016, .020, .008);
    curve(head, [new THREE.Vector3(x - .08, .236, faceZ - .004), new THREE.Vector3(x, .264, faceZ + .015), new THREE.Vector3(x + .08, .232, faceZ - .004)], hair, .021);
    ball(head, blush, side * .304, -.11, faceZ - .035, .082, .04, .014);
    if (!female) ball(head, skin, side * .45, -.025, 0, .082, .105, .08);
  }
  ball(head, skinShade, 0, -.06, faceZ + .007, .058, .064, .055);
  curve(head, [new THREE.Vector3(-.105, -.222, faceZ + .003), new THREE.Vector3(-.047, -.252, faceZ + .042), new THREE.Vector3(0, -.260, faceZ + .048), new THREE.Vector3(.047, -.252, faceZ + .042), new THREE.Vector3(.105, -.222, faceZ + .003)], smile, .019);

  function makeArm(side: -1 | 1) {
    const arm = new THREE.Group(); arm.name = side < 0 ? 'leftArm' : 'rightArm'; arm.position.set(side * .48, 1.51, 0); group.add(arm);
    ball(arm, female ? outfit : ivory, 0, -.13, 0, .19, .24, .18);
    const sleeve = piece(new THREE.CapsuleGeometry(.14, .40, 4, 10), female ? outfit : ivory, 0, -.32, 0, arm);
    sleeve.rotation.z = side * .08;
    ball(arm, female ? warmIvory : outfit, 0, -.57, .01, .153, .065, .14);
    ball(arm, skin, 0, -.68, .025, .125, .15, .12);
    ball(arm, skin, side * -.13, -.645, .055, .052, .071, .065);
    return arm;
  }
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  function makeLeg(side: -1 | 1) {
    const leg = new THREE.Group(); leg.name = side < 0 ? 'leftLeg' : 'rightLeg'; leg.position.set(side * .21, .78, 0); group.add(leg);
    piece(new THREE.CapsuleGeometry(.155, .49, 4, 10), dark, 0, -.30, 0, leg);
    ball(leg, warmIvory, 0, -.64, .08, .18, .10, .23);
    const shoe = ball(leg, ivory, 0, -.72, .135, .205, .108, .27);
    shoe.position.z += .03;
    piece(new THREE.BoxGeometry(.38, .035, .49), warmIvory, 0, -.79, .15, leg);
    for (let i = 0; i < 2; i++) piece(new THREE.BoxGeometry(.20, .011, .025), blueLight, 0, -.647 - i * .033, .365, leg);
    return leg;
  }
  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);

  // Rounded little blue school bag with real flap, side straps and golden mosque motif.
  ball(group, blue, 0, 1.14, -.42, .36, .43, .22);
  ball(group, blueDark, 0, .91, -.60, .30, .17, .08);
  piece(new THREE.BoxGeometry(.50, .065, .05), blueLight, 0, 1.48, -.61, group);
  for (const side of [-1, 1]) {
    piece(new THREE.BoxGeometry(.060, .64, .075), blueLight, side * .29, 1.22, -.255, group).rotation.z = side * .22;
    ball(group, gold, side * .30, 1.18, -.51, .032, .032, .025);
  }
  const badge = piece(new THREE.CircleGeometry(.125, 5), gold, 0, 1.16, -.652, group);
  badge.rotation.y = Math.PI;
  piece(new THREE.BoxGeometry(.085, .13, .016), ivory, 0, 1.16, -.665, group);
  ball(group, gold, 0, 1.265, -.661, .024);
  for (const x of [-.16, .16]) ball(group, warmIvory, x, 1.08, -.636, .02);

  group.scale.setScalar(scale);
  return { group, leftArm, rightArm, leftLeg, rightLeg, head };
}

export function animateCharacter(rig: CharacterRig, time: number, moving: boolean, running = false, wave = false) {
  const speed = running ? 13 : 8;
  const stride = moving ? Math.sin(time * speed) * .57 : Math.sin(time * 2) * .025;
  rig.leftLeg.rotation.x = stride;
  rig.rightLeg.rotation.x = -stride;
  rig.leftArm.rotation.x = -stride * .82;
  rig.rightArm.rotation.x = wave ? -2.35 + Math.sin(time * 8) * .22 : stride * .82;
  rig.head.rotation.z = moving ? Math.sin(time * speed) * .022 : Math.sin(time * 1.4) * .018;
  rig.head.rotation.y = wave ? Math.sin(time * 1.5) * .08 : 0;
  rig.group.position.y = moving ? Math.abs(Math.sin(time * speed)) * .047 : 0;
}

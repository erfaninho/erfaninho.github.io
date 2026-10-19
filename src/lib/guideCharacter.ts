import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

// A small, deliberately illustrated figure: the portrait informs the identity,
// while every visible part is a complete, softly rounded 3D shape.
export function createGuideCharacter() {
  const root = new THREE.Group();
  const head = new THREE.Group();
  head.position.y = 0.36;
  root.add(head);
  const matte = (color: string) => new THREE.MeshStandardMaterial({ color, roughness: 0.94, metalness: 0 });
  const skin = matte("#d19a6c");
  const earShade = matte("#b97f58");
  const hair = matte("#2b211e");
  const curlShade = matte("#382923");
  const beard = matte("#30231f");
  const shirt = matte("#282d32");
  const collar = matte("#171c21");
  const frame = matte("#252221");
  const eyeInk = matte("#35251e");
  const smileInk = matte("#75472f");
  const sphere = new THREE.SphereGeometry(1, 24, 18);
  const part = (parent: THREE.Group, geometry: THREE.BufferGeometry, material: THREE.Material, position: [number, number, number]) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position);
    parent.add(mesh);
    return mesh;
  };
  const oval = (parent: THREE.Group, material: THREE.Material, position: [number, number, number], scale: [number, number, number]) => {
    const mesh = part(parent, sphere, material, position);
    mesh.scale.set(...scale);
    return mesh;
  };
  const softBox = (width: number, height: number, depth: number, radius: number) => new RoundedBoxGeometry(width, height, depth, 4, radius);

  // A compact shirt and shoulders give the figure a clean silhouette at phone sizes.
  part(root, softBox(1.36, 0.82, 0.70, 0.28), shirt, [0, -0.82, -0.03]);
  oval(root, shirt, [-0.57, -0.67, -0.02], [0.24, 0.28, 0.31]);
  oval(root, shirt, [0.57, -0.67, -0.02], [0.24, 0.28, 0.31]);
  part(root, new THREE.CylinderGeometry(0.21, 0.23, 0.31, 24), skin, [0, -0.32, 0.01]);
  const neckline = part(root, new THREE.TorusGeometry(0.215, 0.035, 10, 40), collar, [0, -0.445, 0.03]);
  neckline.rotation.x = Math.PI / 2;

  // The large rounded head and simple painted eyes read as a toy, rather than skin.
  oval(head, hair, [0, 0.08, -0.20], [0.65, 0.73, 0.46]);
  part(head, softBox(1.12, 1.25, 0.94, 0.36), skin, [0, 0.02, 0.02]);
  for (const side of [-1, 1]) {
    oval(head, skin, [side * 0.565, -0.015, 0], [0.10, 0.16, 0.10]);
    oval(head, earShade, [side * 0.614, -0.015, 0.05], [0.036, 0.082, 0.025]);
  }

  const cap = new THREE.SphereGeometry(1, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.49);
  const hairCap = part(head, cap, hair, [0, 0.245, -0.04]);
  hairCap.scale.set(0.66, 0.59, 0.53);
  const curls: [number, number, number, number][] = [
    [-0.43, 0.55, 0.36, 0.16], [-0.24, 0.68, 0.38, 0.16], [-0.03, 0.73, 0.35, 0.15],
    [0.19, 0.69, 0.36, 0.16], [0.39, 0.58, 0.35, 0.16],
    [-0.55, 0.37, 0.23, 0.15], [-0.61, 0.14, 0.12, 0.14], [-0.60, -0.09, 0.08, 0.14],
    [-0.56, -0.29, 0.01, 0.12], [0.56, 0.37, 0.22, 0.15], [0.62, 0.14, 0.10, 0.14],
    [0.61, -0.09, 0.04, 0.14], [0.55, -0.30, -0.01, 0.12],
    [-0.39, 0.78, -0.02, 0.14], [-0.16, 0.83, -0.03, 0.14], [0.09, 0.83, -0.04, 0.14],
    [0.34, 0.76, -0.04, 0.14],
  ];
  curls.forEach(([x, y, z, size], index) => {
    const curl = oval(head, index % 5 === 0 ? curlShade : hair, [x, y, z], [size, size * 0.91, size]);
    curl.rotation.z = x * -0.2;
  });

  part(head, softBox(0.86, 0.58, 0.25, 0.24), beard, [0, -0.35, 0.33]);
  for (const side of [-1, 1]) {
    const moustache = oval(head, beard, [side * 0.075, -0.235, 0.495], [0.115, 0.045, 0.035]);
    moustache.rotation.z = side * -0.16;
  }
  oval(head, skin, [0, -0.065, 0.49], [0.075, 0.10, 0.09]);
  const smile = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.11, -0.35, 0.515),
    new THREE.Vector3(0, -0.415, 0.525), new THREE.Vector3(0.11, -0.35, 0.515));
  part(head, new THREE.TubeGeometry(smile, 20, 0.016, 8, false), smileInk, [0, 0, 0]);

  const eyes: THREE.Group[] = [];
  for (const side of [-1, 1]) {
    const eye = new THREE.Group();
    eye.position.set(side * 0.235, 0.095, 0.493);
    oval(eye, eyeInk, [0, 0, 0], [0.036, 0.05, 0.023]);
    head.add(eye);
    eyes.push(eye);
    const rim = part(head, new THREE.TorusGeometry(0.20, 0.022, 10, 48), frame, [side * 0.235, 0.10, 0.505]);
    rim.scale.y = 0.96;
    const temple = part(head, new THREE.CylinderGeometry(0.018, 0.018, 0.31, 8), frame, [side * 0.44, 0.15, 0.35]);
    temple.rotation.x = Math.PI / 2;
    temple.rotation.z = side * -0.1;
  }
  const bridge = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.04, 0.13, 0.52),
    new THREE.Vector3(0, 0.18, 0.535), new THREE.Vector3(0.04, 0.13, 0.52));
  part(head, new THREE.TubeGeometry(bridge, 12, 0.018, 8, false), frame, [0, 0, 0]);

  const arm = new THREE.Group();
  arm.position.set(-0.66, -0.57, 0.02);
  oval(arm, shirt, [0, -0.15, 0], [0.13, 0.26, 0.14]);
  oval(arm, skin, [0, -0.46, 0.02], [0.09, 0.16, 0.08]);
  root.add(arm);
  let meshCount = 0;
  root.traverse((object) => { if (object instanceof THREE.Mesh) meshCount++; });
  return { root, head, eyes, arm, baseY: 0, meshCount };
}

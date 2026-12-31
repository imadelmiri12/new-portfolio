import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Original stylised character, built from primitives (no external 3D asset)
const mat = (color: string, roughness = 0.6, extra: THREE.MeshStandardMaterialParameters = {}) =>
  new THREE.MeshStandardMaterial({ color, roughness, ...extra });

const skin = mat("#f3c9ab", 0.6, { emissive: "#3a1f14", emissiveIntensity: 0.35 });
const hair = mat("#2b1b14", 0.45, { emissive: "#160c08", emissiveIntensity: 0.6 });
const fade = mat("#4a342b", 0.85);
const polo = mat("#f6f1e6", 0.85, { emissive: "#4a463e", emissiveIntensity: 0.3 });
const pants = mat("#2f4a73", 0.85);
const shoe = mat("#15121a", 0.5);
const rib = mat("#e6dfd0", 0.95);
const wood = mat("#2a2233", 0.5);
const metal = mat("#8d86a0", 0.35, { metalness: 0.7 });
const lips = mat("#c4766a", 0.5);

type V = [number, number, number];

function add(parent: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material, pos: V, scale: V = [1, 1, 1], rot: V = [0, 0, 0]) {
  const mesh = new THREE.Mesh(geo, m);
  mesh.position.set(...pos);
  mesh.scale.set(...scale);
  mesh.rotation.set(...rot);
  parent.add(mesh);
  return mesh;
}
const sphere = (r: number) => new THREE.SphereGeometry(r, 48, 32);
const capsule = (r: number, l: number) => new THREE.CapsuleGeometry(r, l, 8, 24);
const box = (w: number, h: number, d: number, r = 0.04) => new RoundedBoxGeometry(w, h, d, 4, r);

// A limb is a tube between two points with round ends
function limb(parent: THREE.Object3D, r: number, m: THREE.Material) {
  const tube = add(parent, new THREE.CylinderGeometry(r, r, 1, 24), m, [0, 0, 0]);
  const a = add(parent, sphere(r), m, [0, 0, 0]);
  const b = add(parent, sphere(r), m, [0, 0, 0]);
  const up = new THREE.Vector3(0, 1, 0);
  const dir = new THREE.Vector3();
  return (from: THREE.Vector3, to: THREE.Vector3) => {
    a.position.copy(from);
    b.position.copy(to);
    dir.subVectors(to, from);
    tube.position.copy(from).addScaledVector(dir, 0.5);
    tube.scale.y = dir.length();
    tube.quaternion.setFromUnitVectors(up, dir.normalize());
  };
}

function buildHead() {
  const head = new THREE.Group();
  add(head, sphere(0.6), skin, [0, 0, 0], [0.93, 1.07, 0.92]);
  add(head, sphere(0.42), skin, [0, -0.26, 0.09], [1.02, 0.9, 1]); // jaw

  // ears
  for (const s of [-1, 1]) {
    add(head, sphere(0.14), skin, [s * 0.56, -0.02, -0.02], [0.55, 1, 0.8]);
    add(head, sphere(0.07), lips, [s * 0.605, -0.02, 0.01], [0.3, 1, 0.8]);
  }

  // hair: tapered sides, short textured top lifted at the front (from the photo)
  add(head, new THREE.SphereGeometry(0.612, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.5), fade,
    [0, 0.06, -0.035], [0.95, 1.05, 0.95], [-0.5, 0, 0]);
  add(head, new THREE.SphereGeometry(0.63, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.34), hair,
    [0, 0.085, -0.02], [0.94, 1.09, 0.96], [-0.2, 0, 0]);
  add(head, sphere(0.42), hair, [0, 0.5, 0], [1.14, 0.56, 1.1]);
  // swept-forward strands, denser and higher towards the front
  for (let i = 0; i < 90; i++) {
    const r = Math.sqrt((i + 0.5) / 90), t = i * 2.39996;
    const x = Math.cos(t) * r * 0.4, z = Math.sin(t) * r * 0.39;
    const lift = Math.max(0, z) * 0.22;
    add(head, capsule(0.052, 0.17), hair, [x, 0.66 - r * r * 0.19 + lift, z], [1.1, 1, 0.8],
      [Math.PI / 2 - 0.3 - Math.max(0, z), 0, -x * 0.7]);
  }

  // eyes, eyelids, brows
  const lids: THREE.Mesh[] = [];
  for (const s of [-1, 1]) {
    const x = s * 0.21;
    add(head, sphere(0.105), mat("#f7f3ee", 0.25), [x, 0.02, 0.49], [1.1, 0.8, 0.55]);
    add(head, sphere(0.058), mat("#3b2417", 0.2), [x, 0.015, 0.545], [1, 1, 0.5]);
    add(head, sphere(0.028), mat("#050304", 0.1), [x, 0.015, 0.574], [1, 1, 0.45]);
    add(head, sphere(0.012), mat("#ffffff", 0.1, { emissive: "#ffffff" }), [x + 0.022, 0.038, 0.587]);
    const lid = add(head, sphere(0.112), skin, [x, 0.1, 0.49], [1.12, 0.16, 0.66]);
    lids.push(lid);
    add(head, capsule(0.032, 0.19), hair, [x, 0.17, 0.545], [1, 1, 0.7], [0, s * 0.3, Math.PI / 2 - s * 0.07]);
  }

  // nose, moustache, mouth, chin
  add(head, capsule(0.058, 0.14), skin, [0, -0.08, 0.56], [1, 1, 1], [-0.28, 0, 0]);
  add(head, sphere(0.085), skin, [0, -0.17, 0.565], [1.15, 0.75, 0.9]);
  for (const s of [-1, 1])
    add(head, capsule(0.018, 0.13), hair, [s * 0.08, -0.265, 0.535], [1, 1, 0.7], [0, s * 0.3, Math.PI / 2 - s * 0.16]);
  add(head, new THREE.TorusGeometry(0.11, 0.019, 12, 32, Math.PI * 0.7), lips,
    [0, -0.27, 0.51], [1, 0.75, 1], [0, 0, Math.PI * 1.15]);
  add(head, sphere(0.08), fade, [0, -0.56, 0.34], [1.3, 0.5, 0.7]);

  return { head, lids };
}

export function buildCharacter() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  const desk = new THREE.Group();
  root.add(body, desk);

  // torso, neck, collar
  add(body, capsule(0.55, 0.62), polo, [0, 1.72, 0], [1.18, 1, 0.72]);
  add(body, sphere(0.62), polo, [0, 2.02, -0.01], [1.3, 0.56, 0.68]);
  add(body, new THREE.CylinderGeometry(0.22, 0.25, 0.42, 32), skin, [0, 2.45, 0.02]);
  const vee = new THREE.Shape();
  vee.moveTo(-0.15, 0); vee.lineTo(0.15, 0); vee.lineTo(0, -0.26);
  add(body, new THREE.ShapeGeometry(vee), skin, [0, 2.3, 0.405], [1, 1, 1], [-0.22, 0, 0]);
  for (const s of [-1, 1]) {
    add(body, box(0.34, 0.15, 0.05, 0.025), polo, [s * 0.2, 2.29, 0.37], [1, 1, 1], [-0.35, s * 0.3, -s * 0.55]);
    add(body, box(0.3, 0.1, 0.05, 0.025), polo, [s * 0.2, 2.34, 0.2], [1, 1, 1], [-1.1, s * 0.5, s * 0.25]);
  }
  add(body, box(0.02, 0.22, 0.02, 0.006), metal, [0, 1.95, 0.43], [1, 1, 1], [-0.08, 0, 0]);

  const { head, lids } = buildHead();
  const neck = new THREE.Group(); // head turns around the top of the neck
  neck.position.set(0, 2.55, 0.02);
  head.position.set(0, 0.55, 0.04);
  neck.add(head);
  body.add(neck);

  // legs, seated
  for (const s of [-1, 1]) {
    const hip = new THREE.Vector3(s * 0.3, 1.02, 0);
    const knee = new THREE.Vector3(s * 0.36, 1.02, 0.95);
    const foot = new THREE.Vector3(s * 0.36, 0.0, 1.05);
    limb(body, 0.24, pants)(hip, knee);
    limb(body, 0.18, pants)(knee, foot);
    add(body, box(0.34, 0.18, 0.56, 0.08), shoe, [s * 0.36, -0.08, 1.18]);
  }

  // arms: posed every frame between "resting" and "typing"
  const arms = [-1, 1].map((s) => ({
    s,
    sleeve: limb(body, 0.19, polo),
    band: limb(body, 0.198, rib),
    upper: limb(body, 0.14, skin),
    fore: limb(body, 0.125, skin),
    hand: add(body, sphere(0.14), skin, [0, 0, 0], [0.9, 0.6, 1.25]),
  }));
  const p = () => new THREE.Vector3();
  const shoulder = p(), mid = p(), elbow = p(), hand = p(), a = p(), b = p();
  const poseArms = (typing: number, time: number) => {
    for (const arm of arms) {
      const s = arm.s;
      shoulder.set(s * 0.62, 2.08, 0);
      elbow.set(s * 0.9, 1.45, -0.02).lerp(a.set(s * 0.82, 1.56, 0.3), typing);
      hand.set(s * 0.72, 1.12, 0.45).lerp(b.set(s * 0.3, 1.6, 1.05), typing);
      hand.y += Math.max(0, Math.sin(time * 13 + s * 1.7)) * 0.07 * typing;
      mid.copy(shoulder).lerp(elbow, 0.55);
      arm.sleeve(shoulder, mid);
      arm.band(a.copy(shoulder).lerp(mid, 0.86), mid);
      arm.upper(mid, elbow);
      arm.fore(elbow, hand);
      arm.hand.position.copy(hand);
    }
  };

  // chair, desk, computer
  add(desk, box(1.15, 0.12, 1.0), wood, [0, 0.74, -0.05]);
  add(desk, box(1.1, 1.25, 0.1), wood, [0, 1.5, -0.62]);
  for (const x of [-0.48, 0.48])
    for (const z of [-0.5, 0.36]) add(desk, new THREE.CylinderGeometry(0.035, 0.035, 0.95, 12), metal, [x, 0.22, z]);
  add(desk, box(2.9, 0.1, 1.25), mat("#e9e4f2", 0.4), [0, 1.4, 1.5]);
  for (const x of [-1.35, 1.35])
    for (const z of [0.98, 2.02]) add(desk, new THREE.CylinderGeometry(0.04, 0.04, 1.65, 12), metal, [x, 0.55, z]);
  add(desk, box(1.0, 0.06, 0.34, 0.02), wood, [0, 1.48, 1.12]);
  const glow = mat("#3a1030", 0.3, { emissive: "#ff5fc8", emissiveIntensity: 0.9 });
  add(desk, box(1.35, 0.85, 0.07), wood, [0, 2.15, 1.95]);
  add(desk, new THREE.PlaneGeometry(1.25, 0.75), glow, [0, 2.15, 1.91], [1, 1, 1], [0, Math.PI, 0]);
  add(desk, new THREE.PlaneGeometry(1.25, 0.75), glow, [0, 2.15, 1.99]);
  add(desk, box(0.1, 0.35, 0.08), metal, [0, 1.62, 1.97]);
  add(desk, box(0.5, 0.04, 0.3, 0.015), metal, [0, 1.47, 1.97]);

  return { root, desk, neck, lids, poseArms, glow };
}

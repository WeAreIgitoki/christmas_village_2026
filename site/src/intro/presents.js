import * as THREE from 'three';
import gsap from 'gsap';

// size: [width, height, depth]
export const PRESENTS = [
  { label: 'red striped present', pos: [-1.05, 0, 0.7], size: [0.62, 0.46, 0.62], rotY: 0.35, paper: 'stripes', colors: ['#a3342b', '#f3e7c9'], ribbon: '#d9a72e' },
  { label: 'gold present', featured: true, pos: [0.1, 0, 1.12], size: [0.72, 0.56, 0.72], rotY: -0.12, paper: 'stars', colors: ['#d4a12d', '#b9861c'], ribbon: '#1f4a2c', shiny: true },
  { label: 'green dotted present', pos: [1.08, 0, 0.6], size: [0.5, 0.66, 0.5], rotY: -0.45, paper: 'dots', colors: ['#1f4a2c', '#d9a72e'], ribbon: '#a3342b' },
  { label: 'small cream present', pos: [-0.5, 0, 1.55], size: [0.38, 0.3, 0.38], rotY: 0.7, paper: 'plaid', colors: ['#efe5c8', '#a3342b'], ribbon: '#a3342b' },
  { label: 'tall red present', pos: [0.85, 0, 1.45], size: [0.34, 0.42, 0.34], rotY: 0.2, paper: 'plain', colors: ['#a3342b', '#a3342b'], ribbon: '#efe5c8' },
];

function paperTexture(kind, [bg, fg]) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = bg;
  g.fillRect(0, 0, 256, 256);
  g.fillStyle = fg;
  g.strokeStyle = fg;
  if (kind === 'stripes') {
    g.lineWidth = 18;
    for (let x = -256; x < 512; x += 52) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 256, 256); g.stroke(); }
  } else if (kind === 'dots') {
    for (let y = 0; y < 256; y += 42) for (let x = (y / 42) % 2 ? 21 : 0; x < 270; x += 42) {
      g.beginPath(); g.arc(x, y, 7, 0, Math.PI * 2); g.fill();
    }
  } else if (kind === 'stars') {
    for (let y = 16; y < 256; y += 56) for (let x = (y / 56) % 2 ? 44 : 16; x < 270; x += 56) {
      g.save(); g.translate(x, y); g.beginPath();
      for (let k = 0; k < 10; k++) {
        const r = k % 2 ? 4 : 10, a = (k / 10) * Math.PI * 2 - Math.PI / 2;
        g.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      g.closePath(); g.fill(); g.restore();
    }
  } else if (kind === 'plaid') {
    g.globalAlpha = 0.5;
    for (let x = 0; x < 256; x += 64) { g.fillRect(x, 0, 10, 256); g.fillRect(0, x, 256, 10); }
    g.globalAlpha = 0.25;
    for (let x = 28; x < 256; x += 64) { g.fillRect(x, 0, 3, 256); g.fillRect(0, x, 256, 3); }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

const HIDDEN = new THREE.MeshBasicMaterial({ visible: false });
// BoxGeometry face order: +x, -x, +y, -y, +z, -z
const openTop = (m) => [m, m, HIDDEN, m, m, m];
// a ribbon running along x only shows on the ±x walls, one along z on the ±z walls;
// the other faces would cut through the open box
const endsX = (m) => [m, m, HIDDEN, HIDDEN, HIDDEN, HIDDEN];
const endsZ = (m) => [HIDDEN, HIDDEN, HIDDEN, HIDDEN, m, m];

export function buildPresent(cfg, index) {
  const [w, h, d] = cfg.size;
  const lidH = Math.min(0.13, h * 0.24);
  const bh = h - lidH * 0.7; // base height; the lid overlaps it a little
  const rw = Math.min(w, d) * 0.13; // ribbon width

  const group = new THREE.Group();
  group.position.set(...cfg.pos);
  group.rotation.y = cfg.rotY;

  const paper = new THREE.MeshStandardMaterial({
    map: paperTexture(cfg.paper, cfg.colors),
    roughness: cfg.shiny ? 0.32 : 0.6,
    metalness: cfg.shiny ? 0.45 : 0.04,
  });
  const ribbon = new THREE.MeshStandardMaterial({ color: cfg.ribbon, roughness: 0.35, metalness: 0.25 });
  const tissue = new THREE.MeshStandardMaterial({ color: 0xf3e2b4, roughness: 0.95, side: THREE.BackSide });

  // base, open at the top so we can look inside
  const base = new THREE.Mesh(new THREE.BoxGeometry(w, bh, d), openTop(paper));
  base.position.y = bh / 2;
  const inner = new THREE.Mesh(new THREE.BoxGeometry(w * 0.95, bh * 0.96, d * 0.95), openTop(tissue));
  inner.position.y = bh / 2 + bh * 0.02;
  // thin frame on top of the walls so the gap between paper and tissue is hidden
  const rimGroup = new THREE.Group();
  const slab = (sx, sz, x, z) => {
    const s = new THREE.Mesh(new THREE.BoxGeometry(sx, 0.004, sz), paper);
    s.position.set(x, bh, z);
    rimGroup.add(s);
  };
  slab(w, d * 0.025, 0, d * 0.4875); slab(w, d * 0.025, 0, -d * 0.4875);
  slab(w * 0.025, d, w * 0.4875, 0); slab(w * 0.025, d, -w * 0.4875, 0);
  group.add(base, inner, rimGroup);

  const bandA = new THREE.Mesh(new THREE.BoxGeometry(w * 1.01, bh * 1.002, rw), endsX(ribbon));
  bandA.position.y = bh / 2;
  const bandB = new THREE.Mesh(new THREE.BoxGeometry(rw, bh * 1.002, d * 1.01), endsZ(ribbon));
  bandB.position.y = bh / 2;
  group.add(bandA, bandB);

  // warm light from inside, off until the lid opens
  const glowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(w * 0.9, d * 0.9),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.7, 0.9), transparent: true, opacity: 0, toneMapped: false }),
  );
  glowPlane.rotation.x = -Math.PI / 2;
  glowPlane.position.y = bh * 0.06;
  const glow = new THREE.PointLight(0xffd27a, 0, 3, 1.5);
  glow.position.y = bh * 0.8;
  group.add(glowPlane, glow);

  // ---- lid, hinged on its back edge ----
  const hinge = new THREE.Group();
  hinge.position.set(0, bh - lidH * 0.3, -d * 0.53);
  const lw = w * 1.06, ld = d * 1.06;
  const lid = new THREE.Mesh(new THREE.BoxGeometry(lw, lidH, ld), paper);
  lid.position.set(0, lidH / 2, d * 0.53);
  const lidBandA = new THREE.Mesh(new THREE.BoxGeometry(lw * 1.005, lidH * 1.01, rw), ribbon);
  const lidBandB = new THREE.Mesh(new THREE.BoxGeometry(rw, lidH * 1.01, ld * 1.005), ribbon);
  lidBandA.position.copy(lid.position);
  lidBandB.position.copy(lid.position);

  // bow: two loops, a knot and two tails
  const bow = new THREE.Group();
  const s = Math.min(w, d) / 0.6;
  const loopGeo = new THREE.TorusGeometry(0.085 * s, 0.022 * s, 10, 28);
  const loopL = new THREE.Mesh(loopGeo, ribbon);
  loopL.scale.set(1.15, 0.75, 1);
  loopL.rotation.set(0, Math.PI / 2, 0.55);
  loopL.position.set(-0.07 * s, 0.05 * s, 0);
  const loopR = loopL.clone();
  loopR.rotation.z = -0.55;
  loopR.position.x = 0.07 * s;
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.035 * s, 14, 10), ribbon);
  knot.position.y = 0.02 * s;
  const tailGeo = new THREE.BoxGeometry(0.035 * s, 0.006, 0.14 * s);
  const tailA = new THREE.Mesh(tailGeo, ribbon);
  tailA.position.set(-0.04 * s, 0.004, 0.06 * s);
  tailA.rotation.y = 0.5;
  const tailB = tailA.clone();
  tailB.position.x = 0.04 * s;
  tailB.rotation.y = -0.5;
  bow.add(loopL, loopR, knot, tailA, tailB);
  bow.position.set(0, lidH, d * 0.53);

  hinge.add(lid, lidBandA, lidBandB, bow);
  group.add(hinge);

  // generous invisible hit box, easier to tap on phones
  const hit = new THREE.Mesh(new THREE.BoxGeometry(w * 1.25, h * 1.4, d * 1.25), HIDDEN);
  hit.position.y = (h * 1.4) / 2;
  hit.userData.index = index;
  group.add(hit);

  const rest = { y: group.position.y };
  let hovering = false;

  function hover(on) {
    hovering = on;
    gsap.to(group.position, { y: rest.y + (on ? 0.05 : 0), duration: 0.35, ease: 'power2.out' });
    gsap.to(hinge.rotation, { x: on ? -0.16 : 0, duration: 0.4, ease: 'power2.out' });
  }

  function nudge() {
    if (hovering) return;
    gsap.timeline()
      .to(group.position, { y: rest.y + 0.08, duration: 0.16, ease: 'power2.out' })
      .to(group.position, { y: rest.y, duration: 0.42, ease: 'bounce.out' })
      .to(hinge.rotation, { x: -0.22, duration: 0.14, ease: 'power2.out' }, 0)
      .to(hinge.rotation, { x: 0, duration: 0.3, ease: 'power2.in' }, 0.16);
  }

  function openTimeline() {
    const tl = gsap.timeline();
    tl.to(group.position, { y: rest.y + 0.14, duration: 0.18, ease: 'power2.out' })
      .to(group.position, { y: rest.y, duration: 0.3, ease: 'power2.in' })
      .to(bow.scale, { x: 1.3, y: 1.3, z: 1.3, duration: 0.18, ease: 'power2.out' }, 0)
      .to(bow.scale, { x: 1, y: 1, z: 1, duration: 0.25 }, 0.18)
      .to(hinge.rotation, { x: -2.0, duration: 0.95, ease: 'back.out(1.5)' }, 0.38)
      .to(glow, { intensity: 9, duration: 0.9, ease: 'power2.out' }, 0.45)
      .to(glowPlane.material, { opacity: 1, duration: 0.6 }, 0.45);
    return tl;
  }

  return { group, hit, cfg, hover, nudge, openTimeline, update() {} };
}

import * as THREE from 'three';

const TIERS = 7;
const tierSpec = (i) => {
  const t = i / (TIERS - 1);
  const r = THREE.MathUtils.lerp(1.45, 0.3, t);
  const h = THREE.MathUtils.lerp(1.05, 0.62, t);
  const base = 0.8 + i * 0.38;
  return { r, h, base };
};
// Wavy rim so the tiers read as branches, not cones.
const rim = (angle, i) => 1 + 0.09 * Math.sin(angle * 9 + i * 1.7) + 0.04 * Math.sin(angle * 23 + i);

let dotTex;
export function softDot() {
  if (dotTex) return dotTex;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.35, 'rgba(255,255,255,0.6)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  dotTex = new THREE.CanvasTexture(c);
  return dotTex;
}

export function buildTree() {
  const group = new THREE.Group();
  const greens = [0x1a4a2a, 0x1f5530, 0x1c4d2c, 0x225a33, 0x1e5230, 0x245e36, 0x26633a];

  for (let i = 0; i < TIERS; i++) {
    const { r, h, base } = tierSpec(i);
    const geo = new THREE.ConeGeometry(r, h, 36, 4, true);
    const pos = geo.attributes.position;
    for (let v = 0; v < pos.count; v++) {
      const x = pos.getX(v), y = pos.getY(v), z = pos.getZ(v);
      const a = Math.atan2(z, x);
      const k = rim(a, i);
      const down = (h / 2 - y) / h; // 0 at tip, 1 at rim
      pos.setX(v, x * k);
      pos.setZ(v, z * k);
      // branch tips droop a little at the rim
      pos.setY(v, y - down * down * 0.12 * (1 + Math.sin(a * 9 + i * 1.7)));
    }
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({
      color: greens[i], roughness: 0.82, flatShading: true, side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = base + h / 2;
    mesh.rotation.y = i * 0.4;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.17, 1.0, 12),
    new THREE.MeshStandardMaterial({ color: 0x4a2f1d, roughness: 0.9 }),
  );
  trunk.position.y = 0.5;
  group.add(trunk);

  // ---- ornaments hang from the branch tips ----
  const spots = [];
  for (let i = 0; i < TIERS - 1; i++) {
    const { r, h, base } = tierSpec(i);
    const n = Math.round(r * 7);
    for (let k = 0; k < n; k++) {
      // local angle on the cone, then rotate into world space like the tier mesh
      const a = (k / n) * Math.PI * 2 + i * 0.9 + (k % 2) * 0.2;
      const wa = a - i * 0.4;
      const rr = r * rim(a, i) * 0.9;
      const tipY = base - 0.12 * (1 + Math.sin(a * 9 + i * 1.7)) * 0.8;
      spots.push(new THREE.Vector3(Math.cos(wa) * rr, tipY - 0.04, Math.sin(wa) * rr));
    }
  }
  const palette = [0xd9a72e, 0xa3342b, 0xd9a72e, 0xefe5c8, 0xb8862a];
  const orn = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.075, 18, 14),
    new THREE.MeshStandardMaterial({ metalness: 0.75, roughness: 0.22 }),
    spots.length,
  );
  const m = new THREE.Matrix4();
  const col = new THREE.Color();
  spots.forEach((p, k) => {
    const s = 0.8 + ((k * 37) % 10) / 20;
    m.makeScale(s, s, s).setPosition(p);
    orn.setMatrixAt(k, m);
    orn.setColorAt(k, col.setHex(palette[k % palette.length]));
  });
  orn.castShadow = true;
  group.add(orn);

  // ---- fairy lights spiral around the tree ----
  const LIGHTS = 240;
  const bulbs = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.022, 8, 6),
    new THREE.MeshBasicMaterial({ toneMapped: false }),
    LIGHTS,
  );
  const phase = new Float32Array(LIGHTS);
  const speed = new Float32Array(LIGHTS);
  const warm = new THREE.Color(1.0, 0.72, 0.38);
  for (let k = 0; k < LIGHTS; k++) {
    const s = k / LIGHTS;
    const y = 0.85 + s * 2.75;
    const a = s * Math.PI * 2 * 7.5;
    let rr = 0;
    for (let i = 0; i < TIERS; i++) {
      const { r, h, base } = tierSpec(i);
      if (y >= base && y <= base + h) rr = Math.max(rr, r * (1 - (y - base) / h));
    }
    rr = rr * 1.02 + 0.03;
    m.makeTranslation(Math.cos(a) * rr, y, Math.sin(a) * rr);
    bulbs.setMatrixAt(k, m);
    phase[k] = Math.random() * Math.PI * 2;
    speed[k] = 0.8 + Math.random() * 1.8;
    bulbs.setColorAt(k, warm);
  }
  group.add(bulbs);

  // ---- star ----
  const shape = new THREE.Shape();
  for (let k = 0; k < 10; k++) {
    const rad = k % 2 ? 0.08 : 0.2;
    const a = (k / 10) * Math.PI * 2 + Math.PI / 2;
    k ? shape.lineTo(Math.cos(a) * rad, Math.sin(a) * rad) : shape.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  const star = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }),
    new THREE.MeshStandardMaterial({ color: 0xf2c454, emissive: 0xffb733, emissiveIntensity: 2.2, metalness: 0.6, roughness: 0.3 }),
  );
  star.geometry.center();
  star.position.y = tierSpec(TIERS - 1).base + tierSpec(TIERS - 1).h + 0.14;
  group.add(star);

  const tmp = new THREE.Color();
  function update(t) {
    for (let k = 0; k < LIGHTS; k++) {
      const f = 0.55 + 0.75 * (0.5 + 0.5 * Math.sin(t * speed[k] + phase[k]));
      bulbs.setColorAt(k, tmp.copy(warm).multiplyScalar(f * 2.2));
    }
    bulbs.instanceColor.needsUpdate = true;
    star.rotation.y = Math.sin(t * 0.6) * 0.35;
  }

  return { group, update };
}

export function buildRoom() {
  const group = new THREE.Group();

  // warm wooden floor
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(14, 64),
    new THREE.MeshStandardMaterial({ color: 0x2a1c13, roughness: 0.75 }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);

  // round knitted rug under the tree
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#7d2a24';
  g.fillRect(0, 0, 512, 512);
  for (let r = 250; r > 0; r -= 22) {
    g.strokeStyle = r % 44 === 8 ? '#efe5c8' : '#93342c';
    g.lineWidth = r % 44 === 8 ? 5 : 9;
    g.beginPath();
    g.arc(256, 256, r, 0, Math.PI * 2);
    g.stroke();
  }
  const rugTex = new THREE.CanvasTexture(c);
  rugTex.colorSpace = THREE.SRGBColorSpace;
  const rug = new THREE.Mesh(
    new THREE.CircleGeometry(2.5, 64),
    new THREE.MeshStandardMaterial({ map: rugTex, roughness: 1 }),
  );
  rug.rotation.x = -Math.PI / 2;
  rug.position.y = 0.005;
  rug.receiveShadow = true;
  group.add(rug);

  // out-of-focus lights in the background, like a room behind the tree
  const N = 70;
  const pos = new Float32Array(N * 3);
  const colors = new Float32Array(N * 3);
  const hues = [new THREE.Color(1, 0.75, 0.4), new THREE.Color(1, 0.6, 0.3), new THREE.Color(0.9, 0.85, 0.6)];
  for (let k = 0; k < N; k++) {
    pos[k * 3] = (Math.random() - 0.5) * 22;
    pos[k * 3 + 1] = 0.5 + Math.random() * 6;
    pos[k * 3 + 2] = -5 - Math.random() * 8;
    const h = hues[k % 3];
    colors.set([h.r, h.g, h.b], k * 3);
  }
  const bokehGeo = new THREE.BufferGeometry();
  bokehGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  bokehGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const bokeh = new THREE.Points(
    bokehGeo,
    new THREE.PointsMaterial({
      size: 0.9, map: softDot(), vertexColors: true, transparent: true, opacity: 0.28,
      depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    }),
  );
  group.add(bokeh);

  // slow gold motes drifting upward around the tree
  const M = 160;
  const mpos = new Float32Array(M * 3);
  for (let k = 0; k < M; k++) {
    mpos[k * 3] = (Math.random() - 0.5) * 7;
    mpos[k * 3 + 1] = Math.random() * 5;
    mpos[k * 3 + 2] = (Math.random() - 0.5) * 5;
  }
  const motesGeo = new THREE.BufferGeometry();
  motesGeo.setAttribute('position', new THREE.BufferAttribute(mpos, 3));
  const motes = new THREE.Points(
    motesGeo,
    new THREE.PointsMaterial({
      size: 0.035, map: softDot(), color: 0xffd27a, transparent: true, opacity: 0.7,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }),
  );
  group.add(motes);

  function update(t, dt) {
    for (let k = 0; k < M; k++) {
      let y = mpos[k * 3 + 1] + dt * (0.08 + (k % 7) * 0.015);
      if (y > 5) y = 0;
      mpos[k * 3 + 1] = y;
      mpos[k * 3] += Math.sin(t * 0.5 + k) * dt * 0.03;
    }
    motesGeo.attributes.position.needsUpdate = true;
  }

  return { group, update };
}

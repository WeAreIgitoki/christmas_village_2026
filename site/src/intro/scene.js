// The 3D intro: a decorated tree with presents underneath. Everything is
// built in code (no model downloads), so the only real loading cost is
// three.js itself and shader compilation.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import gsap from 'gsap';
import { buildTree, buildRoom, softDot } from './tree.js';
import { buildPresent, PRESENTS } from './presents.js';

export function createIntro(container, { onHover, onOpenStart, onOpened } = {}) {
  const lowPower =
    matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 700;

  // ---------- renderer ----------
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, lowPower ? 1.5 : 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !lowPower;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0c1d12);
  scene.fog = new THREE.Fog(0x0c1d12, 9, 22);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.35;

  const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 60);
  const lookTarget = new THREE.Vector3(0, 1.7, 0);

  // ---------- lights ----------
  scene.add(new THREE.HemisphereLight(0xffe7c2, 0x0c1d12, 0.55));
  const key = new THREE.SpotLight(0xffd7a0, 40, 18, 0.6, 0.7, 1.6);
  key.position.set(3.2, 5.5, 4.5);
  key.target.position.set(0, 1, 0);
  key.castShadow = !lowPower;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.0004;
  scene.add(key, key.target);
  const fill = new THREE.PointLight(0x8fb7ff, 6, 12, 1.5);
  fill.position.set(-4, 3, 2);
  scene.add(fill);
  const treeGlow = new THREE.PointLight(0xffb85c, 8, 4.5, 1.6);
  treeGlow.position.set(0, 1.4, 0.6);
  scene.add(treeGlow);

  // ---------- world ----------
  const room = buildRoom();
  scene.add(room.group);
  const tree = buildTree();
  scene.add(tree.group);

  const presents = PRESENTS.map((cfg, i) => {
    const p = buildPresent(cfg, i);
    p.group.traverse((o) => { if (o.isMesh) { o.castShadow = !lowPower; o.receiveShadow = !lowPower; } });
    scene.add(p.group);
    return p;
  });
  const hitBoxes = presents.map((p) => p.hit);
  const featured = presents.findIndex((p) => p.cfg.featured);

  // sparkles that burst out of an opened present
  const SPARKS = 140;
  const sparkGeo = new THREE.BufferGeometry();
  const sparkPos = new Float32Array(SPARKS * 3);
  const sparkVel = new Float32Array(SPARKS * 3);
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({
    size: 0.05, map: softDot(), color: 0xffd98a, transparent: true, opacity: 0,
    depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
  });
  const sparks = new THREE.Points(sparkGeo, sparkMat);
  sparks.frustumCulled = false;
  scene.add(sparks);
  let sparksLive = false;

  // ---------- post ----------
  let composer = null;
  if (!lowPower) {
    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), 0.75, 0.55, 0.82));
    composer.addPass(new OutputPass());
  }

  // ---------- camera shots ----------
  function framing() {
    const a = camera.aspect;
    const push = a < 1 ? THREE.MathUtils.clamp(0.62 / a, 1, 1.75) : 1;
    camera.fov = a < 1 ? 48 : 40;
    camera.updateProjectionMatrix();
    return {
      wide: { pos: new THREE.Vector3(0, 2.2, 10.5 * push), look: new THREE.Vector3(0, a < 1 ? 0.2 : 0.55, 0) },
      tree: { pos: new THREE.Vector3(0, 1.95, 7.8 * push), look: new THREE.Vector3(0, 1.4, 0) },
    };
  }

  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    camera.aspect = w / h;
    renderer.setSize(w, h);
    composer?.setSize(w, h);
    shots = framing();
    if (mode === 'wide') camera.position.copy(shots.wide.pos);
  }
  let mode = 'wide';
  let shots;
  camera.aspect = container.clientWidth / container.clientHeight;
  shots = framing();
  camera.position.copy(shots.wide.pos);
  lookTarget.copy(shots.wide.look);
  addEventListener('resize', resize);

  // ---------- interaction ----------
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const parallax = new THREE.Vector2();
  const parallaxNow = new THREE.Vector2();
  let hovered = -1;
  let interactive = false;
  let locked = false;

  function pick(e) {
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(hitBoxes, false)[0];
    return hit ? hit.object.userData.index : -1;
  }

  function setHover(i) {
    if (i === hovered) return;
    if (hovered >= 0) presents[hovered].hover(false);
    hovered = i;
    if (i >= 0) presents[i].hover(true);
    renderer.domElement.style.cursor = i >= 0 ? 'pointer' : '';
    onHover?.(i >= 0 ? presents[i].cfg : null);
  }

  function onMove(e) {
    parallax.set((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    if (!interactive || locked || e.pointerType === 'touch') return;
    setHover(pick(e));
  }
  function onClick(e) {
    if (!interactive || locked) return;
    const i = pick(e);
    if (i >= 0) open(i);
  }
  renderer.domElement.addEventListener('pointermove', onMove);
  renderer.domElement.addEventListener('click', onClick);

  // ---------- timeline helpers ----------
  const camTo = (pos, look, duration, ease, at = 0, tl = gsap.timeline()) => {
    tl.to(camera.position, { x: pos.x, y: pos.y, z: pos.z, duration, ease }, at);
    tl.to(lookTarget, { x: look.x, y: look.y, z: look.z, duration, ease }, at);
    return tl;
  };

  /** Slow glide from the wide shot to the tree. Resolves when it settles. */
  function enter() {
    mode = 'moving';
    return new Promise((resolve) => {
      camTo(shots.tree.pos, shots.tree.look, 3.2, 'power2.inOut').eventCallback('onComplete', () => {
        mode = 'tree';
        interactive = true;
        resolve();
      });
    });
  }

  let hintTween = null;
  function startHint() {
    if (featured < 0) return;
    hintTween = gsap.timeline({ repeat: -1, repeatDelay: 3.2, delay: 1.2 })
      .add(() => { if (hovered < 0 && !locked) presents[featured].nudge(); });
  }

  function open(i) {
    if (locked) return;
    locked = true;
    interactive = false;
    hintTween?.kill();
    setHover(-1);
    onOpenStart?.(presents[i].cfg);

    const p = presents[i];
    const c = p.group.position;
    const h = p.cfg.size[1];
    mode = 'moving';

    const tl = gsap.timeline({ onComplete: () => onOpened?.(p.cfg) });
    tl.add(p.openTimeline(), 0);
    tl.add(() => burst(p), 0.45);
    tl.to(treeGlow, { intensity: 3, duration: 1.2 }, 0.3);
    camTo(
      new THREE.Vector3(c.x * 0.6, c.y + h + 1.25, c.z + 1.55),
      new THREE.Vector3(c.x, c.y + h * 0.4, c.z),
      1.35, 'power2.inOut', 0.55, tl,
    );
    camTo(
      new THREE.Vector3(c.x, c.y + h * 0.7, c.z + 0.16),
      new THREE.Vector3(c.x, c.y, c.z - 0.02),
      1.15, 'power3.in', 1.95, tl,
    );
    tl.to(camera, { fov: 32, duration: 1.15, ease: 'power3.in', onUpdate: () => camera.updateProjectionMatrix() }, 1.95);
    return tl;
  }

  function burst(p) {
    const c = p.group.position;
    const [w, h, d] = p.cfg.size;
    for (let k = 0; k < SPARKS; k++) {
      sparkPos[k * 3] = c.x + (Math.random() - 0.5) * w * 0.7;
      sparkPos[k * 3 + 1] = c.y + h * 0.7;
      sparkPos[k * 3 + 2] = c.z + (Math.random() - 0.5) * d * 0.7;
      sparkVel[k * 3] = (Math.random() - 0.5) * 0.9;
      sparkVel[k * 3 + 1] = 0.8 + Math.random() * 1.6;
      sparkVel[k * 3 + 2] = (Math.random() - 0.5) * 0.9;
    }
    sparkGeo.attributes.position.needsUpdate = true;
    sparkMat.opacity = 1;
    sparksLive = true;
    gsap.to(sparkMat, { opacity: 0, duration: 2.2, delay: 0.6, ease: 'power1.in' });
  }

  // ---------- loop ----------
  const timer = new THREE.Timer();
  timer.connect(document);
  let orbit = 0;
  function frame(ts) {
    timer.update(ts);
    const dt = Math.min(timer.getDelta(), 0.05);
    const t = timer.getElapsed();

    tree.update(t);
    room.update(t, dt);
    presents.forEach((p) => p.update(t));

    if (sparksLive) {
      for (let k = 0; k < SPARKS; k++) {
        sparkVel[k * 3 + 1] -= 1.1 * dt;
        sparkPos[k * 3] += sparkVel[k * 3] * dt;
        sparkPos[k * 3 + 1] += sparkVel[k * 3 + 1] * dt;
        sparkPos[k * 3 + 2] += sparkVel[k * 3 + 2] * dt;
      }
      sparkGeo.attributes.position.needsUpdate = true;
    }

    // gentle drift so the scene never sits dead still
    if (mode === 'wide') {
      orbit += dt * 0.08;
      camera.position.x = Math.sin(orbit) * 1.2;
    }
    parallaxNow.lerp(parallax, 0.04);
    const px = mode === 'tree' ? parallaxNow.x * 0.35 : 0;
    const py = mode === 'tree' ? parallaxNow.y * 0.12 : 0;
    camera.position.x += px - (camera.userData.px || 0);
    camera.position.y += py - (camera.userData.py || 0);
    camera.userData.px = px;
    camera.userData.py = py;
    camera.lookAt(lookTarget);

    if (composer) composer.render();
    else renderer.render(scene, camera);
  }

  // Compile shaders up front so the first frames do not stutter.
  const ready = (renderer.compileAsync ? renderer.compileAsync(scene, camera) : Promise.resolve())
    .catch(() => {})
    .then(() => { renderer.setAnimationLoop(frame); });

  function dispose() {
    renderer.setAnimationLoop(null);
    timer.dispose();
    hintTween?.kill();
    gsap.killTweensOf([camera.position, lookTarget, camera, treeGlow, sparkMat]);
    removeEventListener('resize', resize);
    scene.traverse((o) => {
      o.geometry?.dispose();
      const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
      mats.forEach((m) => {
        Object.values(m).forEach((v) => v?.isTexture && v.dispose());
        m.dispose();
      });
    });
    envTex.dispose();
    pmrem.dispose();
    composer?.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  }

  return {
    ready,
    enter,
    open: () => open(hovered >= 0 ? hovered : featured),
    startHint,
    dispose,
    featuredLabel: presents[featured]?.cfg.label,
    // dev only: lets tests step the clock when the tab is not drawing
    _debug: import.meta.env.DEV ? { gsap, frame } : undefined,
  };
}

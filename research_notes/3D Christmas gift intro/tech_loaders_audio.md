# Tech stack, loaders and audio for a lightweight 3D Christmas gift intro

Scope: a single static one-pager. A 3D intro (tree + gift boxes, click a gift, the lid opens, the camera dollies into the box) crossfades into a normal HTML site. Notes compiled 2026-11-24. Items marked "(practitioner knowledge, unsourced)" are standard patterns that I could not tie to a fetched page. The report writer should present them as recommendations, not as cited facts.

## 1. Vanilla Three.js vs React Three Fiber vs Spline; current version and import method

### Takeaway
For one static intro scene, use vanilla Three.js (latest r187) loaded as ES modules, through Vite or a CDN import map. R3F adds about 50 KB gzip plus React for no real benefit on a non-React page. Spline's runtime is several MB, its exports are less optimized, and it gives the least control over camera choreography and teardown.

### Cited Findings
- The latest three.js release on GitHub is **r187, released 30 Oct** (2026). Before it came r186 on 24 Sep and r185 on 01 Jul. — [GitHub releases](https://github.com/mrdoob/three.js/releases)
- Sources disagree on the r186 date. A news item and a social post put it on September 8, 2026, while the GitHub list says 24 Sep. r186 reportedly added WebGPU-focused features and native Gaussian Splatting, and removed older build formats and shader exports. — [CGWORLD r186](https://cgworld.jp/flashnews/01-202610-Threejs-r186.html); conflicting date on [GitHub releases](https://github.com/mrdoob/three.js/releases)
- Release cadence in 2026 is reportedly about 8 to 11 weeks (secondary, German analysis). — [mind-verse.de](https://www.mind-verse.de/news/three-js-boom-ki-coding-webgpu-analyse-ed0965d1ad11)
- Size: three.js core is about 146 to 149 KB gzip as a full build (r141 to r148). A forum user measured 117.77 KB gzip for a basic tree-shaken scene on r181. — [minime size tracker](https://minime.stephan-brumme.com/threejs/148); [three.js forum, r181 size thread](https://discourse.threejs.org/t/8kb-gzipped-size-increase-in-0-181-0-recommendation-on-tooling-to-analyze-package-size/87880)
- @react-three/fiber is about 156 KB minified and 49.7 KB gzipped (third-party mirror of bundlephobia data), and it needs React and react-dom on top. — [depscope](https://mcp.depscope.dev/pkg/npm/@react-three/fiber)
- Forum reports say Vite/Rollup does not fully tree-shake three when used through R3F. — [three.js forum](https://discourse.threejs.org/t/vite-rollup-doesnt-tree-shake-threejs-when-using-r3f/68277)
- Spline: blog comparisons call a 3 to 5 MB bundle "acceptable" for Spline, say Spline exports are "not as optimized as handwritten Three.js", and recommend Three.js/R3F for performance-critical work. These are opinions from third-party blogs, not benchmarks. — [svilenkovic: spline vs three](https://svilenkovic.com/3d/spline-vs-three-js); [tutsplus: optimizing Spline for CWV](https://webdesign.tutsplus.com/how-to-optimize-spline-3d-scenes-for-speed-and-core-web-vitals--cms-108749a); [Needle comparison](https://cloud.needle.tools/compare/needle-vs-threejs-vs-spline)
- A DEV write-up says lazy-loading Spline assets took a Lighthouse score from 30 to 90. That shows how heavy Spline is when loaded eagerly. — [DEV Community](https://dev.to/tolumen/optimizing-web-performance-how-lazy-loading-spline-assets-took-our-build-from-30-to-90-in-4ne2)

### Inferences
- Import options (practitioner knowledge, unsourced; the threejs.org manual pages did not render via fetch):
  - **No build (import map):**
    ```html
    <script type="importmap">
    { "imports": {
        "three": "https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.js",
        "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.187.0/examples/jsm/"
    } }
    </script>
    <script type="module" src="intro.js"></script>
    ```
    Pin the exact version. The full `three.module.js` is not tree-shaken (about 150 KB gzip or more). Addons such as GLTFLoader, DRACOLoader and KTX2Loader load as separate module requests.
  - **Vite (recommended for production):** `npm i three gsap`, then `import { WebGLRenderer, ... } from 'three'` and `import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'`. This gives tree-shaking (about 118 KB gzip for a basic scene, per the r181 thread), hashing and minification. Lazy-load the whole intro with `await import('./intro.js')` so the HTML site can render underneath.
- WebGPURenderer is the direction three.js is heading (r186 notes). For a small 2026 intro, WebGLRenderer is still the safest choice for broad mobile reach. That is my judgement and was not benchmarked.

### Gaps
- I could not fetch the official threejs.org installation manual (404 / JS-rendered), so the import-map snippet above is unverified against the r187 docs.
- I found no primary measured number for the Spline runtime (`@splinetool/runtime`) size.

## 2. Camera animation: GSAP vs manual lerp; hand-off to the DOM; disposing the renderer

### Takeaway
Use one GSAP timeline that orchestrates the lid rotation, the camera position and lookAt target, and the DOM overlay fade. GSAP is now 100% free, including all plugins, for commercial use. Render with `renderer.setAnimationLoop`, then stop the loop and call `dispose()` and `forceContextLoss()` after the crossfade.

### Cited Findings
- Webflow made GSAP, including all formerly paid Club plugins (SplitText, MorphSVG...), free for everyone, including commercial use, effective April 30, 2025. The license still has restrictions for "Competitive Products", meaning visual builders similar to Webflow. — [Webflow blog](https://webflow.com/blog/gsap-becomes-free); [GSAP standard license](https://gsap.com/community/standard-license/)
- `gsap.matchMedia()` can scope animations to `(prefers-reduced-motion: no-preference)` conditions. It "will revert and run the handler function again if/when any of the conditions toggle" and reverts automatically, with no manual `revert()` needed in cleanup. — [GSAP matchMedia docs](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/)
- `WebGLRenderer.setAnimationLoop`: "Applications are advised to always define the animation loop with this method and not manually with requestAnimationFrame()". — [three.js WebGLRenderer docs](https://threejs.org/docs/pages/WebGLRenderer.html)
- `renderer.dispose()` "Frees the GPU-related resources allocated by this instance". `forceContextLoss()` "Simulates a loss of the WebGL context" through `WEBGL_lose_context`. — [WebGLRenderer docs](https://threejs.org/docs/pages/WebGLRenderer.html)
- Geometries, materials, textures and render targets must each be `.dispose()`d. Disposing a material does not dispose its textures. (The fetch of the official "How to dispose of objects" manual page failed. This is the established three.js rule; verify against the [manual](https://threejs.org/manual/#en/how-to-dispose-of-objects).)
- Codrops tutorials from 2025 and 2026 use GSAP to drive three.js cameras: a Blender-exported camera path plus GSAP, cinematic scroll scenes, and a persistent three.js scene with GSAP page transitions and a loader faded out by a short GSAP timeline. — [Codrops: scroll-driven 3D gallery with Blender camera path](https://tympanus.net/codrops/?p=117076); [Codrops: cinematic 3D scroll (Nov 2025)](https://tympanus.net/codrops/2025/11/19/how-to-build-cinematic-3d-scroll-experiences-with-gsap/); [Codrops: seamless 3D transitions w/ Webflow, GSAP, Three.js (Mar 2026)](https://tympanus.net/codrops/2026/03/18/building-seamless-3d-transitions-with-webflow-gsap-and-three-js/) (page returned 403 to my fetcher; content per search summary)

### Inferences
- Why GSAP over manual lerp: you need sequencing (lid opens, then the dolly starts, then the fade overlaps the last 30%), easing curves, `onComplete` hooks and a clean `kill()` on skip. A manual `lerp(a, b, 1 - Math.exp(-k*dt))` suits continuous follow behaviour, such as hover parallax, but not authored sequences. GSAP core is about 25 KB gzip (practitioner knowledge, unsourced).
- Suggested timeline (unsourced sketch):
  ```js
  const target = new THREE.Vector3();                 // camera lookAt proxy
  const boxPos = gift.getWorldPosition(new THREE.Vector3());
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, onComplete: teardown });
  tl.to(lid.rotation, { x: -Math.PI * 0.6, duration: 0.9, ease: 'back.out(1.6)' })
    .to(lid.position, { y: '+=0.15', duration: 0.6 }, '<')
    .to(target, { x: boxPos.x, y: boxPos.y, z: boxPos.z, duration: 1.2 }, '<0.2')
    .to(camera.position, { x: boxPos.x, y: boxPos.y + 0.6, z: boxPos.z + 0.4, duration: 1.6, ease: 'power3.in' }, '<')
    .to(camera.position, { y: boxPos.y - 0.1, duration: 0.8, ease: 'power2.in' })      // plunge inside
    .to('#intro-overlay', { opacity: 1, duration: 0.5 }, '-=0.4')                    // white/gold flash
    .add(() => document.body.classList.add('site-ready'))
    .to('#intro', { autoAlpha: 0, duration: 0.6 });
  // in the render loop: camera.lookAt(target)
  ```
  The camera should end inside the box with the near plane tight (`camera.near = 0.01`) and the box interior unlit or emissive, so the final frames read as "into the gift". Fade a full-screen DOM div with a warm color in over the canvas, swap to the site, then fade the div out.
- Teardown (unsourced sketch):
  ```js
  function teardown() {
    renderer.setAnimationLoop(null);
    scene.traverse(o => {
      if (o.geometry) o.geometry.dispose();
      const mats = o.material ? [].concat(o.material) : [];
      mats.forEach(m => { for (const k in m) if (m[k]?.isTexture) m[k].dispose(); m.dispose(); });
    });
    composer?.dispose?.();               // if post-processing used
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
    removeEventListener('resize', onResize); // and pointer listeners
  }
  ```
- Easing: `power2.inOut` for framing moves, `power3.in` or `expo.in` for the final plunge (accelerating into the box), `back.out` for the lid pop.

### Gaps
- I found no source that measures a GPU memory reduction from `forceContextLoss` versus `dispose` alone.

## 3. Procedural geometry vs GLTF; Draco/Meshopt; KTX2

### Takeaway
A stylized tree (stacked `ConeGeometry` tiers or `InstancedMesh` needles and ornaments) and gift boxes (`BoxGeometry` plus thin boxes for ribbon) can be fully procedural. That means zero model downloads and an almost instant loader. Use GLTF only for a hero asset such as a bow. Compress it with gltf-transform (Meshopt or Draco for geometry, KTX2 or WebP for textures).

### Cited Findings
- `InstancedMesh` and geometry instancing are recommended for hundreds or thousands of similar objects, because they reduce draw calls. — [Discover three.js tips](https://discoverthreejs.com/tips-and-tricks/)
- Raycasting reports `instanceId` for `InstancedMesh` hits and `batchId` for `BatchedMesh`, so instanced ornaments stay individually pickable. — [three.js Raycaster docs](https://threejs.org/docs/pages/Raycaster.html)
- gltf-transform CLI: `gltf-transform optimize input.glb output.glb --compress draco --texture-compress webp`; standalone `gltf-transform meshopt input.glb output.glb --level medium`, `gltf-transform draco ...`, and the `etc1s` and `uastc` commands for KTX2/Basis textures. Run `gltf-transform inspect` first to see whether a model is geometry-heavy or texture-heavy. — [gltf-transform CLI docs](https://gltf-transform.dev/cli); [npm @gltf-transform/cli](https://www.npmjs.com/package/@gltf-transform/cli)
- A sample Vite repo shows three.js loading GLTFs with these compressions. — [klich3/threejs-gltf-with-compressions-sample](https://github.com/klich3/threejs-gltf-with-compressions-sample)

### Inferences
- Draco vs Meshopt (practitioner knowledge, unsourced): Draco has the higher geometry compression ratio but needs a WASM decoder (about 300 KB or more, loaded from `three/addons/libs/draco/` or a CDN) and decodes more slowly. Meshopt has a tiny JS/WASM decoder (`three/addons/libs/meshopt_decoder.module.js`), decodes fast, and compresses animation too. For a tiny intro, Meshopt is usually the better trade-off. KTX2 (`KTX2Loader` plus the Basis transcoder, also WASM) keeps textures compressed in GPU memory. That matters on mobile, but adds a transcoder download, so only use it if you have several large textures. With 1 to 2 small textures, WebP is simpler.
- Procedural tree sketch: 4 to 6 `ConeGeometry(r, h, 24, 1)` tiers with `MeshStandardMaterial({flatShading:true})` or a `MeshToonMaterial`. Ornaments are a single `InstancedMesh(SphereGeometry, mat, N)` with `setColorAt` for colors. Lights are a single `InstancedMesh` of emissive small spheres, so there is no per-light cost. Gift: a box body plus a separate lid group, with the pivot at the back edge so `lid.rotation.x` hinges open. The ribbon is 2 thin boxes per part. The bow can be a `TorusGeometry` pair or a small GLB.
- Snow: one `Points` object with a custom size attenuation, or an `InstancedMesh` of small planes animated in the vertex shader. That is one draw call.

### Gaps
- I did not find a Codrops or official example built around a procedural Christmas tree specifically. I did not verify the exact decoder file sizes for Draco, Meshopt and Basis in r187.

## 4. Mobile performance; reduced motion; WebGL fallback

### Takeaway
Cap DPR at 1.5 to 2, keep MSAA (it is cheap), use one or two lights plus emissive or baked materials, avoid real-time shadows or make them static, and avoid full-screen bloom passes on mobile. Use fake glow sprites instead. Gate the intro behind a WebGL check and `prefers-reduced-motion`, both of which should skip straight to the site.

### Cited Findings
- Pixel ratio: on high-DPR mobiles "consider limiting the max pixel ratio to 2 or 3", trading a little sharpness for speed. — [Discover three.js tips](https://discoverthreejs.com/tips-and-tricks/)
- Built-in MSAA "seems to be extremely cheap even on low-power mobile devices". FXAA and SMAA passes reduced the frame rate in the author's tests. — [Discover three.js tips](https://discoverthreejs.com/tips-and-tricks/)
- "Use as few direct lights as possible". "Bake lighting and shadow maps to reduce the number of lights". Static scenes should update shadow maps only when something changes. Point-light shadows render 6 times. — [Discover three.js tips](https://discoverthreejs.com/tips-and-tricks/)
- Each post-processing pass renders the whole scene, so consider combining passes into one custom pass. — [Discover three.js tips](https://discoverthreejs.com/tips-and-tricks/)
- Hide rather than remove. Removing lights forces shader recompilation, so set `light.intensity = 0` instead. — [Discover three.js tips](https://discoverthreejs.com/tips-and-tricks/)
- `renderer.compileAsync(scene, camera)` uses `KHR_parallel_shader_compile` and resolves when the scene "can be rendered without unnecessary stalling due to shader compilation". Use it to avoid a jank spike on the first frame after the loader. — [WebGLRenderer docs](https://threejs.org/docs/pages/WebGLRenderer.html)
- `powerPreference: 'default' | 'low-power' | 'high-performance'`, and `antialias` defaults to `false`. — [WebGLRenderer docs](https://threejs.org/docs/pages/WebGLRenderer.html)
- `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)` conditions. — [GSAP matchMedia docs](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/)

### Inferences
- Renderer setup (unsourced sketch):
  ```js
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance', alpha: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));   // 1.5 on low-end/mobile is a reasonable tighter cap
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  ```
- Lighting: one `HemisphereLight` plus one `DirectionalLight`. Make ornaments and fairy lights emissive. For a "glow" without bloom, use additive-blended sprites or a soft radial texture behind the lights. If you really want bloom, use `UnrealBloomPass` at half resolution on desktop only, or a selective bloom. That is my judgement; bloom adds several full-screen passes, per the "each pass renders the whole scene" point above.
- Pause rendering when the tab is hidden (`document.visibilitychange`) and when the intro is offscreen.
- WebGL check (practitioner knowledge): `import WebGL from 'three/addons/capabilities/WebGL.js'; if (!WebGL.isWebGL2Available()) skipToSite();`. Also wrap `new WebGLRenderer()` in try/catch and listen for `webglcontextlost` on the canvas, so the site still appears if the context dies.
- Reduced motion: `if (matchMedia('(prefers-reduced-motion: reduce)').matches)` either skip the intro or show a static poster image with an "Open" button that crossfades directly. Do not run the camera plunge, which can trigger vestibular discomfort.
- Progressive enhancement: render the HTML site in the DOM from the start and put the intro canvas over it as a fixed overlay. That way SEO and no-JS users get the content, and the hand-off is only an opacity change.

### Gaps
- I found no 2025–2026 benchmark of DPR or bloom costs on specific phones. The "max 2 or 3" DPR advice is from Discover three.js and is not dated recently.

## 5. Raycasting click/tap; hover affordances; accessibility

### Takeaway
Use Pointer Events with `Raycaster.setFromCamera` (NDC from `getBoundingClientRect`), and test only the gift hit-meshes, not the whole scene. Add a hover scale or glow with a `cursor:pointer` change. Mirror every gift with a real `<button>` in the DOM for keyboard and screen-reader users. Always show a visible "Skip intro" button.

### Cited Findings
- `raycaster.setFromCamera(pointer, camera)` with pointer in NDC (-1..1, Y flipped). `intersectObjects(objects, recursive)` returns hits sorted by distance, with `object`, `point`, `distance`, `face`, `instanceId` and `uv`. `recursive` defaults to true. `raycaster.layers` limits which objects are tested. Faces must point toward the ray unless `side = DoubleSide`. — [three.js Raycaster docs](https://threejs.org/docs/pages/Raycaster.html)

### Inferences
- Pattern (unsourced sketch):
  ```js
  const pickables = gifts.map(g => g.userData.hit);   // invisible slightly-larger box per gift = easier tap target
  canvas.addEventListener('pointermove', e => { setNDC(e); hovered = pick(); canvas.style.cursor = hovered ? 'pointer' : ''; });
  canvas.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse' || e.button === 0) { setNDC(e); const g = pick(); if (g) openGift(g); } });
  ```
  On touch there is no hover, so give an idle "breathing" animation or a sparkle on the clickable gift, plus a text hint ("Tap a gift"). Enlarged invisible hit boxes help with fingertip accuracy. Raycast only on events, not every frame.
- Accessibility: overlay visually hidden but focusable `<button aria-label="Open the red gift">` elements (or a visible button row), each calling the same `openGift()`. Add a visible `<button class="skip">Skip intro</button>` that kills the timeline and calls the teardown. Put `aria-hidden="true"` on the canvas, then move focus to the site's `<main>` or `<h1>` after the hand-off. Make Esc trigger skip. Remember the choice (`localStorage` flag in try/catch) so repeat visitors skip automatically.

### Gaps
- I did not fetch a WCAG or ARIA source specific to WebGL canvases. The recommendations above are general practice.

## 6. Preloaders: LoadingManager progress, themed loaders, honest progress

### Takeaway
Drive a themed HTML/CSS/SVG loader (for example an ornament filling, or a snow-globe counter) from `THREE.LoadingManager`. Combine its item-count progress with `compileAsync`, add a short minimum display time so it doesn't flash, and fade it out with GSAP. Since a procedural scene has almost nothing to download, the loader can be very brief or skipped entirely.

### Cited Findings
- `LoadingManager` has `onStart`, `onProgress`, `onLoad` and `onError` callbacks. It counts items, not bytes; byte-level progress has to come from individual loader progress events. It also has `abort()` (needs `AbortSignal.any()`), `addHandler(regex, loader)` and `setURLModifier`. Loaders sharing a manager are tracked as one batch. — [three.js LoadingManager docs](https://threejs.org/docs/pages/LoadingManager.html) (the signatures `onProgress(url, itemsLoaded, itemsTotal)` and `onError(url)` come from the fetch tool's general knowledge, not the page text)
- Forum pattern: a basic loading screen built from `LoadingManager` and an HTML overlay with CSS animations, which disappears once all assets load. — [three.js forum: Basic Loading Screen](https://discourse.threejs.org/t/basic-loading-screen/2332); [Loading Screen for your next project](https://discourse.threejs.org/t/loading-screen-for-your-next-project/5472.md)
- Codrops loaders: the 2014 "Page Preloading Effect" uses an SVG circular progress animated by JS with cubic-bezier timing. There is also a playground demo, "Rotating Loading Animation of 3D Shapes with Three.js". A 2026 Codrops tutorial fades the loader out with a short GSAP timeline once resources are ready. — [Codrops Page Preloading Effect](https://tympanus.net/codrops/?p=19535); [Codrops akella author page](https://tympanus.net/codrops/author/akella/page/3); [Codrops 2026 Webflow + GSAP + Three.js](https://tympanus.net/codrops/2026/03/18/building-seamless-3d-transitions-with-webflow-gsap-and-three-js/)
- `compileAsync` gives a real "GPU ready" signal. — [WebGLRenderer docs](https://threejs.org/docs/pages/WebGLRenderer.html)

### Inferences
- Honest progress (unsourced sketch): weight the stages. For example 0–80% is `itemsLoaded/itemsTotal`, 80–95% is fonts and audio decode (`document.fonts.ready`, `decodeAudioData`), and 95–100% is `await renderer.compileAsync(scene, camera)`. Tween the displayed value toward the real value (`gsap.to(state, {p: real, duration: .4})`) so it moves smoothly but never runs ahead of reality. Use a minimum display time of about 600–800 ms only if the loader would otherwise flash. Never use a timer-only fake bar.
  ```js
  const minShow = new Promise(r => setTimeout(r, 700));
  manager.onProgress = (_, l, t) => setReal(0.8 * l / t);
  await Promise.all([assetsLoaded, document.fonts.ready, minShow]);
  setReal(0.95); await renderer.compileAsync(scene, camera); setReal(1);
  gsap.to('#loader', { autoAlpha: 0, duration: .6, onComplete: showTapPrompt });
  ```
- Themed ideas: an SVG ornament bauble whose liquid fill `clipPath` rect rises with progress; a snowflake counter "0 → 100" in a display font; a ribbon that ties itself as progress completes. Build these in pure CSS/SVG, not WebGL, so they show before three.js has even downloaded. Inline the loader in the HTML.
- The loader's end state doubles as the "user gesture" screen: an "Enter / Unwrap" button that unlocks audio (section 7).

### Gaps
- I could not find a recent Codrops tutorial devoted to a three.js preloader. The 2026 Webflow article was blocked (403), so its exact code is unverified.

## 7. Audio: autoplay policies, gesture unlock, fades, mute

### Takeaway
Never autoplay sound. Create or resume the `AudioContext` (or call `audio.play()`) inside the click handler of an "Enter" or first-gift button. Fade the volume in with a `GainNode` ramp. Provide a persistent mute toggle (default to the remembered preference). Respect the iOS silent switch, which Web Audio follows by default.

### Cited Findings
- Chrome: muted autoplay is always allowed. Autoplay with sound requires user interaction with the domain (use `click`, since activation events vary across browsers), a crossed MEI threshold (desktop only), or an installed PWA. — [Chrome autoplay policy](https://developer.chrome.com/blog/autoplay)
- Chrome Web Audio: an `AudioContext` created before a gesture starts "suspended". Call `resume()` after a gesture, or `start()` a node after a gesture. Check `ctx.state` and listen for `statechange`. Check the Promise from `play()` and show a play button if it rejects. — [Chrome autoplay policy](https://developer.chrome.com/blog/autoplay)
- iOS Safari: sound playback requires a gesture handler (`click`, `touchend`, `keydown`...) that calls `play()` directly. A call from `canplaythrough` does not count. `play()` returns a Promise that rejects when not allowed. — [WebKit: New video policies for iOS](https://webkit.org/blog/6784/new-video-policies-for-ios/)
- iOS Web Audio historically uses the "ambient" audio session category, so it is muted by the hardware silent switch. Since iOS 17, `navigator.audioSession.type = "playback"` reportedly changes this. That comes from a WebKit bug comment and is unverified. — [WebKit bug 204261](https://bugs.webkit.org/show_bug.cgi?id=204261); [W3C Audio Session explainer via WebKit bugs](https://bugs.webkit.org/show_bug.cgi?id=291892)
- Known iOS quirks: the `AudioContext` is not consistently resumed when a page returns to the foreground, and some reports say `touchstart` does not unlock audio while `touchend` does. — [WebKit bug 263627](https://bugs.webkit.org/show_bug.cgi?id=263627); [unmute-ios-audio](https://www.github.com/feross/unmute-ios-audio)

### Inferences
- Recommended pattern (unsourced sketch):
  ```js
  let ctx, gain, started = false;
  async function startAudio() {           // call from the Enter/gift click handler
    if (muted()) return;
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') await ctx.resume();
    if (started) return; started = true;
    const buf = await fetch('/audio/bells.m4a').then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b));
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    gain = ctx.createGain(); gain.gain.value = 0;
    src.connect(gain).connect(ctx.destination); src.start();
    gain.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 2.5);   // fade in
  }
  document.addEventListener('visibilitychange', () => document.hidden ? ctx?.suspend() : ctx?.resume());
  ```
  For a single background loop, a plain `<audio loop preload="none">` is simpler. Its `volume` property is read-only on iOS (practitioner knowledge, unsourced), so use Web Audio gain if you need a fade.
- Respect the user: start muted by default, or make the first gesture an explicit "Enter with sound / Enter quietly" choice. Show a visible mute toggle (`aria-pressed`) that persists in `localStorage`. Duck or fade out on the hand-off to the site. Keep the file small (a mono AAC/Opus loop of about 100–300 KB) and load it lazily after the gesture so it doesn't add to the loader. A lid-pop or chime SFX timed with the GSAP timeline (`tl.call(playChime, null, 0.1)`) is an engaging use of the same unlocked context.
- Don't set `navigator.audioSession.type = 'playback'` by default. That overrides the user's silent switch, which runs against "respecting the user".

### Gaps
- I found no official Apple or WebKit doc (only bug threads) confirming current iOS 18/19 Web Audio gesture events or `navigator.audioSession` support. I did not fetch MDN's autoplay guide.

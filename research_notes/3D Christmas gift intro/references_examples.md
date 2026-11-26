# Reference Sites and Demos: 3D Christmas Tree / Gift-Open / Camera-Dive Intro

Researched 2026-11-24. Scope: real reference sites and demos similar to "3D Christmas tree with presents; click a present, it unwraps, camera flies into it, website is revealed." The live-site claims come from the Awwwards, Codrops, three.js forum and Google pages linked below. I could not open several sites live (403s on Codrops hub and Medium), so for some entries only the listing metadata was verified. Those entries are marked.

## Q1. Which holiday/Christmas interactive 3D sites have won recognition?

### Takeaway
Holiday 3D sites regularly earn Awwwards Honorable Mentions or SOTD and FWA of the Day. Most are agency self-promo cards, advent calendars or small story worlds. The recurring winning ingredients are a single strong 3D scene, a preloader, sound, and one simple core interaction.

### Cited Findings
**Reference list (holiday-specific)**
1. **One Last Christmas Glow** by digitalists (Vienna). Live site: https://glow.digitalists.at/. Awwwards Honorable Mention, Dec 11, 2025. A hackathon-written play turned into an interactive 3D website. Tagged WebGL, GSAP, Blender, Scrolling, Gestures/Interaction, with a strict red and black palette (#ff0000 / #000). Borrow: a tight two-color palette and a narrative framing. — [Awwwards](https://www.awwwards.com/sites/one-last-christmas-glow)
2. **The Christmas World** by amce studios. Live site: https://christmas.amce-studios.com. Awwwards Honorable Mention, Dec 5, 2023. An immersive winter wonderland about the stories behind Christmas. Awwwards highlights its "Page Preloader", "Virtual Gifts" and "Horizontal Navigation", and tags it Sound-Audio and 3D. Jury scores ranged from 6.5 to 10 (my calculated average is about 7.8). Borrow: a gift-as-content-container metaphor, plus a preloader as part of the brand. — [Awwwards](https://awwwards.com/sites/the-christmas-world)
3. **Telekom: Magic Advent Calendar.** Awwwards-listed. Each day from Dec 1 to 24 unlocks a new scene in a Christmas story. Borrow: per-day unlocks give a reason to return, and each "door" or "gift" opens into a scene. Award date unverified. — [Awwwards](https://Www.Awwwards.com/sites/telekom-magic-advent-calendar)
4. **Nova Smart Home** (Icelandic telco Nova). Awwwards SOTD, Feb 25, 2020. A 3D animated microsite for a holiday campaign. Borrow: a product shown inside a festive 3D diorama. — [Awwwards (via search listing)](https://awwwards.com/sites/nova-smart-home)
5. **Holiday Spheres** by Born Digital (Storyblok case study). A 3D greeting-card generator for custom snow globes. The sphere is built with Three.js and Next.js and runs a working physics model with collision detection. Borrow: a personalised, shareable card. Award status not found. — [Storyblok case study](https://storyblok.com/cs/holiday-spheres)
6. **AKQA Winterlands.** An interactive 3D and 360° mobile experience that won FWA Mobile of the Day and the FWA/Adobe Cutting Edge Award. Borrow: a mobile-first holiday 3D experience. Year and tech stack not confirmed. — [AKQA](https://akqa.com/work/akqa/winterlands)
7. **Sneaky Santa** by 14islands. FWA of the Day on Dec 26, 2018, built with Three.js. This is older than the 2020–2026 window and is kept only as a classic agency-card reference. The behind-the-scenes post blocked fetching. — [14islands Medium (search snippet)](https://medium.com/14islands/sneaky-santa-behind-the-scenes-8d4ea106043e)
8. **Google Santa Tracker** (santatracker.google.com). The longest-running holiday web experience. The web version went mobile-first with responsive breakpoints and touch in 2016. In 2017 it became an offline-capable PWA whose service worker caches only the scenes a user has already visited. It is open source (google/santa-tracker-web). Borrow: lazy-load each "scene" or gift on demand rather than up front. — [Google Developers Blog 2017](https://developers.googleblog.com/2017/04/santa-tracker-open-sourced-and-delivered.html); [Google Open Source Blog 2016](https://opensource.googleblog.com/2016/08/a-google-santa-tracker-update-from.html)

**Codrops holiday demos (code references)**
9. **Interactive Christmas Tree** by Ksenia Kondrashova, Codrops demo, Dec 19, 2024 (Three.js, WebGL). **Christmas Diorama** by Ricardo Oliva Alonso, Codrops demo, Jan 1, 2025 (Three.js, WebGL). Only the listings were verified; the hub pages returned 403. Both are good starting code for a tree scene. — [Codrops christmas tag](https://tympanus.net/codrops/hub/tag/christmas/); [Ksenia's author page](https://tympanus.net/codrops/hub/author/ksenia/)
10. **Three.js Animation with K-d (Christmas) Tree Algorithm**, Codrops tutorial, Dec 27, 2021. — [Codrops](https://tympanus.net/codrops/2021/12/27/three-js-animation-with-k-d-christmas-tree-algorithm)
11. **Merry Christmas with a Bursting Gift Box**, Codrops, Dec 24, 2013. This is SVG, not Three.js, and older than the window. The lid and base fly away to release icons. It is the canonical "gift bursts open to reveal content" micro-interaction. — [Codrops](https://tympanus.net/codrops/2013/12/24/merry-christmas-with-a-bursting-gift-box/comment-page-2/)
12. **Infinite Gift** by spite (Christmas Experiments 2018). A never-ending gift box made in three.js, with source on GitHub. Useful for procedural ribbon and box-unwrapping ideas (outside the date window). — [GitHub](https://github.com/spite/infinite-gift)

### Inferences
- Most recognized holiday 3D sites get Honorable Mention rather than SOTD. Polish in the loader, sound and art direction seems to matter more than technical novelty.
- A "Virtual Gifts" tag on an awarded 2023 site shows that gifts-as-navigation is an established, recognised metaphor.

### Gaps
- I could not verify FWA winners from 2020–2026 for holiday cards. thefwa.com was not searched successfully. The Drum's [2023 agency Christmas cards roundup](https://www.thedrum.com/news/2023/12/18/green-greetings-and-merry-machine-learning-the-best-agency-christmas-cards-2023) is a lead, but I did not read it.
- The interaction details of the Codrops 2024 and 2025 Christmas demos were not confirmed because of the 403.
- No Spline community holiday examples were researched.

## Q2. Which sites use "gift box opening" or "click object -> camera dolly in -> page reveal"?

### Takeaway
No awarded site matching the exact "click a present, camera flies inside, website appears" flow was found. The pieces are well established, though. Top sites (Igloo Inc, Lusion, Bruno Simon) use camera choreography between scenes with shader transitions. Codrops has tutorials for each building block: the box opening, the camera fly-through, and a persistent 3D scene across page transitions.

### Cited Findings
**Non-holiday flagship references (camera choreography, transitions, performance)**
13. **Igloo Inc** by abeto. Awwwards Site of the Year 2024 and Developer Site of the Year. The jury cited "immersive 3D experience with easy-to-navigate scroll interaction." Stack: Three.js, three-mesh-bvh, Svelte, GSAP, Vite. Scene transitions mix chromatic aberration, "tech displacement" and a frost effect. The real-time intro "flows seamlessly into the rest of the experience," with no pre-rendered video. The team made previs animations of the camera's journey before building. A custom VDB exporter plus compression made the volume data smaller than a typical website image. The UI is drawn in WebGL, and text scrambles use an SDF offset to avoid DOM reflow. Sound effects are synced to particle motion. Borrow: a shader-based transition (frost suits a Christmas theme), previs of the camera path, and an intro that flows straight into the site rather than a separate video. — [Awwwards case study](https://awwwards.com/igloo-inc-case-study.html); [Site of the Year 2024](https://www.awwwards.com/annual-awards-2024/site-of-the-year)
14. **Bruno Simon portfolio**, the 2025/26 WebGPU rebuild. The 2019 version won Awwwards Site of the Month and Site of the Year. The rebuild runs on WebGPU via TSL when available. It switches mobile automatically to a lower quality preset: no water blur or DOF, and lower shadow-map resolution. It uses instancing, frustum culling, merged geometry, KTX2 textures (ETC1S/UASTC) and Draco models. Audio includes spatialized sounds and an intro sound, and the site supports touch, keyboard and gamepad. Borrow: an automatic quality tier on mobile and the compression pipeline. — [Awwwards case study, Mar 11 2026](https://www.awwwards.com/brunos-portfolio-case-study.html); [Codrops, Oct 2025](https://tympanus.net/codrops/2025/10/06/self-doubt-and-the-quest-for-fun-how-i-ended-up-turning-my-portfolio-into-a-game/); [Creative Bloq](https://www.creativebloq.com/news/3d-car-portfolio)
15. **Lusion** (lusion.co and projects). Site of the Month May 2019 for its first studio site. The 2024 redesign was entered at Cannes Lions and has "a cinematic experience on the About page." Their "Turn of the Screw" project moves the camera along predefined splines with spatialized audio. Borrow: spline-constrained camera moves, which make a dolly into the gift predictable and art-directable. — [Awwwards Lusion case study](https://awwwards.com/case-study-for-lusion-by-lusion-winner-of-site-of-the-month-may.html); [Lusion: Turn of the Screw](https://v2.lusion.co/work/the-turn-of-the-screw-trailer); [Codrops 2026 feature](https://tympanus.net/codrops/2026/04/13/lusion-where-digital-craft-meets-ambitious-experimentation/)

**Building-block tutorials**
- **Box open:** *How to Code an On-Scroll Folding 3D Cardboard Box Animation with Three.js and GSAP* (Codrops, Dec 13, 2022). Flap-hinge animation that adapts directly to a gift box lid. — [Codrops](https://tympanus.net/codrops/2022/12/13/how-to-code-an-on-scroll-folding-3d-cardboard-box-animation-with-three-js-and-gsap)
- **Camera path:** *Animate a Camera Fly-through on Scroll Using Theatre.js and React Three Fiber* (Codrops, Feb 14, 2023). Theatre.js gives keyframed, art-directable camera paths. — [Codrops](https://tympanus.net/codrops/2023/02/14/animate-a-camera-fly-through-on-scroll-using-theatre-js-and-react-three-fiber/)
- **3D to page handoff:** *Building Seamless 3D Transitions with Webflow, GSAP, and Three.js* (Codrops, Mar 18, 2026). A persistent Three.js scene plus Barba.js page transitions, with a camera tween for each page change. — [Codrops](https://tympanus.net/codrops/2026/03/18/building-seamless-3d-transitions-with-webflow-gsap-and-three-js/)
- **Portal render target:** A Codrops portal-based portfolio uses a separate scene and camera rendered to an FBO and synced to DOM bounds. A three.js forum thread warns about the portal world showing outside the frame mid-transition. — [Codrops search listing](https://tympanus.net/codrops/?p=104256); [three.js forum portals](https://discourse.threejs.org/t/scene-portals-as-hyperlinks-preparing-threejs-for-vision-pro/52925)
- **Teleportation transition** (quaternions and fragment shader): [Codrops](https://tympanus.net/codrops/?p=57735)
- **Click-to-zoom basics:** Use a raycaster on click, then a GSAP tween of the camera position and target. A known bug: while zoomed in, clicking a second object fires the "zoom out" handler, so you need explicit state (idle, flying, inside). The camera-controls library (also in drei) does smooth transitions. Note that three.js "zoom" changes FOV, so for a true dolly, move the camera itself. — [three.js forum](https://discourse.threejs.org/t/click-object-to-zoom-in-click-anywhere-outside-of-object-to-reverse-zoom-animation/40376); [three.js forum zoom+popup](https://discourse.threejs.org/t/zoom-into-object-and-open-popup-on-click/40337); [camera-controls](https://classic.yarnpkg.com/en/package/camera-controls)
- **Hobby precedent:** "Virtual gift box with personal message inside" on the three.js forum Showcase (2022). — [three.js forum](https://discourse.threejs.org/t/virtual-gift-box-with-personal-message-inside/40800)

### Inferences
- Recommended choreography from the above: raycast click → lid and ribbon pop (GSAP, about 0.6–1 s) → camera dolly along a spline into the box interior → a frost, light-bloom or "white-out" shader at the box opening, used as a mask → crossfade to DOM/HTML content (or route change with Barba/SPA router) → announce the route change for screen readers. A bright interior glow hides the scene switch, the same trick as Igloo's frost transition. Timings are my estimate, not sourced.
- Have each present map to one website section, like advent-calendar doors and Santa Tracker scenes. Lazy-load that section's assets on hover or click.

### Gaps
- No case study found that documents the exact "dive into gift → website" flow, so the timing values are not benchmarked.
- No Spline community examples were verified.

## Q3. UX conventions: skippable intros, sound toggles, "click to enter" gates, and common pitfalls

### Takeaway
A "click to enter" gate is common partly because browsers block audio until the user interacts. The convention is audio off by default (or an explicit "enter with sound / without sound" choice) plus a persistent toggle. Accessibility guidance favours a "warp" or skip option, a synced semantic HTML layer, an HTML fallback, and real-device mobile testing. Award winners put a lot of work into load size and mobile quality tiers.

### Cited Findings
- Chrome ignores `audio.play()` until the user has interacted with the page, so an enter click doubles as the audio unlock. — [DEV Community](https://dev.to/lawnwalker/why-your-music-wont-autoplay-in-chrome-and-how-to-fix-it-without-crying-4d7f)
- Common patterns: audio off by default with an on-screen toggle; an opt-in screen ("enter with music?"), which adds friction; a subtle "click to enable sound" hint that follows the cursor. The principle is that users must stay in control of audio. — [DEV Community](https://dev.to/lawnwalker/why-your-music-wont-autoplay-in-chrome-and-how-to-fix-it-without-crying-4d7f); [uxdesign.cc, the UX state of audio](https://uxdesign.cc/the-ux-state-of-audio-b4886009c4b9) (snippet only)
- Awwwards on sound design: spatial audio via the Web Audio API (volume and pan by distance to the source), narration for storytelling, and "plug your headphones in" prompts (Aug 29, 2022). — [Awwwards](https://www.awwwards.com/sound-design-for-web-experiences.html)
- Accessibility for 3D sites (three.js forum, Sep–Oct 2025):
  - Offer a "warp" mode that jumps straight to sections, i.e. a skip.
  - Keep a semantic layer (headings, links, buttons) synced with the canvas, and hide it visually rather than with `display:none`.
  - Fall back to HTML when there is no JS or WebGL.
  - Announce route changes with a live region.
  - Support 200% zoom and reflow at 320 px.
  - Use virtual joysticks for touch, and test on real devices.
  - Mask loading with a screenshot texture while the real content loads.
  — [three.js forum](https://discourse.threejs.org/t/accessibility-for-3d-websites/87092)
- Performance practices from winners:
  - Mobile quality preset that drops DOF and blur and lowers shadow-map size; KTX2 (ETC1S/UASTC) textures, Draco meshes, instancing, merged geometry. — [Bruno Simon case study](https://www.awwwards.com/brunos-portfolio-case-study.html)
  - Custom exporters and compression, shader warm-up and background texture loading, WebGL-drawn UI to avoid DOM reflow, continuous low-end device testing. — [Igloo case study](https://awwwards.com/igloo-inc-case-study.html)
  - Cache only the scenes a user has visited, in a mobile-first build. — [Santa Tracker](https://developers.googleblog.com/2017/04/santa-tracker-open-sourced-and-delivered.html)
- Awarded holiday sites call out a branded "Page Preloader" as a feature. — [Awwwards, The Christmas World](https://awwwards.com/sites/the-christmas-world)

### Pitfalls (synthesised from the above)
- **Long load before any feedback.** Fix: show a lightweight preloader with real progress, compress assets (KTX2, Draco), and lazy-load each gift's destination content. — Sources: Bruno, Igloo, Santa Tracker above.
- **Unskippable intro or forced 3D.** Fix: a "Skip to site" / "warp" link that is visible from the start, keyboard focusable, and persists the choice. Honour `prefers-reduced-motion` with a cut or crossfade instead of the dolly. (The reduced-motion point is my inference; the thread did not cover it.)
- **Audio surprise or no mute.** Fix: off by default or an explicit choice at the enter gate, a persistent mute toggle in a corner, and remember the choice.
- **Poor mobile.** Fix: an automatic quality tier, real-device testing, large tap targets on the gifts, and no reliance on hover.
- **Click-state bugs** (clicking a second gift mid-flight or while inside). Fix: explicit state machine and input lock during tweens. — [three.js forum](https://discourse.threejs.org/t/click-object-to-zoom-in-click-anywhere-outside-of-object-to-reverse-zoom-animation/40376)
- **Portal artifacts** (the destination scene visible outside the box during the transition). Fix: stencil or FBO masking, or a white-out flash. — [three.js forum](https://discourse.threejs.org/t/scene-portals-as-hyperlinks-preparing-threejs-for-vision-pro/52925)
- **Invisible content for screen readers and SEO.** Fix: real HTML for the revealed website, not canvas-only.

### Inferences
- The best fit for this project: a branded preloader → an "Open your gifts" enter button with a sound on/off choice (this unlocks audio) → the tree scene with a visible "Skip to site" link → gift click → about 2–3 s choreography → normal HTML site. Revisits could skip the intro automatically (store a flag in localStorage).

### Gaps
- No quantitative data found on drop-off from long intros or preloaders. No authoritative source gave a recommended maximum intro length.
- No study was found on what share of award sites default sound on versus off.

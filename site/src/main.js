import { EVENT, TBA } from './config.js';
import * as music from './audio.js';
import { setupZones } from './zones.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;

/* ---------------- event details from config ---------------- */
function get(path) {
  return path.split('.').reduce((o, k) => (o == null ? o : o[k]), EVENT);
}
function fillDetails() {
  $$('[data-field]').forEach((el) => {
    const v = get(el.dataset.field);
    if (v) el.textContent = el.dataset.field === 'date' && EVENT.hours ? `${v}, ${EVENT.hours}` : v;
  });

  const wa = EVENT.whatsapp && `https://wa.me/${EVENT.whatsapp}`;
  const waText = (t) => `${wa}?text=${encodeURIComponent(t)}`;
  const bookHref = EVENT.bookingUrl || (wa && waText('Hello, I would like to book tickets for The Christmas Village.')) || '#contact';
  $$('[data-book]').forEach((a) => {
    a.href = bookHref;
    if (/^https?:/.test(bookHref)) { a.target = '_blank'; a.rel = 'noopener'; }
  });

  const subjects = { sponsor: 'Sponsoring The Christmas Village', vendor: 'A stall at The Christmas Village gift market' };
  $$('[data-contact]').forEach((a) => {
    const subject = subjects[a.dataset.contact];
    if (EVENT.email) a.href = `mailto:${EVENT.email}?subject=${encodeURIComponent(subject)}`;
    else if (wa) { a.href = waText(`Hello, I'm interested in: ${subject}.`); a.target = '_blank'; a.rel = 'noopener'; }
  });

  const list = $('#contact-list');
  const items = [];
  if (EVENT.phone) items.push(`<a href="tel:${EVENT.phone.replace(/\s/g, '')}">${EVENT.phone}</a>`);
  if (wa) items.push(`<a href="${wa}" target="_blank" rel="noopener">WhatsApp</a>`);
  if (EVENT.email) items.push(`<a href="mailto:${EVENT.email}">${EVENT.email}</a>`);
  if (EVENT.website) items.push(`<a href="${EVENT.website}" target="_blank" rel="noopener">${EVENT.website.replace(/^https?:\/\//, '')}</a>`);
  if (EVENT.instagram) items.push(`<a href="https://instagram.com/${EVENT.instagram}" target="_blank" rel="noopener">Instagram</a>`);
  list.innerHTML = items.length
    ? items.map((i) => `<li>${i}</li>`).join('')
    : `<li class="muted">Contact details: ${TBA.toLowerCase()}</li>`;

  // links that only make sense when the detail exists
  const external = (a, href) => { a.href = href; a.target = '_blank'; a.rel = 'noopener'; };
  $$('[data-whatsapp]').forEach((a) => {
    if (wa) external(a, waText('Hello, I have a question about The Christmas Village.'));
    else a.hidden = true;
  });
  $$('[data-map]').forEach((a) => {
    if (EVENT.mapUrl) external(a, EVENT.mapUrl);
    else a.hidden = true;
  });

  $('#music-credit').innerHTML = `${music.MUSIC.credit} (<a href="${music.MUSIC.creditUrl}" target="_blank" rel="noopener">licence</a>)`;
}

/* ---------------- sound toggle ---------------- */
function setupSound() {
  const btn = $('#sound-toggle');
  btn.addEventListener('click', () => music.toggle());
  music.onChange((on) => {
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', on ? 'Pause music' : 'Play music');
  });
}

/* ---------------- reveal the site ---------------- */
function revealSite({ animate = true } = {}) {
  root.classList.add('is-revealed');
  root.classList.remove('has-intro');
  sessionStorage.setItem('cv-intro-done', '1');
  $('#main').focus({ preventScroll: true });
  if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  // the one orchestrated entrance: the hero settles in after the gold flash
  const parts = [$('.hero__by'), $('.hero__title'), $('.hero__lede'), $('.facts'), $('.hero__actions'), $('.hero__bell')];
  parts.forEach((el, i) =>
    el.animate(
      [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }],
      { duration: 700, delay: 120 + i * 70, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' },
    ),
  );
}

/* ---------------- intro ---------------- */
async function runIntro() {
  const intro = $('#intro');
  const loader = $('#loader');
  const fill = $('#loader-fill');
  const pct = $('#loader-pct');
  const msg = $('#loader-msg');
  const gate = $('#gate');
  const prompt = $('#prompt');
  let intro3d = null;
  let finished = false;

  function finish({ fromSkip = false } = {}) {
    if (finished) return;
    finished = true;
    removeEventListener('keydown', onKey);
    revealSite({ animate: true });
    intro.style.pointerEvents = 'none';
    const duration = fromSkip ? 400 : 900;
    const fade = intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration, easing: 'ease-out', fill: 'forwards' });
    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      intro3d?.dispose();
      intro.remove();
    };
    fade.onfinish = cleanup;
    setTimeout(cleanup, duration + 300); // in case the tab is in the background
  }
  const onKey = (e) => { if (e.key === 'Escape') finish({ fromSkip: true }); };
  addEventListener('keydown', onKey);
  $('#skip').addEventListener('click', () => finish({ fromSkip: true }));

  // ---- staged, real progress ----
  const stages = [
    { label: 'Bringing in the tree', weight: 0.45, done: false },
    { label: 'Tuning the carols', weight: 0.3, done: false },
    { label: 'Wrapping the presents', weight: 0.25, done: false },
  ];
  const t0 = performance.now();
  function render() {
    const p = stages.reduce((s, st) => s + (st.done ? st.weight : 0), 0);
    const n = Math.round(p * 100);
    pct.textContent = n;
    fill.setAttribute('y', String(140 - 104 * p));
    const next = stages.find((s) => !s.done);
    msg.textContent = next ? next.label : 'Ready';
  }
  const mark = (i) => { stages[i].done = true; render(); };
  render();

  let mod;
  try {
    const sceneP = import('./intro/scene.js').then((m) => { mod = m; mark(0); });
    const audioP = Promise.all([music.preload(), document.fonts.ready]).then(() => mark(1));
    await sceneP;
    if (finished) return;
    intro3d = mod.createIntro($('#stage'), {
      onHover: (cfg) => { $('#prompt-text').textContent = cfg ? `Open the ${cfg.label}` : 'Pick a present to open'; },
      onOpenStart: () => { prompt.hidden = true; $('#skip').hidden = true; },
      onOpened: () => {
        $('#veil').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, fill: 'forwards' }).onfinish = () => finish();
      },
    });
    if (import.meta.env.DEV) window.__cv = intro3d;
    await Promise.all([intro3d.ready.then(() => mark(2)), audioP]);
  } catch (err) {
    console.error('Intro failed, showing the site instead', err);
    finish({ fromSkip: true });
    return;
  }
  if (finished) return;

  // keep the loader up long enough to read, never longer than needed
  const wait = Math.max(0, 700 - (performance.now() - t0));
  await new Promise((r) => setTimeout(r, wait));
  loader.classList.add('is-done');
  setTimeout(() => { loader.hidden = true; }, 700);

  gate.hidden = false;
  const soundBtn = $('#enter-sound');
  (music.prefersOn() ? soundBtn : $('#enter-quiet')).focus({ preventScroll: true });

  const go = async (withSound) => {
    gate.hidden = true;
    $('#scrim').classList.add('is-off');
    if (withSound) music.start(3000); // inside the click, so browsers allow it
    await intro3d.enter();
    if (finished) return;
    prompt.hidden = false;
    $('#open-gift').textContent = `Open the ${intro3d.featuredLabel}`;
    intro3d.startHint();
  };
  soundBtn.addEventListener('click', () => go(true), { once: true });
  $('#enter-quiet').addEventListener('click', () => go(false), { once: true });
  $('#open-gift').addEventListener('click', () => intro3d.open());
}

/* ---------------- boot ---------------- */
fillDetails();
setupSound();
setupZones();
if (root.classList.contains('has-intro')) runIntro();
else revealSite({ animate: false });

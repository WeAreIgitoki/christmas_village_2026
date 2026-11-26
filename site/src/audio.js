// Background music. Browsers only allow sound after a click or tap, so
// start() must be called from inside a user gesture handler.
// Volume goes through a Web Audio GainNode because iOS ignores
// HTMLAudioElement.volume.

export const MUSIC = {
  src: '/audio/silent-night.mp3',
  credit:
    'Music: "Silent Night" by Kevin MacLeod (incompetech.com), licensed under Creative Commons BY 4.0',
  creditUrl: 'https://creativecommons.org/licenses/by/4.0/',
};

const LEVEL = 0.22; // keep it subtle
const PREF = 'cv-music';

let el, ctx, gain;
let playing = false;
const listeners = new Set();

function ensure() {
  if (el) return;
  el = new Audio(MUSIC.src);
  el.loop = true;
  el.preload = 'auto';
  el.crossOrigin = 'anonymous';
  const AC = window.AudioContext || window.webkitAudioContext;
  if (AC) {
    ctx = new AC();
    gain = ctx.createGain();
    gain.gain.value = 0;
    ctx.createMediaElementSource(el).connect(gain).connect(ctx.destination);
  } else {
    el.volume = LEVEL;
  }
}

/** Resolves once enough audio is buffered to start, or after timeoutMs. */
export function preload(timeoutMs = 6000) {
  ensure();
  return new Promise((resolve) => {
    if (el.readyState >= 3) return resolve();
    const done = () => { clearTimeout(t); resolve(); };
    const t = setTimeout(done, timeoutMs);
    el.addEventListener('canplaythrough', done, { once: true });
    el.addEventListener('error', done, { once: true });
    el.load();
  });
}

function emit() { listeners.forEach((fn) => fn(playing)); }
export function onChange(fn) { listeners.add(fn); fn(playing); }
export function isPlaying() { return playing; }

export async function start(fadeMs = 2500) {
  ensure();
  try {
    if (ctx && ctx.state !== 'running') await ctx.resume();
    await el.play();
  } catch {
    return; // blocked or failed: stay silent, the toggle still works later
  }
  if (gain) {
    const now = ctx.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(LEVEL, now + fadeMs / 1000);
  }
  playing = true;
  localStorage.setItem(PREF, 'on');
  emit();
}

export function stop(fadeMs = 600) {
  if (!el) return;
  playing = false;
  localStorage.setItem(PREF, 'off');
  emit();
  if (gain) {
    const now = ctx.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(gain.gain.value, now);
    gain.gain.linearRampToValueAtTime(0, now + fadeMs / 1000);
    setTimeout(() => { if (!playing) el.pause(); }, fadeMs + 50);
  } else {
    el.pause();
  }
}

export function toggle() { return playing ? stop() : start(800); }
export function prefersOn() { return localStorage.getItem(PREF) !== 'off'; }

"use client";

import { useSyncExternalStore } from "react";

// Tiny synthesized UI sounds (Web Audio, no asset files).
// Rules: only on deliberate clicks, never on hover; context is created
// lazily inside a user gesture; mute is visible and persisted.

const KEY = "sound";
let ctx: AudioContext | null = null;
const listeners = new Set<() => void>();

function getCtx(): AudioContext | null {
  try {
    if (!ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state !== "running") void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function read(): boolean {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

export function setSoundEnabled(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {}
  listeners.forEach((l) => l());
  if (on) tick();
}

export function useSoundEnabled() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => true,
  );
}

// Sound is not motion: it follows only the visible mute toggle,
// not prefers-reduced-motion.
function noiseBurst(c: AudioContext, t: number, dur: number, freq: number, peak: number) {
  const buf = c.createBuffer(1, Math.ceil(c.sampleRate * dur), c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = "bandpass";
  f.frequency.value = freq;
  f.Q.value = 1.2;
  const g = c.createGain();
  g.gain.setValueAtTime(peak, t);
  g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
  src.connect(f).connect(g).connect(c.destination);
  src.start(t);
}

/** Soft mechanical tick, for links and cards. */
export function tick() {
  if (!read()) return;
  const c = getCtx();
  if (!c) return;
  const t = c.currentTime;
  noiseBurst(c, t, 0.035, 2600, 0.12);
  const o = c.createOscillator();
  o.type = "sine";
  o.frequency.setValueAtTime(180, t);
  o.frequency.exponentialRampToValueAtTime(70, t + 0.06);
  const g = c.createGain();
  g.gain.setValueAtTime(0.16, t);
  g.gain.exponentialRampToValueAtTime(1e-4, t + 0.06);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + 0.08);
}

/** Rising sweep to light, falling sweep to dark, matching the reveal. */
export function themeSound(toDark: boolean) {
  if (!read()) return;
  const c = getCtx();
  if (!c) return;
  const t = c.currentTime;
  const [from, to] = toDark ? [900, 220] : [220, 900];
  const lp = c.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.setValueAtTime(toDark ? 2400 : 500, t);
  lp.frequency.exponentialRampToValueAtTime(toDark ? 500 : 2400, t + 0.35);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.14, t + 0.03);
  g.gain.exponentialRampToValueAtTime(1e-4, t + 0.4);
  const o = c.createOscillator();
  o.type = "sine";
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(to, t + 0.35);
  o.connect(lp).connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + 0.45);
  noiseBurst(c, t, 0.05, 3200, 0.08);
}

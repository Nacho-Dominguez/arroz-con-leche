"use client";

import type { MouseEvent } from "react";
import { setSoundEnabled, themeSound, useSoundEnabled } from "@/lib/sound";

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {}
}

export function ThemeToggle() {
  function onClick(e: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const toDark = !root.classList.contains("dark");
    themeSound(toDark);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) {
      applyTheme(toDark);
      return;
    }

    // Reveal radiates from the button; the old theme softly defocuses.
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 180;
    root.style.setProperty("--reveal-x", `${x}px`);
    root.style.setProperty("--reveal-y", `${y}px`);
    root.style.setProperty("--reveal-r", `${radius}px`);
    root.style.setProperty("--reveal-old-bg", getComputedStyle(document.body).backgroundColor);
    // Scope the reveal CSS to this transition only (route changes use their own).
    root.classList.add("theme-vt");
    const t = document.startViewTransition(() => applyTheme(toDark));
    t.finished.finally(() => root.classList.remove("theme-vt"));
  }

  return (
    <button type="button" onClick={onClick} aria-label="Toggle light and dark theme" className="icon-btn">
      <svg className="theme-icon sun" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg className="theme-icon moon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />
      </svg>
    </button>
  );
}

export function SoundToggle() {
  const on = useSoundEnabled();
  return (
    <button
      type="button"
      onClick={() => setSoundEnabled(!on)}
      aria-label={on ? "Mute interface sounds" : "Unmute interface sounds"}
      aria-pressed={on}
      className="icon-btn"
    >
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 5 6 9H3v6h3l5 4V5Z" />
        {on ? <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a9 9 0 0 1 0 12" /> : <path d="m16 9 5 6m0-6-5 6" />}
      </svg>
    </button>
  );
}

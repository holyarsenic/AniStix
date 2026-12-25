"use client";

import { useEffect, useSyncExternalStore } from "react";

const THEME_CHANGE_EVENT = "anistix-theme-change";

function subscribeTheme(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
  };
}

function getThemeSnapshot(): boolean {
  return localStorage.getItem("theme") === "dark";
}

function getServerThemeSnapshot(): boolean {
  return false;
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  function toggle() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={dark}
      className="group relative inline-flex h-8.5 w-15 items-center rounded-full border border-as-line bg-as-well p-1 transition-[border-color,background-color] duration-150 hover:border-as-text-faint in-[.dark]:border-white/20 in-[.dark]:bg-[#121218] in-[.dark]:hover:border-white/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt cursor-pointer"
    >
      <span
        className={`inline-flex size-6.5 items-center justify-center rounded-full bg-as-accent text-as-accent-text text-xs transition-transform duration-200 ease-[var(--ease-emphasized)] group-active:scale-95 motion-reduce:transition-none ${
          dark ? "translate-x-6.5" : "translate-x-0"
        }`}
      >
        {dark ? (
          <svg
            viewBox="0 0 24 24"
            className="size-3.5 fill-current"
            aria-hidden="true"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            className="size-3.5 stroke-current fill-none"
            strokeWidth="2.2"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path
              d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"
              strokeLinecap="round"
            />
          </svg>
        )}
      </span>
    </button>
  );
}

"use client";

import { useEffect, useSyncExternalStore } from "react";
import { playMagicCastSound, warmTapAudio } from "@/lib/soundEffects";
import {
  MAGIC_CAT_EVENT,
  MAGIC_CAT_RAISE_EVENT,
  type MagicCatCastDetail,
} from "./MagicCatThemeOverlay";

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

/**
 * Switches between Day Garden (light blue-and-white) and Night Garden (midnight blue) themes.
 */
export function ThemeToggle() {
  const dark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  function applyTheme(next: boolean) {
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }

  function toggle() {
    const next = !dark;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startViewTransition = (
      document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
          finished: Promise<void>;
        };
      }
    ).startViewTransition?.bind(document);

    if (reducedMotion || !startViewTransition) {
      applyTheme(next);
      return;
    }

    const detail: MagicCatCastDetail = {
      toDark: next,
      onCastStart: () => {
        playMagicCastSound(next);
        window.dispatchEvent(new CustomEvent("anistix-meadow-pause", { detail: { paused: true } }));
        const transition = startViewTransition(() => {
          applyTheme(next);
        });
        transition.ready
          .then(() => {
            window.dispatchEvent(new Event(MAGIC_CAT_RAISE_EVENT));
            document.documentElement.animate(
              {
                clipPath: [
                  "circle(0% at 96px calc(100% - 92px))",
                  "circle(165% at 96px calc(100% - 92px))",
                ],
              },
              {
                duration: 1350,
                easing: "cubic-bezier(0.22, 0.85, 0.35, 1)",
                pseudoElement: "::view-transition-new(root)",
              }
            );
          })
          .catch(() => {
            // Ignore aborted transitions on rapid repeat clicks
          });
        transition.finished.finally(() => {
          window.dispatchEvent(new CustomEvent("anistix-meadow-pause", { detail: { paused: false } }));
        });
      },
    };

    window.dispatchEvent(new CustomEvent(MAGIC_CAT_EVENT, { detail }));
  }

  return (
    <button
      type="button"
      onPointerDown={warmTapAudio}
      onClick={toggle}
      aria-label={dark ? "Switch to light day garden theme" : "Switch to dark night garden theme"}
      title={dark ? "Switch to Day Garden (Light)" : "Switch to Night Garden (Dark)"}
      className="inline-flex h-9 w-15 items-center rounded-full border border-as-line bg-as-chrome/80 p-1 transition-colors hover:bg-as-chrome cursor-pointer"
    >
      <span
        className={`inline-flex size-6.5 items-center justify-center rounded-full bg-as-accent text-as-accent-text shadow-xs transition-transform duration-200 ${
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

"use client";

import { useEffect, useRef, useState } from "react";

export const MAGIC_CAT_EVENT = "anistix-magic-cat-cast";
export const MAGIC_CAT_RAISE_EVENT = "anistix-magic-cat-raise";

export interface MagicCatCastDetail {
  toDark: boolean;
  onCastStart?: () => void;
}

type CastPhase = "idle" | "walkIn" | "windUp" | "cast" | "walkOut";

interface SprinkleSpec {
  tx: string;
  ty: string;
  delay: string;
  size: number;
  kind: "star" | "dot";
  fill: string;
  stroke: string;
}

const SPRINKLES: SprinkleSpec[] = [
  { tx: "150px", ty: "-70px", delay: "0ms", size: 20, kind: "star", fill: "#fde047", stroke: "#ca8a04" },
  { tx: "235px", ty: "-145px", delay: "50ms", size: 16, kind: "star", fill: "#7dd3fc", stroke: "#0284c7" },
  { tx: "320px", ty: "-55px", delay: "90ms", size: 12, kind: "dot", fill: "#ff85b3", stroke: "#db2777" },
  { tx: "190px", ty: "-220px", delay: "110ms", size: 18, kind: "star", fill: "#ffffff", stroke: "#38bdf8" },
  { tx: "410px", ty: "-165px", delay: "150ms", size: 19, kind: "star", fill: "#7dd3fc", stroke: "#0284c7" },
  { tx: "285px", ty: "-270px", delay: "180ms", size: 14, kind: "star", fill: "#fde047", stroke: "#ca8a04" },
  { tx: "510px", ty: "-115px", delay: "210ms", size: 17, kind: "star", fill: "#ff85b3", stroke: "#db2777" },
  { tx: "120px", ty: "-165px", delay: "75ms", size: 10, kind: "dot", fill: "#7dd3fc", stroke: "#0284c7" },
  { tx: "465px", ty: "-250px", delay: "240ms", size: 16, kind: "star", fill: "#fde047", stroke: "#ca8a04" },
  { tx: "590px", ty: "-195px", delay: "270ms", size: 18, kind: "star", fill: "#7dd3fc", stroke: "#0284c7" },
  { tx: "355px", ty: "-105px", delay: "130ms", size: 10, kind: "dot", fill: "#ffffff", stroke: "#38bdf8" },
  { tx: "550px", ty: "-65px", delay: "250ms", size: 11, kind: "dot", fill: "#fde047", stroke: "#ca8a04" },
  { tx: "255px", ty: "-180px", delay: "290ms", size: 13, kind: "star", fill: "#ff85b3", stroke: "#db2777" },
  { tx: "650px", ty: "-145px", delay: "320ms", size: 16, kind: "star", fill: "#ffffff", stroke: "#38bdf8" },
];

/**
 * Renders the AniStix GitBot hoodie-cat character walking in from the bottom-left,
 * winding up its magic stick, casting GPU-composited star sprinkles, and walking out.
 */
export function MagicCatThemeOverlay() {
  const [phase, setPhase] = useState<CastPhase>("idle");
  const [toDark, setToDark] = useState(false);
  const [castKey, setCastKey] = useState(0);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  function clearTimers() {
    for (const id of timersRef.current) clearTimeout(id);
    timersRef.current = [];
  }

  function promoteAboveViewTransition() {
    const el = overlayRef.current as (HTMLDivElement & {
      showPopover?: () => void;
    }) | null;
    if (!el || typeof el.showPopover !== "function") return;
    try {
      if (!el.matches(":popover-open")) {
        el.showPopover();
      }
    } catch {
      // Fallback to standard fixed z-index
    }
  }

  useEffect(() => {
    const handleCast = (event: Event) => {
      const detail = (event as CustomEvent<MagicCatCastDetail>).detail;
      if (!detail) return;

      clearTimers();
      setToDark(detail.toDark);
      setCastKey((prev) => prev + 1);
      setPhase("walkIn");

      const windUpTimer = setTimeout(() => {
        setPhase("windUp");
      }, 850);

      const castTimer = setTimeout(() => {
        setPhase("cast");
        detail.onCastStart?.();
      }, 1150);

      const walkOutTimer = setTimeout(() => {
        setPhase("walkOut");
      }, 2550);

      const idleTimer = setTimeout(() => {
        const el = overlayRef.current as (HTMLDivElement & { hidePopover?: () => void }) | null;
        try {
          if (el?.matches(":popover-open")) {
            el.hidePopover?.();
          }
        } catch {
          // Ignore if already closed
        }
        setPhase("idle");
      }, 3250);

      timersRef.current.push(windUpTimer, castTimer, walkOutTimer, idleTimer);
    };

    const handleRaise = () => {
      promoteAboveViewTransition();
    };

    window.addEventListener(MAGIC_CAT_EVENT, handleCast);
    window.addEventListener(MAGIC_CAT_RAISE_EVENT, handleRaise);
    return () => {
      clearTimers();
      window.removeEventListener(MAGIC_CAT_EVENT, handleCast);
      window.removeEventListener(MAGIC_CAT_RAISE_EVENT, handleRaise);
    };
  }, []);

  if (phase === "idle") return null;

  const isWalking = phase === "walkIn" || phase === "walkOut";
  const isWindUp = phase === "windUp";
  const isCasting = phase === "cast";

  const wandTransform = isWindUp
    ? "rotate(-28deg) translate(-4px, -4px)"
    : isCasting
      ? "rotate(22deg) translate(6px, -4px)"
      : "rotate(-6deg)";

  return (
    <div
      ref={overlayRef}
      popover="manual"
      aria-hidden="true"
      className="pointer-events-none fixed inset-auto bottom-3 left-3 z-[9999] m-0 block overflow-visible border-0 bg-transparent p-0 sm:bottom-5 sm:left-5"
    >
      <div
        className={`relative ${
          phase === "walkIn"
            ? "as-cat-walk-in"
            : phase === "walkOut"
              ? "as-cat-walk-out"
              : ""
        }`}
      >
        {/* Pure GPU transform+opacity star sprinkles launched from wand tip */}
        {isCasting && (
          <div key={castKey} className="pointer-events-none absolute left-26 top-2">
            <span
              className="as-magic-ring absolute -left-4 -top-4 size-10 rounded-full"
              style={{
                border: `2.5px solid ${toDark ? "#7dd3fc" : "#facc15"}`,
              }}
            />
            {SPRINKLES.map((sp, idx) =>
              sp.kind === "star" ? (
                <svg
                  key={idx}
                  viewBox="0 0 24 24"
                  className="as-magic-sparkle absolute"
                  style={
                    {
                      width: `${sp.size}px`,
                      height: `${sp.size}px`,
                      "--spark-x": sp.tx,
                      "--spark-y": sp.ty,
                      animationDelay: sp.delay,
                    } as React.CSSProperties
                  }
                >
                  <path
                    d="M12 1.5 L14.6 9.4 L22.5 12 L14.6 14.6 L12 22.5 L9.4 14.6 L1.5 12 L9.4 9.4 Z"
                    fill={sp.fill}
                    stroke={sp.stroke}
                    strokeWidth="1.2"
                  />
                </svg>
              ) : (
                <span
                  key={idx}
                  className="as-magic-sparkle absolute rounded-full"
                  style={
                    {
                      width: `${sp.size}px`,
                      height: `${sp.size}px`,
                      backgroundColor: sp.fill,
                      "--spark-x": sp.tx,
                      "--spark-y": sp.ty,
                      animationDelay: sp.delay,
                    } as React.CSSProperties
                  }
                />
              )
            )}
          </div>
        )}

        {/* AniStix GitBot Hoodie Cat Character holding the magic stick */}
        <svg
          viewBox="0 0 240 232"
          className={`h-28 w-30 sm:h-32 sm:w-34 ${
            isWalking ? "as-cat-step-bob" : ""
          }`}
        >
          {/* Die-cut white sticker halo */}
          <g stroke="#ffffff" strokeWidth="14" strokeLinejoin="round" strokeLinecap="round" fill="none">
            <path d="M72 78l-6-42 32 18c14-6 26-6 40 0l32-18-6 42c8 16 8 48-6 62-20 8-60 8-80 0-14-14-14-46-6-62" />
            <path d="M82 138c-8 20-6 46 2 50h68c8-4 10-30 2-50Z" />
            <path d="M158 180c24 0 38-22 30-42-4-10-17-6-14 6 4 12-4 24-18 24Z" />
            <rect width="14" height="30" x="60" y="92" rx="7" />
            <rect width="14" height="30" x="162" y="92" rx="7" />
          </g>

          {/* White wagging tail */}
          <path
            fill="#f8fafc"
            stroke="#161824"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M158 180c24 0 38-22 30-42-4-10-17-6-14 6 4 12-4 24-18 24Z"
            className="as-gitbot-tail"
          />

          {/* Little walking boots/feet */}
          <path
            fill="#1e2235"
            stroke="#161824"
            strokeWidth="4"
            strokeLinejoin="round"
            d="m98 186-2 18c0 4 12 4 12 0v-18Z"
            className={isWalking ? "as-cat-paw-a" : ""}
          />
          <path
            fill="#1e2235"
            stroke="#161824"
            strokeWidth="4"
            strokeLinejoin="round"
            d="M128 186v18c0 4 12 4 12 0l-2-18Z"
            className={isWalking ? "as-cat-paw-b" : ""}
          />

          {/* Hoodie body + cyan </> code emblem */}
          <path
            fill="#23263a"
            stroke="#161824"
            strokeWidth="4"
            strokeLinejoin="round"
            d="M82 138c-8 20-6 46 2 50h68c8-4 10-30 2-50Z"
          />
          <path
            fill="none"
            stroke="#38bdf8"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.2"
            d="m107 158-7 6 7 6m9 2 4-16m9 2 7 6-7 6"
          />

          {/* Left hoodie arm & white paw */}
          <path
            fill="#23263a"
            stroke="#161824"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M82 146c-16 8-16 22-6 28l8-6"
          />
          <circle cx="77" cy="173" r="7.5" fill="#ffffff" stroke="#161824" strokeWidth="3" />

          {/* Cat-ear hoodie & pink inner ears + forehead </> */}
          <path
            fill="#1e2235"
            stroke="#161824"
            strokeWidth="4"
            strokeLinejoin="round"
            d="m72 78-6-42 32 18c14-6 26-6 40 0l32-18-6 42c8 16 8 48-6 62-20 8-60 8-80 0-14-14-14-46-6-62"
          />
          <polygon points="75,64 72,44 92,55" fill="#ff6b9a" stroke="#161824" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="161,64 164,44 144,55" fill="#ff6b9a" stroke="#161824" strokeWidth="2.8" strokeLinejoin="round" />
          <path
            fill="none"
            stroke="#38bdf8"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3.2"
            d="m107 62-7 5 7 5m9 2 4-14m9 2 7 5-7 5"
          />

          {/* White chibi cat face */}
          <path
            fill="#ffffff"
            stroke="#161824"
            strokeWidth="4"
            d="M78 104c0-26 80-26 80 0 0 24-18 36-40 36s-40-12-40-36"
          />
          <ellipse cx="90" cy="120" fill="#ff6b9a" opacity=".55" rx="6.5" ry="3.8" />
          <ellipse cx="146" cy="120" fill="#ff6b9a" opacity=".55" rx="6.5" ry="3.8" />

          {/* Eyes */}
          <circle cx="98" cy="105" r="5.2" fill="#161824" />
          <circle cx="96.5" cy="103" r="1.9" fill="#ffffff" />
          {isCasting ? (
            <path fill="none" stroke="#161824" strokeLinecap="round" strokeWidth="4" d="M130 107q8-9 16 0" />
          ) : (
            <>
              <circle cx="138" cy="105" r="5.2" fill="#161824" />
              <circle cx="136.5" cy="103" r="1.9" fill="#ffffff" />
            </>
          )}

          {/* Nose & happy smile */}
          <polygon fill="#ff6b9a" points="118,117 114,113 122,113" />
          <path
            fill="#ff6b9a"
            stroke="#161824"
            strokeWidth="2.8"
            strokeLinejoin="round"
            d="M111 121q7 11 14 0Z"
          />

          {/* Headphones */}
          <rect width="14" height="30" x="60" y="92" fill="#334155" stroke="#161824" strokeWidth="4" rx="7" />
          <circle cx="67" cy="107" r="4.5" fill="#38bdf8" />
          <rect width="14" height="30" x="162" y="92" fill="#334155" stroke="#161824" strokeWidth="4" rx="7" />
          <circle cx="169" cy="107" r="4.5" fill="#38bdf8" />

          {/* Right arm + white paw holding the star magic stick */}
          <g
            style={{
              transformOrigin: "150px 144px",
              transform: wandTransform,
              transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <path
              fill="#23263a"
              stroke="#161824"
              strokeWidth="4"
              strokeLinejoin="round"
              d="M152 144c22-10 32-30 26-48l-14 4c4 12-2 26-16 34Z"
            />

            <line x1="170" y1="98" x2="216" y2="34" stroke="#161824" strokeWidth="6.5" strokeLinecap="round" />
            <line x1="170" y1="98" x2="216" y2="34" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />

            <circle
              cx="217"
              cy="32"
              r={isCasting ? 22 : isWindUp ? 16 : 10}
              fill={toDark ? "rgba(56, 189, 248, 0.42)" : "rgba(250, 204, 21, 0.5)"}
            />

            <path
              d="M217 13 L221.5 26.5 L235 31 L221.5 35.5 L217 49 L212.5 35.5 L199 31 L212.5 26.5 Z"
              fill={toDark ? "#7dd3fc" : "#fef08a"}
              stroke="#161824"
              strokeWidth="3"
              strokeLinejoin="round"
            />

            <circle cx="172" cy="96" r="8.5" fill="#ffffff" stroke="#161824" strokeWidth="3" />
          </g>
        </svg>
      </div>
    </div>
  );
}

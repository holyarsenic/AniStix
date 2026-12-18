"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  Akari,
  BestLife,
  FinallyFixed,
  GitBotLove,
  GitBotWave,
  Jinx,
  Kiri,
  NoodlePanic,
  PixelPop,
  Sable,
  Snap,
  StrawHat,
} from "anistix";
import { playMascotTapSound, playMilestoneFanfare, warmTapAudio } from "@/lib/soundEffects";
import { CopyButton } from "./CopyButton";

const MASCOT_CYCLE = [
  { label: "GitBot Wave", Component: GitBotWave },
  { label: "GitBot Love", Component: GitBotLove },
  { label: "Finally Fixed", Component: FinallyFixed },
] as const;

const SHOWER_ITEMS = [
  { Component: Kiri, x: "-380px", peakY: "-140px", endY: "285px", rot: "-16deg", delay: "0ms" },
  { Component: PixelPop, x: "-270px", peakY: "-175px", endY: "250px", rot: "12deg", delay: "90ms" },
  { Component: Sable, x: "-175px", peakY: "-155px", endY: "295px", rot: "-10deg", delay: "160ms" },
  { Component: StrawHat, x: "-85px", peakY: "-190px", endY: "260px", rot: "14deg", delay: "50ms" },
  { Component: GitBotLove, x: "85px", peakY: "-185px", endY: "255px", rot: "-12deg", delay: "60ms" },
  { Component: FinallyFixed, x: "185px", peakY: "-155px", endY: "290px", rot: "15deg", delay: "140ms" },
  { Component: Snap, x: "285px", peakY: "-175px", endY: "250px", rot: "-14deg", delay: "100ms" },
  { Component: Akari, x: "390px", peakY: "-135px", endY: "285px", rot: "18deg", delay: "180ms" },
  { Component: NoodlePanic, x: "-440px", peakY: "-100px", endY: "270px", rot: "-20deg", delay: "220ms" },
  { Component: Jinx, x: "445px", peakY: "-105px", endY: "275px", rot: "20deg", delay: "240ms" },
  { Component: BestLife, x: "-35px", peakY: "-210px", endY: "240px", rot: "-8deg", delay: "120ms" },
  { Component: GitBotWave, x: "38px", peakY: "-205px", endY: "245px", rot: "9deg", delay: "190ms" },
] as const;

const NIGHT_STARS = [
  { left: "9%", top: "14%", size: 2 },
  { left: "18%", top: "28%", size: 1.5 },
  { left: "26%", top: "11%", size: 2 },
  { left: "38%", top: "19%", size: 1.5 },
  { left: "63%", top: "13%", size: 2 },
  { left: "74%", top: "25%", size: 1.5 },
  { left: "84%", top: "12%", size: 2 },
  { left: "91%", top: "30%", size: 1.5 },
];

const TAP_STORAGE_KEY = "anistix-mascot-taps";
const TAP_CHANGE_EVENT = "anistix-mascot-taps-change";

function subscribeTaps(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(TAP_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(TAP_CHANGE_EVENT, callback);
  };
}

function getTapsSnapshot(): number {
  const raw = Number(localStorage.getItem(TAP_STORAGE_KEY) || "0");
  return Number.isFinite(raw) && raw >= 0 ? Math.floor(raw) : 0;
}

function getServerTapsSnapshot(): number {
  return 0;
}

/**
 * Editorial blue-and-white / midnight-garden hero with interactive die-cut mascot badge,
 * 100-tap Golden GitBot evolution + Sticker Shower + Garden Bloom, floating stickers, and meadow.
 */
export function GardenHero({ stickerCount }: { stickerCount: number }) {
  const tapCount = useSyncExternalStore(
    subscribeTaps,
    getTapsSnapshot,
    getServerTapsSnapshot
  );

  const [mascotIdx, setMascotIdx] = useState(0);
  const [popping, setPopping] = useState(false);
  const [showerKey, setShowerKey] = useState(0);
  const [showerActive, setShowerActive] = useState(false);

  const popTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (popTimerRef.current) clearTimeout(popTimerRef.current);
      if (showerTimerRef.current) clearTimeout(showerTimerRef.current);
    };
  }, []);

  function triggerCelebration() {
     playMilestoneFanfare();
    setShowerKey((prev) => prev + 1);
    setShowerActive(true);
    window.dispatchEvent(new CustomEvent("anistix-garden-bloom"));
    if (showerTimerRef.current) clearTimeout(showerTimerRef.current);
    showerTimerRef.current = setTimeout(() => {
      setShowerActive(false);
    }, 4300);
  }

  function handleMascotClick() {
    const nextTap = tapCount + 1;
    localStorage.setItem(TAP_STORAGE_KEY, String(nextTap));
    window.dispatchEvent(new Event(TAP_CHANGE_EVENT));

    if (nextTap === 100 || (nextTap > 100 && nextTap % 50 === 0)) {
      // Lock onto celebratory GitBotLove pose on 100 & every 50 taps after
      setMascotIdx(1);
      triggerCelebration();
    } else {
      void playMascotTapSound(tapCount);
      setMascotIdx((prev) => (prev + 1) % MASCOT_CYCLE.length);
    }

    setPopping(false);
    requestAnimationFrame(() => setPopping(true));
    if (popTimerRef.current) clearTimeout(popTimerRef.current);
    popTimerRef.current = setTimeout(() => setPopping(false), 550);
  }

  const unlocked100 = tapCount >= 100;
  const ActiveMascot = MASCOT_CYCLE[mascotIdx].Component;

  const milestoneHint =
    tapCount >= 90 && tapCount < 100
      ? "almost at 100!"
      : tapCount >= 50 && tapCount < 90
        ? "halfway to 100!"
        : tapCount >= 25 && tapCount < 50
          ? "keep going!"
          : null;

  return (
    <section className="relative flex flex-col justify-center overflow-hidden">
      {/* Subtle starlight motes visible in Night Garden (dark mode) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden dark:block">
        {NIGHT_STARS.map((star, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-sky-200/75"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
            }}
          />
        ))}
      </div>

      {/* Orbital constellation arcs connecting floating die-cut margin stickers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 z-10 mx-auto hidden max-w-6xl px-6 lg:block"
      >
        <svg
          viewBox="0 0 1100 320"
          className="pointer-events-none absolute inset-x-0 top-2 h-72 w-full opacity-55"
        >
          <path
            d="M 45 215 Q 115 95 245 78"
            fill="none"
            stroke="var(--as-accent-2)"
            strokeWidth="1.3"
            strokeDasharray="4 6"
          />
          <circle cx="245" cy="78" r="3" fill="var(--as-accent-2)" />
          <path
            d="M 855 82 Q 985 105 1045 220"
            fill="none"
            stroke="var(--as-accent-2)"
            strokeWidth="1.3"
            strokeDasharray="4 6"
          />
          <circle cx="855" cy="82" r="3" fill="var(--as-accent-2)" />
        </svg>

        <div
          className="as-animate-float absolute left-10 top-6 rounded-2xl border-4 border-white bg-white/95 p-2 shadow-(--as-shadow-sticker)"
          style={{ "--float-rot": "-7deg" } as React.CSSProperties}
        >
          <PixelPop size={68} />
        </div>

        <div
          className="as-animate-float absolute left-4 top-48 rounded-2xl border-3 border-white bg-white/95 p-1.5 shadow-(--as-shadow-sticker)"
          style={
            {
              "--float-rot": "8deg",
              animationDelay: "-2.2s",
            } as React.CSSProperties
          }
        >
          <Snap size={52} />
        </div>

        <div
          className="as-animate-float absolute right-10 top-16 rounded-2xl border-4 border-white bg-white/95 p-2 shadow-(--as-shadow-sticker)"
          style={
            {
              "--float-rot": "6deg",
              animationDelay: "-1.3s",
            } as React.CSSProperties
          }
        >
          <GitBotLove size={68} />
        </div>

        {/* Bonus celebratory floating stickers unlocked in the 100 Club */}
        {unlocked100 && (
          <>
            <div
              className="as-animate-float absolute left-28 top-34 rounded-2xl border-3 border-amber-300 bg-white/95 p-1.5 shadow-(--as-shadow-sticker)"
              style={{ "--float-rot": "10deg", animationDelay: "-0.7s" } as React.CSSProperties}
            >
              <Kiri size={52} />
            </div>
            <div
              className="as-animate-float absolute right-24 top-48 rounded-2xl border-3 border-amber-300 bg-white/95 p-1.5 shadow-(--as-shadow-sticker)"
              style={{ "--float-rot": "-8deg", animationDelay: "-2.8s" } as React.CSSProperties}
            >
              <FinallyFixed size={54} />
            </div>
            <div
              className="as-animate-float absolute right-4 top-60 rounded-2xl border-3 border-white bg-white/95 p-1.5 shadow-(--as-shadow-sticker)"
              style={{ "--float-rot": "12deg", animationDelay: "-1.8s" } as React.CSSProperties}
            >
              <StrawHat size={48} />
            </div>
          </>
        )}
      </div>

      {/* Centered Editorial Hero Stack */}
      <div className="relative z-20 mx-auto flex w-full max-w-3xl flex-col items-center px-4 pt-12 pb-14 text-center sm:px-6 sm:pt-16 sm:pb-18">
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium tracking-wide text-as-text-faint sm:text-sm">
          <span>{stickerCount} animated React &amp; SVG stickers</span>
          {tapCount > 0 && (
            <span className="font-mono text-as-accent">
              · tapped {tapCount} {tapCount === 1 ? "time" : "times"}
              {milestoneHint ? ` · ${milestoneHint}` : ""}
            </span>
          )}
          {unlocked100 && (
            <button
              type="button"
              onClick={triggerCelebration}
              title="Replay 100-tap Sticker Shower & Garden Bloom"
              className="inline-flex items-center gap-1 rounded-full border border-amber-400/60 bg-amber-400/15 px-3 py-0.5 font-mono text-xs font-semibold text-amber-600 transition-transform hover:scale-105 dark:text-amber-300 cursor-pointer"
            >
              <span aria-hidden="true">✦</span>
              <span>{showerActive ? "Showering..." : "100 Club · Replay Shower"}</span>
            </button>
          )}
        </div>

        {/* Interactive Die-Cut Mascot Badge + Sticker Shower Anchor */}
        <div className="relative mt-5 flex items-center justify-center">
          {/* Sticker Shower burst on 100th tap / replay */}
          {showerActive && (
            <div
              key={showerKey}
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2"
            >
              {SHOWER_ITEMS.map((item, idx) => {
                const StickerComp = item.Component;
                return (
                  <div
                    key={idx}
                    className="as-sticker-shower absolute -left-8 -top-8 rounded-2xl border-4 border-white bg-white p-1.5 shadow-lg"
                    style={
                      {
                        "--shower-x": item.x,
                        "--shower-peak-y": item.peakY,
                        "--shower-end-y": item.endY,
                        "--shower-rot": item.rot,
                        animationDelay: item.delay,
                      } as React.CSSProperties
                    }
                  >
                    <StickerComp size={52} aria-hidden />
                  </div>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onPointerDown={warmTapAudio}
            onClick={handleMascotClick}
            aria-label={`Trigger mascot sticker animation (${MASCOT_CYCLE[mascotIdx].label})`}
            className={`group relative z-20 flex size-25 items-center justify-center rounded-[26px] border-4 bg-as-surface shadow-(--as-shadow-sticker) transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-as-accent sm:size-28 cursor-pointer ${
              unlocked100
                ? "border-amber-300 ring-2 ring-amber-400/80"
                : "border-white"
            } ${popping ? "as-animate-pop" : ""}`}
          >
            {/* Golden Crown unlocked at 100 taps */}
            {unlocked100 && (
              <svg
                viewBox="0 0 36 28"
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 -left-3 h-7 w-9 -rotate-14 drop-shadow-sm"
              >
                <path
                  d="M4 23 L2 8 L11 15 L18 3 L25 15 L34 8 L32 23 Z"
                  fill="#fde047"
                  stroke="#0b192c"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <circle cx="18" cy="17" r="2.2" fill="#3b82f6" />
              </svg>
            )}
            <ActiveMascot size={82} aria-hidden />
          </button>
        </div>

        {/* Mixed Editorial Typography Headline */}
        <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-as-text-strong sm:text-6xl leading-[1.03]">
          Anime Stickers.
          <span className="mt-1 block font-serif font-normal italic tracking-normal">
            Built to pop.
          </span>
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-as-text sm:text-base">
          Drop-in SVG character animations. Zero dependencies.
        </p>
        <p className="mt-1.5 text-xs font-medium text-as-text-faint sm:text-sm">
          Ronin · Dev Life · Halftone · Streetwear · Git Bot · Copy TSX
        </p>

        {/* Dual Pill CTAs */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/stickers"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-as-accent px-6 text-sm font-semibold text-as-accent-text shadow-sm transition-transform hover:scale-[1.03] hover:brightness-110"
          >
            <span aria-hidden="true">▶</span>
            <span>Play Stickers</span>
          </Link>
          <CopyButton
            text="pnpm add anistix"
            label="pnpm add anistix"
            copiedLabel="Copied pnpm command"
            className="h-11 rounded-full px-5 font-mono shadow-xs"
          />
        </div>

        <p className="mt-5 text-xs text-as-text-faint">
          {unlocked100
            ? "100 taps unlocked! Click ✦ 100 Club anytime to replay the celebration"
            : "Try it: click the mascot sticker above to switch reactions"}
        </p>
      </div>
    </section>
  );
}

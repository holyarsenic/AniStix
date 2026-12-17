"use client";

import Link from "next/link";
import {
  FinallyFixed,
  GitBotWave,
  Kiri,
  PixelPop,
  Sable,
  StrawHat,
} from "anistix";
import { playMascotTapSound, warmTapAudio } from "@/lib/soundEffects";

const RIBBON_STICKERS = [
  {
    id: "kiri",
    name: "Kiri",
    pack: "ronin",
    Component: Kiri,
    offsetClass: "md:-translate-y-4",
    tilt: "-5deg",
    delay: "0s",
    featured: false,
  },
  {
    id: "gitbot-wave",
    name: "GitBotWave",
    pack: "git-bot",
    Component: GitBotWave,
    offsetClass: "md:translate-y-6",
    tilt: "4deg",
    delay: "-1.1s",
    featured: true,
  },
  {
    id: "pixel-pop",
    name: "PixelPop",
    pack: "halftone",
    Component: PixelPop,
    offsetClass: "md:-translate-y-3",
    tilt: "-3deg",
    delay: "-2.4s",
    featured: false,
  },
  {
    id: "sable",
    name: "Sable",
    pack: "soft-fashion",
    Component: Sable,
    offsetClass: "md:translate-y-5",
    tilt: "5deg",
    delay: "-0.7s",
    featured: false,
  },
  {
    id: "finally-fixed",
    name: "FinallyFixed",
    pack: "dev",
    Component: FinallyFixed,
    offsetClass: "md:-translate-y-5",
    tilt: "-4deg",
    delay: "-1.9s",
    featured: false,
  },
  {
    id: "straw-hat",
    name: "StrawHat",
    pack: "logos",
    Component: StrawHat,
    offsetClass: "md:translate-y-2",
    tilt: "4deg",
    delay: "-3.1s",
    featured: false,
  },
] as const;

const PACK_LINKS = [
  { id: "ronin", label: "Ronin" },
  { id: "dev", label: "Dev Life" },
  { id: "halftone", label: "Halftone" },
  { id: "soft-fashion", label: "Streetwear" },
  { id: "git-bot", label: "Git Bot" },
] as const;

/**
 * Frosted glass sticker showcase gliding along a glowing forest stardust wind trail.
 */
export function FloatingStickerRibbon() {
  return (
    <section
      id="packs"
      aria-label="Featured sticker characters"
      className="relative overflow-hidden py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Mixed Editorial Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-as-text-strong sm:text-5xl leading-[1.08]">
            Not just icons.
            <span className="mt-1 block font-serif font-normal italic text-as-accent-2">
              Living characters.
            </span>
          </h2>
          <p className="mt-3 text-sm text-as-text sm:text-base">
            Hover to feel the lift, click any sticker to inspect and customize it in the workbench.
          </p>
        </div>

        {/* Luminous Stardust Wind Trail + Frosted Glass Sticker Cards */}
        <div className="relative mt-14 sm:mt-16">
          <svg
            viewBox="0 0 1200 220"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-56 w-full -translate-y-1/2 md:block"
          >
            <defs>
              <linearGradient id="as-stardust-trail" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--as-accent-2)" stopOpacity="0" />
                <stop offset="20%" stopColor="var(--as-accent-2)" stopOpacity="0.32" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.52" />
                <stop offset="80%" stopColor="var(--as-accent-2)" stopOpacity="0.32" />
                <stop offset="100%" stopColor="var(--as-accent-2)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 0 112 Q 220 185 480 112 T 960 92 Q 1090 98 1200 124"
              fill="none"
              stroke="url(#as-stardust-trail)"
              strokeWidth="26"
              strokeLinecap="round"
              opacity="0.45"
            />
            <path
              d="M 20 118 Q 240 190 500 116 T 980 94 Q 1100 100 1190 122"
              fill="none"
              stroke="url(#as-stardust-trail)"
              strokeWidth="2.4"
              strokeDasharray="6 10"
              strokeLinecap="round"
            />
          </svg>

          {/* 6 Frosted Glass Sticker Cards */}
          <div className="relative z-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:grid-cols-6 md:gap-x-5">
            {RIBBON_STICKERS.map((item, idx) => {
              const StickerComp = item.Component;
              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col items-center ${item.offsetClass}`}
                >
                  {item.featured && (
                    <div className="mb-2 hidden flex-col items-center md:flex">
                      <span className="rounded-full border border-as-line bg-as-surface/90 px-2.5 py-0.5 font-mono text-[11px] font-medium text-as-text-strong shadow-xs backdrop-blur-md">
                        &lt;GitBotWave size=&#123;120&#125; /&gt;
                      </span>
                      <svg
                        viewBox="0 0 32 24"
                        aria-hidden="true"
                        className="mt-0.5 h-5 w-7 text-as-accent-2"
                      >
                        <path
                          d="M 16 2 Q 24 11 16 20 M 11 16 L 16 21 L 21 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}

                  <Link
                    href={`/stickers?pack=${item.pack}&sticker=${item.id}`}
                    onPointerDown={warmTapAudio}
                    onClick={() => playMascotTapSound(idx)}
                    className="group relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-as-accent"
                  >
                    {item.featured && (
                      <span className="pointer-events-none absolute -top-2 -right-5 z-20 hidden rounded-full bg-as-accent px-2 py-0.5 font-mono text-[10px] font-bold text-as-accent-text shadow-xs md:inline-block">
                        Pop!
                      </span>
                    )}
                    <div
                      className={`as-animate-float rounded-[24px] border p-2.5 backdrop-blur-md transition-all duration-200 group-hover:-translate-y-2.5 group-hover:scale-108 group-hover:rotate-0 ${
                        item.featured
                          ? "border-as-accent-2/70 bg-white/75 shadow-[0_12px_32px_rgba(56,189,248,0.28)] dark:bg-[#0f2142]/75"
                          : "border-white/55 bg-white/55 shadow-(--as-shadow-sticker) dark:border-sky-200/20 dark:bg-[#0c1a36]/60"
                      }`}
                      style={
                        {
                          "--float-rot": item.tilt,
                          animationDelay: item.delay,
                        } as React.CSSProperties
                      }
                    >
                      <StickerComp size={92} aria-hidden />
                    </div>
                    <span className="mt-3 font-mono text-xs font-semibold text-as-text-strong transition-colors group-hover:text-as-accent-2">
                      {item.name}
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* Single Frosted Pack Navigation Pill */}
        <div className="mt-12 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/40 bg-white/70 px-4 py-2 text-xs shadow-(--as-shadow-ground) backdrop-blur-md dark:border-sky-200/18 dark:bg-[#0c1a36]/75">
            {PACK_LINKS.map((pack, idx) => (
              <span key={pack.id} className="inline-flex items-center gap-1.5">
                <Link
                  href={`/stickers?pack=${pack.id}`}
                  className="font-medium text-as-text transition-colors hover:text-as-accent-2"
                >
                  {pack.label}
                </Link>
                {idx < PACK_LINKS.length - 1 && (
                  <span aria-hidden="true" className="text-as-text-faint/60">
                    ·
                  </span>
                )}
              </span>
            ))}
            <span aria-hidden="true" className="mx-0.5 text-as-text-faint/60">
              ·
            </span>
            <Link
              href="/stickers"
              className="inline-flex items-center gap-1 font-semibold text-as-accent transition-transform hover:translate-x-0.5 dark:text-as-accent-2"
            >
              <span>Browse all 62</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

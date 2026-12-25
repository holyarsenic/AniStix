"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Package } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Buffering, NahLarp, NoodlePanic } from "anistix";
import { CopyButton } from "./CopyButton";
import { PopSticker } from "./PopSticker";

export function HeroStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bandY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 40]);
  const stickerLeftY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -24]);
  const stickerRightTopY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -18]);
  const stickerRightBotY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 22]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden as-halftone"
    >
      {/* Soft ambient red & electric-blue glow behind the flame logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute left-[18%] top-[28%] h-56 w-72 rounded-full bg-as-brand-red/18 blur-[90px] in-[.dark]:bg-as-brand-red/28 sm:h-72 sm:w-96" />
        <div className="absolute right-[18%] top-[22%] h-56 w-72 rounded-full bg-as-brand-cobalt/18 blur-[95px] in-[.dark]:bg-as-brand-cobalt/32 sm:h-72 sm:w-96" />
      </div>

      {/* Diagonal dark ribbon with thin red/blue edges & subtle scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={{ y: bandY }}
        className="pointer-events-none absolute inset-x-[-12%] top-[33%] z-0 h-32 -rotate-6 border-t-2 border-t-as-brand-red border-b-2 border-b-as-brand-cobalt bg-as-footer-bg/92 shadow-[0_-8px_28px_-10px_rgba(220,38,38,0.45),0_8px_28px_-10px_rgba(37,99,235,0.45)] sm:top-[29%] sm:h-40 in-[.dark]:bg-[#0a0a0f]/92"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 pt-24 pb-12 text-center sm:px-6 sm:pt-28 sm:pb-16">
        <div className="relative w-full max-w-4xl py-2 sm:py-4">
          {/* Subtle manga 4-point sparkles */}
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none absolute left-[11%] top-[62%] hidden size-5 text-as-brand-red/70 sm:block"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M12 2c1 5 5 9 10 10-5 1-9 5-10 10-1-5-5-9-10-10 5-1 9-5 10-10Z" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="pointer-events-none absolute right-[8%] top-[48%] hidden size-4 text-as-brand-cobalt/80 sm:block"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M12 2c1 5 5 9 10 10-5 1-9 5-10 10-1-5-5-9-10-10 5-1 9-5 10-10Z" />
          </svg>

          {/* Staggered framing stickers with gentle CSS float + click Peel & Pop */}
          <motion.div
            style={{ y: stickerLeftY }}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.72, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 24, delay: 0.12 }}
            className="absolute -left-2 -top-4 z-10 scale-75 sm:left-0 sm:-top-5 sm:scale-90 md:-left-4 md:scale-100"
          >
            <div className="as-float" style={{ animationDelay: "0s" }}>
              <PopSticker label="Nah, I'd LARP" restRotate={-12}>
                <NahLarp size={96} />
              </PopSticker>
            </div>
          </motion.div>

          <motion.div
            style={{ y: stickerRightTopY }}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.72, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 24, delay: 0.2 }}
            className="absolute -right-2 -top-3 z-10 scale-75 sm:right-2 sm:-top-4 sm:scale-90 md:-right-2 md:scale-100"
          >
            <div className="as-float" style={{ animationDelay: "1.1s" }}>
              <PopSticker label="Buffering" restRotate={12}>
                <Buffering size={92} />
              </PopSticker>
            </div>
          </motion.div>

          <motion.div
            style={{ y: stickerRightBotY }}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.72, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 24, delay: 0.28 }}
            className="absolute right-0 -bottom-6 z-10 scale-75 sm:right-4 sm:-bottom-8 sm:scale-90 md:-right-2 md:-bottom-6 md:scale-100"
          >
            <div className="as-float" style={{ animationDelay: "0.55s" }}>
              <PopSticker label="Noodle Panic" restRotate={-6}>
                <NoodlePanic size={92} />
              </PopSticker>
            </div>
          </motion.div>

          {/* Primary flame logo */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 26 }}
          >
            <Image
              src="/hero-anistix-sticker.webp"
              alt="AniStix — Anime stickers for React UI"
              width={1829}
              height={860}
              preload
              unoptimized
              className="relative h-auto w-full object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.35)]"
            />
          </motion.div>
        </div>

        {/* Refined Tagline Pill */}
        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1], delay: 0.24 }}
          className="mt-8 max-w-lg rounded-full border border-as-line bg-as-surface/92 px-5 py-2 text-xs font-semibold tracking-tight text-as-text-strong backdrop-blur-sm in-[.dark]:border-white/25 in-[.dark]:bg-[#0e0e14]/88 sm:text-sm"
        >
          62 expressive anime stickers for React &amp; Next.js.
        </motion.p>

        {/* Primary & Secondary Action Pills */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1], delay: 0.32 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-3.5"
        >
          <Link
            href="/stickers"
            className="group inline-flex h-10.5 items-center justify-center gap-2 rounded-full border border-as-brand-red/70 bg-as-brand-red px-6 text-xs font-black uppercase tracking-wider text-as-brand-red-fg transition-[background-color,transform,box-shadow] duration-150 hover:-translate-y-px hover:bg-as-brand-red-hover hover:shadow-[0_0_24px_-4px_rgba(220,38,38,0.65)] active:translate-y-0 active:scale-[0.98] in-[.dark]:border-red-300/60 in-[.dark]:shadow-[0_0_22px_-6px_rgba(220,38,38,0.55)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt motion-reduce:transition-none"
          >
            <Package className="size-3.5 shrink-0" aria-hidden="true" />
            <span>Browse 62 Stickers</span>
            <ArrowRight
              className="size-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>

          <CopyButton
            text="pnpm add anistix"
            label="pnpm add anistix"
            className="h-10.5 rounded-full border border-as-line bg-as-surface/92 px-5 font-mono font-semibold text-as-text-strong backdrop-blur-sm transition-[border-color,background-color,transform] duration-150 hover:-translate-y-px hover:border-as-text-faint active:translate-y-0 active:scale-[0.98] in-[.dark]:border-white/25 in-[.dark]:bg-[#0e0e14]/88 in-[.dark]:hover:border-white/45 motion-reduce:transition-none"
          />
        </motion.div>
      </div>
    </section>
  );
}

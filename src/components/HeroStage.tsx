"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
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

  const bandY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 42]);
  const stickerLeftY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -26]);
  const stickerRightTopY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : -18]);
  const stickerRightBotY = useTransform(scrollYProgress, [0, 1], [0, reducedMotion ? 0 : 24]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden as-halftone"
    >
      {/* Diagonal ribbon positioned cleanly below navbar zone with subtle scroll parallax */}
      <motion.div
        aria-hidden="true"
        style={{ y: bandY }}
        className="pointer-events-none absolute inset-x-[-12%] top-[34%] z-0 h-32 -rotate-6 border-t-4 border-t-as-brand-red border-b-4 border-b-as-brand-cobalt bg-as-footer-bg sm:top-[30%] sm:h-40 in-[.dark]:bg-as-raised"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4 pt-24 pb-12 text-center sm:px-6 sm:pt-28 sm:pb-16">
        <div className="relative w-full max-w-4xl py-2 sm:py-4">
          {/* Staggered framing stickers — click any sticker for Peel & Pop */}
          <motion.div
            style={{ y: stickerLeftY }}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.72, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 24, delay: 0.12 }}
            className="absolute -left-2 -top-4 z-10 scale-75 sm:left-0 sm:-top-5 sm:scale-90 md:-left-4 md:scale-100"
          >
            <PopSticker label="Nah, I'd LARP" restRotate={-12}>
              <NahLarp size={96} />
            </PopSticker>
          </motion.div>

          <motion.div
            style={{ y: stickerRightTopY }}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.72, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 24, delay: 0.2 }}
            className="absolute -right-2 -top-3 z-10 scale-75 sm:right-2 sm:-top-4 sm:scale-90 md:-right-2 md:scale-100"
          >
            <PopSticker label="Buffering" restRotate={12}>
              <Buffering size={92} />
            </PopSticker>
          </motion.div>

          <motion.div
            style={{ y: stickerRightBotY }}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.72, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 360, damping: 24, delay: 0.28 }}
            className="absolute right-0 -bottom-6 z-10 scale-75 sm:right-4 sm:-bottom-8 sm:scale-90 md:-right-2 md:-bottom-6 md:scale-100"
          >
            <PopSticker label="Noodle Panic" restRotate={-6}>
              <NoodlePanic size={92} />
            </PopSticker>
          </motion.div>

          {/* Hero flame logo slaps in first */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.93, y: 10 }}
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
              className="relative h-auto w-full object-contain"
            />
          </motion.div>
        </div>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1], delay: 0.24 }}
          className="mt-7 max-w-lg rounded-full border-2 border-as-ink bg-as-surface px-5 py-2 text-xs font-semibold text-as-text-strong as-print-shadow-sm sm:text-sm"
        >
          62 expressive anime stickers for React &amp; Next.js.
        </motion.p>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1], delay: 0.32 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/stickers"
            className="inline-flex h-10 items-center justify-center rounded-full border-2 border-as-ink bg-as-brand-red px-6 text-xs font-black uppercase tracking-wider text-as-brand-red-fg as-print-shadow transition-transform duration-150 hover:-translate-x-px hover:-translate-y-px hover:bg-as-brand-red-hover active:translate-x-[2px] active:translate-y-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt motion-reduce:transition-none"
          >
            Browse 62 Stickers
          </Link>
          <CopyButton
            text="pnpm add anistix"
            label="pnpm add anistix"
            className="h-10 rounded-full border-2 border-as-ink bg-as-surface px-5 font-mono font-semibold text-as-text-strong as-print-shadow-sm transition-transform duration-150 hover:-translate-x-px hover:-translate-y-px active:translate-x-[2px] active:translate-y-[2px] motion-reduce:transition-none"
          />
        </motion.div>
      </div>
    </section>
  );
}


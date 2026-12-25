"use client";

import { useState, type MouseEvent } from "react";
import { Plus } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const SPOTS: ReadonlyArray<{ slot: string; accent: "red" | "blue" }> = [
  { slot: "01", accent: "red" },
  { slot: "02", accent: "blue" },
  { slot: "03", accent: "red" },
];

function SponsorTicket({ slot, accent }: { slot: string; accent: "red" | "blue" }) {
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovering: false });
  const isRed = accent === "red";

  function handleMove(event: MouseEvent<HTMLAnchorElement>) {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: Number(((0.5 - py) * 14).toFixed(2)),
      rotateY: Number(((px - 0.5) * 14).toFixed(2)),
      glareX: Math.round(px * 100),
      glareY: Math.round(py * 100),
      hovering: true,
    });
  }

  function handleLeave() {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, hovering: false });
  }

  return (
    <motion.a
      href="https://x.com/holyarsenic"
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
        y: tilt.hovering && !reducedMotion ? -4 : 0,
      }}
      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      style={{ transformPerspective: 750, transformStyle: "preserve-3d" }}
      className={`group relative flex h-44 flex-col justify-between overflow-hidden rounded-xl border border-dashed border-as-line bg-as-well/55 bg-[repeating-linear-gradient(-45deg,transparent,transparent_9px,rgba(11,11,13,0.03)_9px,rgba(11,11,13,0.03)_10px)] p-4 transition-[border-color,box-shadow] duration-180 in-[.dark]:border-white/16 in-[.dark]:bg-[#111118]/90 in-[.dark]:bg-[repeating-linear-gradient(-45deg,transparent,transparent_9px,rgba(255,255,255,0.024)_9px,rgba(255,255,255,0.024)_10px)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt ${
        isRed
          ? "hover:border-as-brand-red/75 hover:shadow-[0_14px_30px_-14px_rgba(220,38,38,0.55)]"
          : "hover:border-as-brand-cobalt/75 hover:shadow-[0_14px_30px_-14px_rgba(37,99,235,0.55)]"
      }`}
    >
      {/* Subtle pointer-tracking collector-card sheen */}
      {!reducedMotion && (
        <span
          aria-hidden="true"
          style={{
            background: `radial-gradient(220px circle at ${tilt.glareX}% ${tilt.glareY}%, ${
              isRed ? "rgba(220, 38, 38, 0.14)" : "rgba(37, 99, 235, 0.16)"
            }, transparent 65%)`,
          }}
          className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${
            tilt.hovering ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Corner notch arcs */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-2 -top-2 size-4 rounded-full border border-as-line/70 in-[.dark]:border-white/16"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-2 size-4 rounded-full border border-as-line/70 in-[.dark]:border-white/16"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 -left-2 size-4 rounded-full border border-as-line/70 in-[.dark]:border-white/16"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 -right-2 size-4 rounded-full border border-as-line/70 in-[.dark]:border-white/16"
      />

      {/* Top Row: Slot Pill + Claim Cue */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[11px]">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-as-line bg-as-surface px-2 py-0.5 font-bold uppercase tracking-wider text-as-text-strong in-[.dark]:border-white/14 in-[.dark]:bg-[#171721]">
          <span
            aria-hidden="true"
            className={`inline-block size-1.5 rounded-full ${
              isRed ? "bg-as-brand-red" : "bg-as-brand-cobalt"
            }`}
          />
          <span>Slot {slot}</span>
        </span>
        <span
          className={`font-semibold transition-[opacity,transform] duration-150 motion-reduce:transition-none ${
            tilt.hovering ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"
          } ${
            isRed
              ? "text-as-brand-red in-[.dark]:text-red-300"
              : "text-as-brand-cobalt in-[.dark]:text-blue-300"
          }`}
        >
          Claim →
        </span>
      </div>

      {/* Center Plus Well & Label */}
      <div
        className="relative z-10 flex flex-col items-center justify-center gap-2.5"
        style={{ transform: reducedMotion ? undefined : "translateZ(18px)" }}
      >
        <span
          className={`flex size-11 items-center justify-center rounded-xl border border-dashed border-as-line text-as-text-faint transition-[border-color,color,transform] duration-150 group-hover:scale-110 in-[.dark]:border-white/22 motion-reduce:transition-none ${
            isRed
              ? "group-hover:border-as-brand-red/70 group-hover:text-as-brand-red in-[.dark]:group-hover:text-red-300"
              : "group-hover:border-as-brand-cobalt/70 group-hover:text-as-brand-cobalt in-[.dark]:group-hover:text-blue-300"
          }`}
        >
          <Plus className="size-4.5" strokeWidth={2} aria-hidden="true" />
        </span>
        <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-as-text-strong">
          Your Brand
        </span>
      </div>

      {/* Bottom Ticket Identifier */}
      <div className="relative z-10 text-center font-mono text-[10px] uppercase tracking-[0.12em] text-as-text-faint">
        Sponsorship Slot_{slot} {"//"} Open
      </div>
    </motion.a>
  );
}

export function SponsorSlots() {
  return (
    <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
      {SPOTS.map((spot) => (
        <SponsorTicket key={spot.slot} slot={spot.slot} accent={spot.accent} />
      ))}
    </div>
  );
}


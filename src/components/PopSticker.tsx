"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface PopStickerProps {
  children: ReactNode;
  label: string;
  restRotate?: number;
  className?: string;
}

export function PopSticker({
  children,
  label,
  restRotate = 0,
  className = "",
}: PopStickerProps) {
  const [popKey, setPopKey] = useState(0);
  const reducedMotion = useReducedMotion();

  function triggerPop() {
    setPopKey((prev) => prev + 1);
  }

  return (
    <motion.button
      type="button"
      onClick={triggerPop}
      aria-label={`Play ${label} sticker pop`}
      title={`Click to pop ${label}`}
      style={{ rotate: restRotate }}
      whileHover={reducedMotion ? undefined : { scale: 1.07, rotate: restRotate + (restRotate >= 0 ? 4 : -4) }}
      whileTap={reducedMotion ? undefined : { scale: 0.94 }}
      transition={{ type: "spring", stiffness: 420, damping: 22 }}
      className={`cursor-pointer rounded-2xl bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-as-brand-cobalt ${className}`}
    >
      <motion.span
        key={popKey}
        initial={
          popKey > 0 && !reducedMotion
            ? { scale: 1.18, rotate: restRotate >= 0 ? -9 : 9 }
            : false
        }
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 18 }}
        className="block"
      >
        {children}
      </motion.span>
    </motion.button>
  );
}


"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

interface CopyButtonProps {
  text: string;
  label: string;
  copiedLabel?: string;
  variant?: "primary" | "secondary" | "brand";
  className?: string;
}

export function CopyButton({
  text,
  label,
  copiedLabel = "Copied",
  variant = "secondary",
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard is restricted
    }
  }

  const baseStyles = copied
    ? "bg-emerald-600 text-white border-emerald-500/80"
    : variant === "brand"
      ? "bg-as-brand-red text-as-brand-red-fg border-transparent hover:bg-as-brand-red-hover"
      : variant === "primary"
        ? "bg-as-accent text-as-accent-text border-transparent hover:brightness-110"
        : "bg-as-surface text-as-text-strong border-as-line";

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={`inline-flex h-8.5 items-center justify-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt cursor-pointer ${baseStyles} ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "check" : "copy"}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.6, opacity: 0 }}
          transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block font-mono text-xs"
          aria-hidden="true"
        >
          {copied ? "✓" : "⧉"}
        </motion.span>
      </AnimatePresence>
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}


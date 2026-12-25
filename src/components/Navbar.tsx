"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "/stickers", label: "Stickers", external: false },
  { href: "/#sponsor", label: "Sponsors", external: false },
  { href: "/#faq", label: "FAQ", external: false },
  { href: "https://github.com/holyarsenic/AniStix", label: "GitHub ↗", external: true },
];

export function Navbar() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <header className="pointer-events-none fixed top-0 inset-x-0 z-30 px-4 pt-3 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className="pointer-events-auto mx-auto flex h-13 max-w-4xl items-center justify-between gap-4 rounded-2xl border-2 border-as-ink bg-as-surface px-3.5 as-print-shadow-sm"
      >
        <Link
          href="/"
          className="group flex items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt"
        >
          <Image
            src="/icon.svg"
            alt="AniStix logo"
            width={26}
            height={26}
            className="size-6.5 rounded-md transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110 motion-reduce:transition-none"
          />
          <span className="text-sm font-black tracking-tight uppercase text-as-text-strong">
            AniStix
          </span>
        </Link>

        <nav
          aria-label="Primary"
          onMouseLeave={() => setHovered(null)}
          className="hidden items-center gap-1 rounded-xl bg-as-well p-1 text-xs font-semibold sm:flex"
        >
          {NAV_LINKS.map((link) => {
            const isHovered = hovered === link.label;
            const className = `relative isolate rounded-lg px-3 py-1.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-as-brand-cobalt ${
              isHovered ? "text-as-brand-cobalt-fg" : "text-as-text-strong"
            }`;

            const pill = isHovered && (
              <motion.span
                layoutId="nav-pill"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-lg bg-as-brand-cobalt"
              />
            );

            return link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHovered(link.label)}
                className={className}
              >
                {pill}
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                onMouseEnter={() => setHovered(link.label)}
                className={className}
              >
                {pill}
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/stickers"
            className="inline-flex h-8 items-center justify-center rounded-lg bg-as-brand-cobalt px-3 text-xs font-bold text-as-brand-cobalt-fg sm:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt"
          >
            Stickers
          </Link>
          <ThemeToggle />
        </div>
      </motion.div>
    </header>
  );
}

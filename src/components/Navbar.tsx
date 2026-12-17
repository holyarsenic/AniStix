"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { GardenAudioToggle } from "./GardenAudioToggle";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "/stickers", label: "Stickers", external: false },
  { href: "/#packs", label: "Packs", external: false },
  { href: "https://www.npmjs.com/package/anistix", label: "npm ↗", external: true },
];

/**
 * Minimalist editorial header matching the Day/Night Garden aesthetic.
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-as-line-faint bg-as-surface/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="size-9 shrink-0 overflow-hidden rounded-xl border border-as-line bg-as-accent shadow-xs transition-transform duration-150 group-hover:-rotate-6">
            <Image
              src="/icon.svg"
              alt="AniStix logo"
              height={36}
              width={36}
              className="size-full object-cover"
            />
          </div>
          <span className="text-base font-bold tracking-tight text-as-text-strong">
            AniStix
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm font-medium text-as-text md:flex"
        >
          {NAV_LINKS.map((link) =>
            link.external ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-as-accent"
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="transition-colors hover:text-as-accent"
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <GardenAudioToggle />
          <ThemeToggle />
          <Link
            href="/stickers"
            className="hidden h-9 items-center justify-center rounded-full bg-as-accent px-4.5 text-xs font-semibold text-as-accent-text shadow-xs transition-transform hover:scale-[1.02] hover:brightness-110 sm:inline-flex"
          >
            Explore Stickers
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex size-9 items-center justify-center rounded-xl border border-as-line bg-as-chrome/80 text-as-text-strong md:hidden cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-4 stroke-current fill-none"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-as-line-faint bg-as-surface px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) =>
              link.external ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-as-text hover:bg-as-well hover:text-as-accent"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-as-text hover:bg-as-well hover:text-as-accent"
                >
                  {link.label}
                </Link>
              )
            )}
            <Link
              href="/stickers"
              onClick={() => setMenuOpen(false)}
              className="mt-1 inline-flex h-9 items-center justify-center rounded-full bg-as-accent px-4 text-xs font-semibold text-as-accent-text"
            >
              Explore Stickers
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

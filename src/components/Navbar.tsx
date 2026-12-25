"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "/stickers", label: "Stickers", sectionId: null, external: false },
  { href: "/#sponsor", label: "Sponsors", sectionId: "sponsor", external: false },
  { href: "/#faq", label: "FAQ", sectionId: "faq", external: false },
  {
    href: "https://github.com/holyarsenic/AniStix",
    label: "GitHub ↗",
    sectionId: null,
    external: true,
  },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = ["sponsor", "faq"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        } else if (window.scrollY < 400) {
          setActiveSection(null);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  function isLinkActive(link: (typeof NAV_LINKS)[number]): boolean {
    if (link.external) return false;
    if (link.href === "/stickers") return pathname.startsWith("/stickers");
    if (pathname === "/" && link.sectionId) return activeSection === link.sectionId;
    return false;
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30 px-4 pt-3 sm:px-6">
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className={`pointer-events-auto mx-auto flex h-13.5 max-w-5xl items-center justify-between gap-4 rounded-2xl border px-4 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-200 sm:px-5 ${
          scrolled
            ? "border-as-ink/30 bg-as-surface/92 shadow-[0_8px_28px_-12px_rgba(0,0,0,0.45)] in-[.dark]:border-white/25 in-[.dark]:bg-[#0b0b0f]/92"
            : "border-as-line bg-as-surface/82 in-[.dark]:border-white/18 in-[.dark]:bg-[#0b0b0f]/78"
        }`}
      >
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt"
        >
          <Image
            src="/icon.svg"
            alt="AniStix logo"
            width={26}
            height={26}
            className="size-6.5 rounded-md transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110 motion-reduce:transition-none"
          />
          <span className="text-sm font-black uppercase tracking-tight text-as-text-strong">
            AniStix
          </span>
        </Link>

        <nav
          aria-label="Primary"
          onMouseLeave={() => setHovered(null)}
          className="hidden items-center gap-1.5 text-[13px] font-semibold sm:flex md:gap-3"
        >
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link);
            const isHovered = hovered === link.label;
            const showIndicator = active || (isHovered && !NAV_LINKS.some(isLinkActive));

            const className = `relative px-3 py-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt rounded-md ${
              active || isHovered
                ? "text-as-text-strong"
                : "text-as-text hover:text-as-text-strong"
            }`;

            const underline = (
              <>
                {showIndicator && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 460, damping: 34 }}
                    className="pointer-events-none absolute inset-x-2.5 bottom-0.5 h-[2px] rounded-full bg-as-brand-red"
                  />
                )}
                {!showIndicator && isHovered && (
                  <motion.span
                    initial={{ opacity: 0, scaleX: 0.6 }}
                    animate={{ opacity: 0.55, scaleX: 1 }}
                    transition={{ duration: 0.14 }}
                    className="pointer-events-none absolute inset-x-2.5 bottom-0.5 h-[2px] rounded-full bg-as-text-faint"
                  />
                )}
              </>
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
                {link.label}
                {underline}
              </a>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active ? (link.sectionId ? "location" : "page") : undefined}
                onMouseEnter={() => setHovered(link.label)}
                className={className}
              >
                {link.label}
                {underline}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            href="/stickers"
            className="inline-flex h-8 items-center justify-center rounded-lg border border-as-line bg-as-well px-3 text-xs font-bold text-as-text-strong transition-colors duration-150 hover:border-as-brand-red hover:text-as-text-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt sm:hidden"
          >
            Stickers
          </Link>
          <ThemeToggle />
        </div>
      </motion.div>
    </header>
  );
}

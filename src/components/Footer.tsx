import Image from "next/image";
import Link from "next/link";
import { Package } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-10 mt-auto w-full bg-as-canvas">
      {/* Original signature red & blue flame illustration with soft bottom seam blend */}
      <div className="relative w-full overflow-hidden">
        {/* Subtle ambient red/blue atmospheric glow behind flames in dark mode */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-24 opacity-0 in-[.dark]:opacity-100"
        >
          <div className="absolute left-[18%] bottom-0 h-24 w-64 rounded-full bg-as-brand-cobalt/25 blur-[70px]" />
          <div className="absolute left-[46%] bottom-0 h-24 w-72 rounded-full bg-as-brand-red/25 blur-[75px]" />
          <div className="absolute right-[16%] bottom-0 h-24 w-64 rounded-full bg-as-brand-red/22 blur-[70px]" />
        </div>

        <div className="relative z-10 aspect-[2172/276] w-full overflow-hidden">
          <Image
            src="/footer-anistix-fire.webp"
            alt="AniStix flames"
            width={2172}
            height={358}
            unoptimized
            className="block h-full w-full select-none object-cover object-top"
          />
          {/* Melts the bottom cut edge smoothly into the deep ink footer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-as-footer-bg via-as-footer-bg/35 to-transparent sm:h-9"
          />
        </div>
      </div>

      {/* High-contrast deep ink footer body */}
      <div className="relative z-10 -mt-px w-full overflow-hidden bg-as-footer-bg text-as-footer-fg">
        {/* Subtle bottom corner red & blue ambient glows framing the giant wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <div className="absolute -bottom-16 -left-16 h-52 w-72 rounded-full bg-as-brand-red/24 blur-[90px]" />
          <div className="absolute -bottom-16 -right-16 h-52 w-72 rounded-full bg-as-brand-cobalt/26 blur-[90px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-6 pt-9 pb-2 sm:px-8 sm:pt-11">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:items-start">
            {/* Navigation Column */}
            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.16em] text-as-footer-fg">
                Navigation
              </h3>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-as-footer-muted sm:flex-col sm:gap-y-2.5">
                <li>
                  <Link
                    href="/stickers"
                    className="rounded-sm transition-colors duration-150 hover:text-as-footer-fg hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-footer-fg"
                  >
                    Stickers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#sponsor"
                    className="rounded-sm transition-colors duration-150 hover:text-as-footer-fg hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-footer-fg"
                  >
                    Sponsors
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#faq"
                    className="rounded-sm transition-colors duration-150 hover:text-as-footer-fg hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-footer-fg"
                  >
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            {/* Center CTA Column */}
            <div className="flex flex-col items-start sm:items-center sm:text-center">
              <h3 className="text-xs font-black uppercase tracking-[0.16em] text-as-footer-fg">
                Say Hi!
              </h3>
              <p className="mt-2 text-xs font-medium leading-relaxed text-as-footer-muted">
                Want to sponsor or collaborate?
              </p>
              <a
                href="https://x.com/holyarsenic"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 inline-flex h-9 items-center justify-center rounded-full bg-as-footer-btn-bg px-6 text-xs font-black uppercase tracking-wider text-as-footer-btn-fg transition-[transform,box-shadow] duration-150 hover:-translate-y-px hover:shadow-[0_0_20px_-6px_rgba(255,255,255,0.65)] active:translate-y-0 active:scale-97 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-footer-fg motion-reduce:transition-none"
              >
                Reach Out
              </a>
            </div>

            {/* Social Icons & Copyright Column */}
            <div className="flex flex-col items-start sm:items-end sm:text-right">
              <div className="flex items-center gap-2.5">
                <a
                  href="https://x.com/holyarsenic"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X / Twitter"
                  className="inline-flex size-8.5 items-center justify-center rounded-full bg-as-footer-btn-bg text-as-footer-btn-fg transition-[transform,box-shadow] duration-150 hover:-translate-y-px hover:scale-105 hover:shadow-[0_0_16px_-4px_rgba(255,255,255,0.55)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-footer-fg motion-reduce:transition-none"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-4 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href="https://github.com/holyarsenic/AniStix"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex size-8.5 items-center justify-center rounded-full bg-as-footer-btn-bg text-as-footer-btn-fg transition-[transform,box-shadow] duration-150 hover:-translate-y-px hover:scale-105 hover:shadow-[0_0_16px_-4px_rgba(255,255,255,0.55)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-footer-fg motion-reduce:transition-none"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="size-4 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                </a>
                <a
                  href="https://www.npmjs.com/package/anistix"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="npm"
                  className="inline-flex size-8.5 items-center justify-center rounded-full bg-as-footer-btn-bg text-as-footer-btn-fg transition-[transform,box-shadow] duration-150 hover:-translate-y-px hover:scale-105 hover:shadow-[0_0_16px_-4px_rgba(255,255,255,0.55)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-footer-fg motion-reduce:transition-none"
                >
                  <Package className="size-4" aria-hidden="true" />
                </a>
              </div>
              <div className="mt-3.5 text-xs font-medium text-as-footer-muted">
                &copy; 2026 AniStix · MIT License
              </div>
            </div>
          </div>

          {/* Monumental high-contrast bottom wordmark */}
          <div
            aria-hidden="true"
            className="mt-6 overflow-hidden text-center font-black uppercase leading-[0.8] tracking-[-0.04em] text-as-footer-wordmark select-none text-[16vw] sm:mt-7 sm:text-[11vw] lg:text-[152px]"
          >
            ANISTIX
          </div>
        </div>
      </div>
    </footer>
  );
}

import Image from "next/image";
import {
  Buffering,
  CinderEdge,
  GitBotLove,
  GitBotWave,
  Nah,
  NahLarp,
  NoodlePanic,
  StrawHat,
  ZombieSnarl,
} from "anistix";
import { CopyButton } from "@/components/CopyButton";
import { Navbar } from "@/components/Navbar";
import { StickerWorkbench } from "@/components/StickerWorkbench";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-as-canvas as-halftone">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 h-44 w-[220vmax] -translate-x-1/2 -translate-y-1/2 -rotate-[atan2(100vh,100vw)] border-t-4 border-t-[#dc2626] border-b-4 border-b-[#2563eb] bg-[#09090b] in-[.dark]:bg-[#141418]" />
      </div>

      <Navbar />

      <main className="relative z-10 flex-1">
        <section className="relative overflow-hidden border-b border-as-line">
          <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 pt-24 pb-14 text-center sm:px-6 sm:pt-28 sm:pb-16">
            <div className="as-animate-in relative w-full max-w-4xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-2 -top-6 z-10 -rotate-12 scale-75 sm:left-4 sm:-top-6 sm:scale-90 md:scale-100"
              >
                <NahLarp size={104} />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-4 z-10 rotate-12 scale-75 sm:right-6 sm:-top-5 sm:scale-90 md:scale-100"
              >
                <Buffering size={100} />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-2 -bottom-5 z-10 -rotate-6 scale-75 sm:right-10 sm:-bottom-6 sm:scale-90 md:scale-100"
              >
                <NoodlePanic size={100} />
              </div>
              <Image
                src="/hero-anistix-sticker.webp"
                alt="AniStix — Anime stickers for React UI"
                width={1829}
                height={860}
                preload
                unoptimized
                className="relative h-auto w-full object-contain"
              />
            </div>

            <p className="as-animate-in mt-5 max-w-xl text-sm text-white mix-blend-difference sm:text-base">
              62 expressive anime, streetwear, ronin, dev &amp; punchline stickers for React &amp; Next.js. Preview, customize, and copy TSX or SVG in one click.
            </p>

            <div className="as-animate-in mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#workbench"
                className="inline-flex h-10 items-center justify-center rounded-lg bg-as-accent px-5 text-xs font-bold uppercase tracking-wider text-as-accent-text transition-transform duration-150 hover:-translate-y-0.5"
              >
                Browse 62 Stickers
              </a>
              <CopyButton
                text="pnpm add anistix"
                label="pnpm add anistix"
                className="h-10 rounded-lg px-4 font-mono transition-transform duration-150 hover:-translate-y-0.5"
              />
            </div>
          </div>
        </section>

        <StickerWorkbench />
      </main>

      <footer className="relative z-10 mt-auto px-4 pb-4 pt-8 sm:px-6">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-as-line bg-as-surface/95 shadow-sm backdrop-blur-md">
          <div className="h-1 w-full bg-gradient-to-r from-[#dc2626] via-[#09090b] to-[#2563eb]" />
          <div className="px-5 py-7 sm:px-6">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              <div>
                <div className="flex items-center gap-3">
                  <GitBotWave size={44} aria-hidden />
                  <div>
                    <div className="text-base font-black tracking-tight uppercase text-as-text-strong">
                      AniStix
                    </div>
                    <div className="font-mono text-xs text-as-text-faint">
                      v0.1.0 · MIT License
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-as-text">
                  Open-source, tree-shakeable ESM anime sticker library for React &ge;18 and Next.js. 62 stickers across 7 packs.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <ZombieSnarl size={38} aria-hidden />
                  <CinderEdge size={38} aria-hidden />
                  <Nah size={38} aria-hidden />
                  <StrawHat size={38} aria-hidden />
                  <GitBotLove size={38} aria-hidden />
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-as-text-strong">
                  Sticker Packs
                </h3>
                <ul className="mt-3 space-y-1.5 text-xs text-as-text">
                  <li>Ronin Warriors (14)</li>
                  <li>Halftone Pop (13)</li>
                  <li>Streetwear (13)</li>
                  <li>Dev &amp; Coding (8)</li>
                  <li>Quotes &amp; Memes (7)</li>
                  <li>Badges &amp; Props (4) · Git Bot (3)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-as-text-strong">
                  Links &amp; Authors
                </h3>
                <ul className="mt-3 space-y-1.5 text-xs text-as-text">
                  <li>
                    <a
                      href="https://www.npmjs.com/package/anistix"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-as-text-strong hover:underline"
                    >
                      npm: anistix
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/holyarsenic/AniStix"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-as-text-strong hover:underline"
                    >
                      GitHub: holyarsenic/AniStix
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/holyarsenic/AniStix/issues"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-as-text-strong hover:underline"
                    >
                      Report an Issue
                    </a>
                  </li>
                  <li className="pt-1 text-as-text-faint">
                    Maintainers: Rohan Kamat &amp; Ayush Soni
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

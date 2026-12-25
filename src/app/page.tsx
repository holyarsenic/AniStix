import { ArrowRight } from "lucide-react";
import {
  AshenVow,
  GitBotWave,
  Jinx,
  PixelPop,
} from "anistix";
import { FaqSection } from "@/components/FaqSection";
import { HeroStage } from "@/components/HeroStage";
import { MiniStickerSheet } from "@/components/MiniStickerSheet";
import { PopSticker } from "@/components/PopSticker";
import { SponsorSlots } from "@/components/SponsorSlots";

const FAQS = [
  {
    q: "How do I install and use AniStix in React or Next.js?",
    a: 'Install the package with pnpm add anistix (or npm i anistix), then import any sticker by name such as import { Jinx } from "anistix". It supports React 18+ and Next.js App Router with tree-shakeable ESM exports.',
  },
  {
    q: "Can I customize sticker size and animation speed?",
    a: "Yes. Pass size (in pixels) and className to any sticker component, or use the interactive preview on the Stickers page to tweak size, stage background, and CSS animation speed.",
  },
  {
    q: "Can I copy TSX or download raw SVG files?",
    a: "Every sticker card on the Stickers page lets you copy a ready-to-use TSX snippet in one click. Vector stickers also support direct .svg file download.",
  },
  {
    q: "Is AniStix free for personal and commercial projects?",
    a: "Yes. AniStix is open-source under the MIT License and free to use in personal, open-source, and commercial React applications.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero with staggered slap entrance, scroll parallax & clickable Peel/Pop stickers */}
      <HeroStage />

      {/* Interactive Mini Sticker Cutting-Mat Sheet */}
      <div className="border-t border-as-line-faint bg-as-canvas">
        <MiniStickerSheet />
      </div>

      {/* Editorial 3-Step Integration Band */}
      <section className="relative overflow-hidden border-t border-as-line-faint bg-as-canvas text-as-text-strong as-halftone">
        {/* Subtle red & electric-blue ambient side lighting mirroring hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <div className="absolute -left-24 top-1/2 h-64 w-72 -translate-y-1/2 rounded-full bg-as-brand-red/14 blur-[95px] in-[.dark]:bg-as-brand-red/22" />
          <div className="absolute -right-24 top-1/2 h-64 w-72 -translate-y-1/2 rounded-full bg-as-brand-cobalt/14 blur-[95px] in-[.dark]:bg-as-brand-cobalt/24" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-22">
          <div className="hidden lg:block">
            <div className="absolute left-0 top-10 z-10">
              <div className="as-float" style={{ animationDelay: "0.2s" }}>
                <PopSticker label="Ashen Vow" restRotate={-10}>
                  <AshenVow size={112} />
                </PopSticker>
              </div>
            </div>
            <div className="absolute right-0 top-8 z-10">
              <div className="as-float" style={{ animationDelay: "1.1s" }}>
                <PopSticker label="Jinx" restRotate={10}>
                  <Jinx size={116} />
                </PopSticker>
              </div>
            </div>
            <div className="absolute bottom-8 left-10 z-10">
              <div className="as-float" style={{ animationDelay: "0.6s" }}>
                <PopSticker label="Git Bot Wave" restRotate={6}>
                  <GitBotWave size={96} />
                </PopSticker>
              </div>
            </div>
            <div className="absolute bottom-8 right-10 z-10">
              <div className="as-float" style={{ animationDelay: "1.5s" }}>
                <PopSticker label="Pixel Pop" restRotate={-6}>
                  <PixelPop size={96} />
                </PopSticker>
              </div>
            </div>
          </div>

          <div className="relative z-10 mx-auto max-w-2xl text-center lg:max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-as-text-faint">
              7 Curated Packs · Tree-Shakeable ESM
            </p>
            <h2 className="mt-3 text-balance text-3xl font-black uppercase leading-[0.98] tracking-tight text-as-text-strong sm:text-5xl">
              Drop Anime Stickers Into React
            </h2>

            {/* Minimal animated red-to-blue energy divider */}
            <div
              aria-hidden="true"
              className="as-energy-line mx-auto mt-5 h-[2px] w-44 rounded-full sm:w-56"
            />

            <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-as-text sm:text-[15px]">
              No bloated icon packs or messy SVG setup. Import any of 62 expressive ronin, halftone, streetwear, and dev stickers directly as a React component.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-as-line pt-6 text-left font-mono text-xs sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-as-line-faint">
              <div className="sm:pr-6">
                <span className="font-black tracking-wider text-as-brand-cobalt">
                  01. INSTALL
                </span>
                <p className="mt-2 text-as-text-strong">pnpm add anistix</p>
              </div>
              <div className="sm:px-6">
                <span className="font-black tracking-wider text-as-brand-cobalt">
                  02. IMPORT
                </span>
                <p className="mt-2 text-as-text-strong">{`import { Jinx } from "anistix"`}</p>
              </div>
              <div className="sm:pl-6">
                <span className="font-black tracking-wider text-as-brand-cobalt">
                  03. SHIP
                </span>
                <p className="mt-2 text-as-text-strong">
                  Copy TSX or download SVG
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sponsors Section — Option A Charcoal Collector Tickets */}
      <section
        id="sponsor"
        className="w-full bg-as-canvas as-halftone px-4 py-12 sm:px-6 sm:py-16"
      >
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-as-line bg-as-surface px-6 py-9 shadow-[0_14px_38px_-18px_rgba(11,11,13,0.18)] in-[.dark]:border-white/14 in-[.dark]:bg-[#0e0e14] in-[.dark]:shadow-[0_20px_48px_-24px_rgba(0,0,0,0.85)] sm:px-10 sm:py-11">
          {/* Crisp red → electric-blue hairline rim across top edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] bg-gradient-to-r from-as-brand-red via-as-brand-red/75 to-as-brand-cobalt"
          />

          {/* Header Row */}
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-as-text-faint">
                <span
                  aria-hidden="true"
                  className="inline-block size-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.65)]"
                />
                <span>3 Spots Open · Community Backed</span>
              </div>
              <h2 className="mt-2.5 text-3xl font-black uppercase leading-none tracking-tight text-as-text-strong sm:text-4xl">
                Sponsors
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-as-text">
                Back open-source anime stickers for React &amp; Next.js developers.
              </p>
            </div>

            <a
              href="https://x.com/holyarsenic"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-full border border-as-brand-red/75 bg-as-brand-red px-5 text-xs font-black uppercase tracking-wider text-as-brand-red-fg transition-[background-color,box-shadow,transform] duration-150 hover:-translate-y-px hover:bg-as-brand-red-hover hover:shadow-[0_0_22px_-4px_rgba(220,38,38,0.65)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt sm:self-auto motion-reduce:transition-none"
            >
              <span>Become a Sponsor</span>
              <ArrowRight
                className="size-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* 3 Interactive 3D-Tilt Collector-Ticket Sponsor Cards */}
          <SponsorSlots />
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative bg-as-canvas text-as-text-strong as-halftone">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-18">
          <div className="mb-8 flex items-center justify-center gap-3 sm:gap-4">
            <svg
              aria-hidden="true"
              viewBox="0 0 28 20"
              className="h-4 w-6 shrink-0 text-as-brand-red"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            >
              <path d="M4 4l10 12" />
              <path d="M16 2l8 12" />
            </svg>
            <h2 className="text-balance text-center text-3xl font-black uppercase tracking-tight text-as-text-strong sm:text-4xl">
              Common Questions
            </h2>
            <svg
              aria-hidden="true"
              viewBox="0 0 28 20"
              className="h-4 w-6 shrink-0 text-as-brand-cobalt"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            >
              <path d="M24 4L14 16" />
              <path d="M12 2L4 14" />
            </svg>
          </div>

          <FaqSection items={FAQS} />
        </div>
      </section>
    </div>
  );
}

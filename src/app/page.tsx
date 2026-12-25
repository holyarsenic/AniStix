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

      {/* Sponsors Section — Dark Navy with Electric-Blue Identity */}
      <section id="sponsor" className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="relative overflow-hidden rounded-2xl border border-blue-500/55 bg-gradient-to-br from-[#071022] via-[#0c1b3a] to-[#081226] px-6 py-10 text-white shadow-[0_0_40px_-16px_rgba(37,99,235,0.55)] sm:px-10 sm:py-12">
          {/* Subtle top electric-blue rim highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/80 to-transparent"
          />

          {/* Subtle atmospheric Mount Fuji & pagoda silhouette */}
          <svg
            aria-hidden="true"
            viewBox="0 0 480 200"
            className="pointer-events-none absolute right-0 top-0 h-full w-auto max-w-[65%] opacity-25"
            fill="none"
          >
            <path
              d="M120 200 L248 48 Q264 34 280 48 L410 200 Z"
              fill="#1d4ed8"
              fillOpacity="0.45"
            />
            <path
              d="M225 76 L248 48 Q264 34 280 48 L302 76 L284 70 L272 82 L262 68 L248 80 L238 69 Z"
              fill="#93c5fd"
              fillOpacity="0.35"
            />
            <path
              d="M0 200 Q110 142 220 176 Q335 128 480 182 L480 200 Z"
              fill="#0f2554"
              fillOpacity="0.8"
            />
            {/* Minimal pagoda silhouette */}
            <g fill="#09152f" fillOpacity="0.9">
              <rect x="332" y="138" width="28" height="36" />
              <path d="M318 140 L346 128 L374 140 Z" />
              <rect x="336" y="114" width="20" height="16" />
              <path d="M324 116 L346 106 L368 116 Z" />
              <rect x="344" y="92" width="4" height="16" />
            </g>
          </svg>

          <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-blue-200/85">
                Open Slots · Community Backed
              </span>
              <h2 className="mt-2 text-3xl font-black uppercase leading-none tracking-tight text-white sm:text-4xl">
                Sponsors
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-blue-100/80">
                Put your product or dev tool in front of React &amp; Next.js developers. Three featured homepage spots are currently open.
              </p>
            </div>

            <a
              href="https://x.com/holyarsenic"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-blue-300/60 bg-[#09152f]/80 px-5 text-xs font-black uppercase tracking-wider text-white backdrop-blur-sm transition-[background-color,border-color,box-shadow,transform] duration-150 hover:-translate-y-px hover:border-blue-300 hover:bg-blue-500/25 hover:shadow-[0_0_20px_-4px_rgba(59,130,246,0.65)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 motion-reduce:transition-none"
            >
              𝕏 Contact on X
            </a>
          </div>

          <div className="relative z-10 mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((slot) => (
              <a
                key={slot}
                href="https://x.com/holyarsenic"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-24 items-center justify-center gap-3.5 rounded-xl border border-dashed border-blue-400/50 bg-[#071022]/65 px-5 text-white backdrop-blur-sm transition-[background-color,border-color,box-shadow,transform] duration-180 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-[#0d1d3d]/80 hover:shadow-[0_0_24px_-8px_rgba(59,130,246,0.6)] active:translate-y-0 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 motion-reduce:transition-none"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-dashed border-blue-300/70 font-mono text-base font-bold text-blue-200 transition-[transform,border-color,color] duration-150 group-hover:scale-110 group-hover:border-blue-200 group-hover:text-white motion-reduce:transition-none">
                  +
                </span>
                <div className="text-left">
                  <span className="block font-mono text-xs font-bold uppercase tracking-wider text-white">
                    Your Logo
                  </span>
                  <span className="block text-[11px] text-blue-200/80">
                    Slot 0{slot} · Open
                  </span>
                </div>
              </a>
            ))}
          </div>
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

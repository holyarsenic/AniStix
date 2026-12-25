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
      <section className="relative overflow-hidden border-t border-as-line-faint bg-as-canvas text-as-text-strong">
        <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-18">
          <div className="hidden lg:block">
            <div className="absolute -left-2 top-8 z-10">
              <PopSticker label="Ashen Vow" restRotate={-12}>
                <AshenVow size={116} />
              </PopSticker>
            </div>
            <div className="absolute right-0 top-6 z-10">
              <PopSticker label="Jinx" restRotate={12}>
                <Jinx size={120} />
              </PopSticker>
            </div>
            <div className="absolute bottom-6 left-8 z-10">
              <PopSticker label="Git Bot Wave" restRotate={6}>
                <GitBotWave size={100} />
              </PopSticker>
            </div>
            <div className="absolute bottom-6 right-8 z-10">
              <PopSticker label="Pixel Pop" restRotate={-6}>
                <PixelPop size={100} />
              </PopSticker>
            </div>
          </div>

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-as-text-faint">
              7 Curated Packs · Tree-Shakeable ESM
            </p>
            <h2 className="mt-3 text-balance text-3xl font-black uppercase leading-[0.96] tracking-tight text-as-text-strong sm:text-5xl">
              Drop Anime Stickers Into React
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-as-text">
              No bloated icon packs or messy SVG setup. Import any of 62 expressive ronin, halftone, streetwear, and dev stickers directly as a React component.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-as-line pt-6 text-left font-mono text-xs sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-as-line-faint">
              <div className="sm:pr-6">
                <span className="font-black text-as-brand-cobalt">01. INSTALL</span>
                <p className="mt-1.5 text-as-text">pnpm add anistix</p>
              </div>
              <div className="sm:px-6">
                <span className="font-black text-as-brand-cobalt">02. IMPORT</span>
                <p className="mt-1.5 text-as-text">{`import { Jinx } from "anistix"`}</p>
              </div>
              <div className="sm:pl-6">
                <span className="font-black text-as-brand-cobalt">03. SHIP</span>
                <p className="mt-1.5 text-as-text">Copy TSX or download SVG</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Sponsors Band */}
      <section id="sponsor" className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
        <div className="rounded-2xl border-2 border-as-ink bg-as-brand-cobalt px-6 py-10 text-as-brand-cobalt-fg as-print-shadow sm:px-10 sm:py-12">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-as-brand-cobalt-muted">
                Open Slots · Community Backed
              </span>
              <h2 className="mt-1.5 text-3xl font-black uppercase leading-none tracking-tight text-as-brand-cobalt-fg sm:text-4xl">
                Sponsors
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-as-brand-cobalt-muted">
                Put your product or dev tool in front of React &amp; Next.js developers. Three featured homepage spots are currently open.
              </p>
            </div>
            <a
              href="https://x.com/holyarsenic"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-xl border-2 border-as-footer-bg bg-as-footer-btn-bg px-5 text-xs font-black uppercase tracking-wider text-as-footer-btn-fg transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
            >
              𝕏 Contact on X
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[1, 2, 3].map((slot) => (
              <a
                key={slot}
                href="https://x.com/holyarsenic"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-24 items-center justify-center gap-3 rounded-xl border-2 border-dotted border-as-brand-cobalt-fg/90 px-4 text-as-brand-cobalt-fg transition-transform duration-150 hover:-rotate-1 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-dotted border-as-brand-cobalt-fg font-mono text-lg font-bold transition-transform duration-150 group-hover:scale-110">
                  +
                </span>
                <div className="text-left">
                  <span className="block font-mono text-xs font-bold uppercase tracking-wider">
                    Your Logo
                  </span>
                  <span className="block text-[11px] text-as-brand-cobalt-muted">
                    Slot 0{slot} · Open
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="relative bg-as-canvas text-as-text-strong">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
          <h2 className="mb-8 text-balance text-center text-3xl font-black uppercase tracking-tight text-as-text-strong sm:text-4xl">
            Common Questions
          </h2>

          <FaqSection items={FAQS} />
        </div>
      </section>
    </div>
  );
}

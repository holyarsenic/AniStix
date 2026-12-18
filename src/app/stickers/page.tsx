import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { StickerWorkbench } from "@/components/StickerWorkbench";

export const metadata: Metadata = {
  title: "Sticker Library & Workbench — AniStix",
  description:
    "Browse all 62 animated React and SVG anime stickers by pack, customize size and speed, copy TSX, or download sanitized SVGs.",
};

function WorkbenchFallback() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="h-10 w-80 animate-pulse rounded-full bg-as-chrome" />
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-12">
        <div className="col-span-full grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-7">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-56 animate-pulse rounded-2xl border border-as-line bg-as-surface"
            />
          ))}
        </div>
        <div className="col-span-full h-96 animate-pulse rounded-2xl border border-as-line bg-as-surface lg:col-span-5" />
      </div>
    </div>
  );
}

export default function StickersPage() {
  return (
    <div className="min-h-full flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="as-paper-canvas border-b border-as-line-faint">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 sm:flex-row sm:items-end sm:justify-between sm:px-6">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-as-text-faint transition-colors hover:text-as-accent"
              >
                <span aria-hidden="true">←</span>
                <span>Back to Home</span>
              </Link>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-as-text-strong sm:text-4xl">
                Sticker{" "}
                <span className="font-serif font-normal italic">Workbench</span>
              </h1>
              <p className="mt-1.5 max-w-xl text-sm text-as-text">
                Search all 62 animated characters, switch stage grounds, tweak size and playback speed, then copy TSX or download clean SVGs.
              </p>
            </div>
            <div className="font-mono text-xs text-as-text-faint">
              pnpm add anistix
            </div>
          </div>
        </section>

        <Suspense fallback={<WorkbenchFallback />}>
          <StickerWorkbench />
        </Suspense>
      </main>

      <footer className="border-t border-as-line-faint bg-as-surface py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-as-text-faint sm:flex-row sm:px-6">
          <span className="font-mono">ANISTIX // Open-Source Sticker Library</span>
          <span>MIT License</span>
        </div>
      </footer>
    </div>
  );
}


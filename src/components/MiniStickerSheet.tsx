"use client";

import { useState, type ComponentType } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  AshenVow,
  BestLife,
  Buffering,
  CaughtABug,
  FinallyFixed,
  GitBotError,
  GitBotLove,
  GitBotWave,
  Huh,
  Jinx,
  Kiri,
  NahLarp,
  Nightblade,
  NoodlePanic,
  PixelPop,
  Ryujin,
  type StickerProps,
} from "anistix";
import { CopyButton } from "./CopyButton";

type SheetPack = "featured" | "dev" | "ronin" | "quotes" | "git-bot";
type SheetGround = "paper" | "studio";

interface SheetSticker {
  id: string;
  name: string;
  componentName: string;
  component: ComponentType<StickerProps>;
}

const SHEET_PACKS: ReadonlyArray<{
  id: SheetPack;
  label: string;
  count: number;
  items: readonly SheetSticker[];
}> = [
  {
    id: "featured",
    label: "Featured",
    count: 62,
    items: [
      { id: "jinx", name: "Jinx", componentName: "Jinx", component: Jinx },
      { id: "kiri", name: "Kiri", componentName: "Kiri", component: Kiri },
      { id: "gitbot-wave", name: "Git Bot Wave", componentName: "GitBotWave", component: GitBotWave },
      { id: "nah-larp", name: "Nah, I'd LARP", componentName: "NahLarp", component: NahLarp },
    ],
  },
  {
    id: "dev",
    label: "Dev & Coding",
    count: 8,
    items: [
      { id: "buffering", name: "Buffering", componentName: "Buffering", component: Buffering },
      { id: "caught-a-bug", name: "Caught a Bug", componentName: "CaughtABug", component: CaughtABug },
      { id: "finally-fixed", name: "Finally Fixed", componentName: "FinallyFixed", component: FinallyFixed },
      { id: "noodle-panic", name: "Noodle Panic", componentName: "NoodlePanic", component: NoodlePanic },
    ],
  },
  {
    id: "ronin",
    label: "Ronin",
    count: 14,
    items: [
      { id: "ashen-vow", name: "Ashen Vow", componentName: "AshenVow", component: AshenVow },
      { id: "nightblade", name: "Nightblade", componentName: "Nightblade", component: Nightblade },
      { id: "ryujin", name: "Ryujin", componentName: "Ryujin", component: Ryujin },
      { id: "kiri", name: "Kiri", componentName: "Kiri", component: Kiri },
    ],
  },
  {
    id: "quotes",
    label: "Quotes",
    count: 7,
    items: [
      { id: "nah-larp", name: "Nah, I'd LARP", componentName: "NahLarp", component: NahLarp },
      { id: "huh", name: "HUH?", componentName: "Huh", component: Huh },
      { id: "best-life", name: "Best Life", componentName: "BestLife", component: BestLife },
      { id: "pixel-pop", name: "Pixel Pop", componentName: "PixelPop", component: PixelPop },
    ],
  },
  {
    id: "git-bot",
    label: "Git Bot",
    count: 3,
    items: [
      { id: "gitbot-wave", name: "Git Bot Wave", componentName: "GitBotWave", component: GitBotWave },
      { id: "gitbot-love", name: "Git Bot Love", componentName: "GitBotLove", component: GitBotLove },
      { id: "gitbot-error", name: "Git Bot Error", componentName: "GitBotError", component: GitBotError },
      { id: "finally-fixed", name: "Finally Fixed", componentName: "FinallyFixed", component: FinallyFixed },
    ],
  },
];

export function MiniStickerSheet() {
  const [activePackId, setActivePackId] = useState<SheetPack>("featured");
  const [ground, setGround] = useState<SheetGround>("paper");
  const [selectedId, setSelectedId] = useState<string>(SHEET_PACKS[0].items[0].id);

  const activePack =
    SHEET_PACKS.find((pack) => pack.id === activePackId) ?? SHEET_PACKS[0];
  const activeSticker =
    activePack.items.find((item) => item.id === selectedId) ??
    activePack.items[0];

  function handlePackChange(packId: SheetPack) {
    setActivePackId(packId);
    const nextPack = SHEET_PACKS.find((pack) => pack.id === packId);
    if (nextPack && !nextPack.items.some((item) => item.id === selectedId)) {
      setSelectedId(nextPack.items[0].id);
    }
  }

  const tsxSnippet = `import { ${activeSticker.componentName} } from "anistix";\n\n<${activeSticker.componentName} size={120} />`;
  const oneLineSnippet = `import { ${activeSticker.componentName} } from "anistix"; <${activeSticker.componentName} size={120} />`;

  return (
    <section
      aria-label="Interactive sticker preview"
      className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-12"
    >
      <div className="overflow-hidden rounded-2xl border-2 border-as-ink bg-as-surface as-print-shadow">
        {/* Top Toolbar */}
        <div className="flex flex-col gap-3 border-b border-as-line-faint bg-as-surface px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Sticker pack preview"
            className="flex items-center gap-1 overflow-x-auto rounded-xl bg-as-well p-1"
          >
            {SHEET_PACKS.map((pack) => {
              const isActive = pack.id === activePackId;
              return (
                <button
                  key={pack.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handlePackChange(pack.id)}
                  className={`relative isolate inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-as-brand-cobalt cursor-pointer ${
                    isActive
                      ? "text-as-brand-cobalt-fg"
                      : "text-as-text-strong hover:bg-as-surface/70"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mini-sheet-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg bg-as-brand-cobalt"
                    />
                  )}
                  <span>{pack.label}</span>
                  <span
                    className={`font-mono text-[10px] ${
                      isActive ? "text-as-brand-cobalt-muted" : "text-as-text-faint"
                    }`}
                  >
                    {pack.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex shrink-0 items-center gap-1 self-start rounded-xl bg-as-well p-1 sm:self-auto"
            role="group"
            aria-label="Preview surface"
          >
            {(["paper", "studio"] as const).map((mode) => {
              const active = ground === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setGround(mode)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold capitalize transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-as-brand-cobalt cursor-pointer ${
                    active
                      ? "bg-as-surface text-as-text-strong"
                      : "text-as-text-faint hover:text-as-text-strong"
                  }`}
                >
                  {mode}
                </button>
              );
            })}
          </div>
        </div>

        {/* Halftone Cutting-Mat Stage */}
        <div
          className={`as-halftone p-4 transition-colors duration-200 sm:p-6 ${
            ground === "paper" ? "as-ground-paper" : "as-ground-studio"
          }`}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activePack.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
            >
              {activePack.items.map((sticker) => {
                const Comp = sticker.component;
                const isSelected = sticker.id === activeSticker.id;
                return (
                  <button
                    key={`${activePack.id}-${sticker.id}`}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(sticker.id)}
                    className={`group flex flex-col items-center justify-between gap-2.5 rounded-xl border-2 bg-as-surface p-3.5 transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt cursor-pointer motion-reduce:transition-none ${
                      isSelected
                        ? "border-as-brand-cobalt ring-2 ring-as-brand-cobalt/30"
                        : "border-as-line-faint"
                    }`}
                  >
                    <div className="flex h-28 w-full items-center justify-center sm:h-32">
                      <div className="transition-transform duration-150 group-hover:scale-105 group-hover:-rotate-2 motion-reduce:transition-none">
                        <Comp size={108} aria-hidden />
                      </div>
                    </div>
                    <span className="max-w-full truncate font-mono text-xs font-bold text-as-text-strong">
                      {sticker.componentName}
                    </span>
                  </button>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Inline TSX Copy Bar */}
        <div className="flex flex-col gap-3 border-t-2 border-as-ink bg-as-footer-bg px-4 py-3 text-as-footer-fg sm:flex-row sm:items-center sm:justify-between">
          <code className="overflow-x-auto font-mono text-xs whitespace-nowrap text-as-footer-fg">
            {oneLineSnippet}
          </code>
          <div className="flex shrink-0 items-center gap-2">
            <CopyButton
              text={tsxSnippet}
              label="Copy TSX"
              copiedLabel="Copied!"
              variant="brand"
              className="h-8 rounded-lg px-3.5 text-xs font-black uppercase tracking-wider"
            />
            <Link
              href="/stickers"
              className="inline-flex h-8 items-center justify-center rounded-lg border border-as-footer-muted/30 px-3 text-xs font-semibold text-as-footer-fg transition-colors duration-150 hover:bg-as-footer-fg/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-footer-fg"
            >
              All 62 →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

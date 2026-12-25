"use client";

import { useState, type ComponentType, type MouseEvent } from "react";
import Link from "next/link";
import { Bot, Code2, Flame, Quote, Sparkles } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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
type BadgeKind = "featured" | "ronin" | "git-bot" | "quotes" | "dev";

interface SheetSticker {
  id: string;
  name: string;
  componentName: string;
  badge: BadgeKind;
  component: ComponentType<StickerProps>;
}

const BADGE_META: Record<
  BadgeKind,
  { label: string; icon: ComponentType<{ className?: string }>; lightClass: string; darkClass: string }
> = {
  featured: {
    label: "Featured",
    icon: Sparkles,
    lightClass: "bg-blue-50 text-blue-700 border-blue-200",
    darkClass: "in-[.dark]:bg-blue-500/15 in-[.dark]:text-blue-200 in-[.dark]:border-blue-400/30",
  },
  ronin: {
    label: "Ronin",
    icon: Flame,
    lightClass: "bg-red-50 text-red-700 border-red-200",
    darkClass: "in-[.dark]:bg-red-500/15 in-[.dark]:text-red-200 in-[.dark]:border-red-400/30",
  },
  "git-bot": {
    label: "Git Bot",
    icon: Bot,
    lightClass: "bg-slate-100 text-slate-700 border-slate-200",
    darkClass: "in-[.dark]:bg-slate-400/15 in-[.dark]:text-slate-200 in-[.dark]:border-slate-400/30",
  },
  quotes: {
    label: "Quotes",
    icon: Quote,
    lightClass: "bg-zinc-100 text-zinc-700 border-zinc-200",
    darkClass: "in-[.dark]:bg-zinc-400/15 in-[.dark]:text-zinc-200 in-[.dark]:border-zinc-400/30",
  },
  dev: {
    label: "Dev",
    icon: Code2,
    lightClass: "bg-sky-50 text-sky-700 border-sky-200",
    darkClass: "in-[.dark]:bg-sky-500/15 in-[.dark]:text-sky-200 in-[.dark]:border-sky-400/30",
  },
};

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
      { id: "jinx", name: "Jinx", componentName: "Jinx", badge: "featured", component: Jinx },
      { id: "kiri", name: "Kiri", componentName: "Kiri", badge: "ronin", component: Kiri },
      { id: "gitbot-wave", name: "Git Bot Wave", componentName: "GitBotWave", badge: "git-bot", component: GitBotWave },
      { id: "nah-larp", name: "Nah, I'd LARP", componentName: "NahLarp", badge: "quotes", component: NahLarp },
    ],
  },
  {
    id: "dev",
    label: "Dev & Coding",
    count: 8,
    items: [
      { id: "buffering", name: "Buffering", componentName: "Buffering", badge: "dev", component: Buffering },
      { id: "caught-a-bug", name: "Caught a Bug", componentName: "CaughtABug", badge: "dev", component: CaughtABug },
      { id: "finally-fixed", name: "Finally Fixed", componentName: "FinallyFixed", badge: "dev", component: FinallyFixed },
      { id: "noodle-panic", name: "Noodle Panic", componentName: "NoodlePanic", badge: "dev", component: NoodlePanic },
    ],
  },
  {
    id: "ronin",
    label: "Ronin",
    count: 14,
    items: [
      { id: "ashen-vow", name: "Ashen Vow", componentName: "AshenVow", badge: "ronin", component: AshenVow },
      { id: "nightblade", name: "Nightblade", componentName: "Nightblade", badge: "ronin", component: Nightblade },
      { id: "ryujin", name: "Ryujin", componentName: "Ryujin", badge: "ronin", component: Ryujin },
      { id: "kiri", name: "Kiri", componentName: "Kiri", badge: "ronin", component: Kiri },
    ],
  },
  {
    id: "quotes",
    label: "Quotes",
    count: 7,
    items: [
      { id: "nah-larp", name: "Nah, I'd LARP", componentName: "NahLarp", badge: "quotes", component: NahLarp },
      { id: "huh", name: "HUH?", componentName: "Huh", badge: "quotes", component: Huh },
      { id: "best-life", name: "Best Life", componentName: "BestLife", badge: "quotes", component: BestLife },
      { id: "pixel-pop", name: "Pixel Pop", componentName: "PixelPop", badge: "featured", component: PixelPop },
    ],
  },
  {
    id: "git-bot",
    label: "Git Bot",
    count: 3,
    items: [
      { id: "gitbot-wave", name: "Git Bot Wave", componentName: "GitBotWave", badge: "git-bot", component: GitBotWave },
      { id: "gitbot-love", name: "Git Bot Love", componentName: "GitBotLove", badge: "git-bot", component: GitBotLove },
      { id: "gitbot-error", name: "Git Bot Error", componentName: "GitBotError", badge: "git-bot", component: GitBotError },
      { id: "finally-fixed", name: "Finally Fixed", componentName: "FinallyFixed", badge: "dev", component: FinallyFixed },
    ],
  },
];

interface TiltCardProps {
  sticker: SheetSticker;
  isSelected: boolean;
  ground: SheetGround;
  onSelect: () => void;
}

function TiltCard({ sticker, isSelected, ground, onSelect }: TiltCardProps) {
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const Comp = sticker.component;
  const meta = BADGE_META[sticker.badge];
  const BadgeIcon = meta.icon;

  function handleMove(event: MouseEvent<HTMLButtonElement>) {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-py * 8).toFixed(2)),
      rotateY: Number((px * 8).toFixed(2)),
    });
  }

  function handleLeave() {
    setTilt({ rotateX: 0, rotateY: 0 });
  }

  return (
    <motion.button
      type="button"
      aria-pressed={isSelected}
      onClick={onSelect}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
      }}
      whileHover={reducedMotion ? undefined : { y: -3 }}
      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      style={{ transformPerspective: 700 }}
      className={`group flex h-52 flex-col items-center justify-between rounded-2xl border bg-as-surface p-3.5 transition-[border-color,box-shadow] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt cursor-pointer sm:h-56 sm:p-4 ${
        isSelected
          ? "border-2 border-as-brand-cobalt shadow-[0_0_0_3px_rgba(37,99,235,0.18),0_12px_24px_-12px_rgba(37,99,235,0.45)]"
          : ground === "paper"
            ? "border-as-line/70 shadow-[0_2px_10px_-4px_rgba(11,11,13,0.08)] hover:border-as-brand-cobalt/50 hover:shadow-[0_10px_22px_-12px_rgba(11,11,13,0.18)]"
            : "border-white/12 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.45)] hover:border-blue-400/45"
      }`}
    >
      <div className="flex h-28 w-full items-center justify-center sm:h-32">
        <div className="transition-transform duration-150 group-hover:scale-106 motion-reduce:transition-none">
          <Comp size={108} aria-hidden />
        </div>
      </div>

      <div className="flex w-full flex-col items-center gap-1.5">
        <span className="max-w-full truncate font-mono text-xs font-bold tracking-tight text-as-text-strong">
          {sticker.componentName}
        </span>
        <span
          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${meta.lightClass} ${
            ground === "studio" ? meta.darkClass : ""
          }`}
        >
          <BadgeIcon className="size-2.5 shrink-0" aria-hidden="true" />
          <span>{meta.label}</span>
        </span>
      </div>
    </motion.button>
  );
}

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

  return (
    <section
      aria-label="Interactive sticker preview"
      className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14"
    >
      <div className="overflow-hidden rounded-2xl border border-as-line bg-as-surface shadow-[0_14px_38px_-18px_rgba(0,0,0,0.35)] in-[.dark]:border-white/20 in-[.dark]:bg-[#0c0c12]">
        {/* Top Toolbar */}
        <div className="flex flex-col gap-3 border-b border-as-line-faint bg-as-surface px-3.5 py-3 in-[.dark]:border-white/12 in-[.dark]:bg-[#0c0c12] sm:flex-row sm:items-center sm:justify-between sm:px-4">
          <div
            role="tablist"
            aria-label="Sticker pack preview"
            className="flex items-center gap-1 overflow-x-auto p-0.5"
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
                  className={`relative isolate inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-as-brand-cobalt cursor-pointer ${
                    isActive
                      ? "text-as-brand-cobalt-fg"
                      : "text-as-text hover:bg-as-well hover:text-as-text-strong"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mini-sheet-pill"
                      transition={{ type: "spring", stiffness: 440, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-full bg-as-brand-cobalt shadow-[0_0_16px_-4px_rgba(37,99,235,0.65)]"
                    />
                  )}
                  <span>{pack.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-px font-mono text-[10px] ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-as-well text-as-text-faint"
                    }`}
                  >
                    {pack.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex shrink-0 items-center gap-1 self-start rounded-full border border-as-line bg-as-well p-1 in-[.dark]:border-white/15 in-[.dark]:bg-[#14141c] sm:self-auto"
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
                  className={`rounded-full px-3 py-1 text-xs font-semibold capitalize transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-as-brand-cobalt cursor-pointer ${
                    active
                      ? "border border-as-line bg-as-surface text-as-text-strong in-[.dark]:border-white/30 in-[.dark]:bg-[#0b0b0f]"
                      : "border border-transparent text-as-text-faint hover:text-as-text-strong"
                  }`}
                >
                  {mode}
                </button>
              );
            })}
          </div>
        </div>

        {/* Halftone Paper / Studio Cutting-Mat Stage */}
        <div
          className={`as-halftone p-4 transition-colors duration-200 sm:p-5 ${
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
              {activePack.items.map((sticker) => (
                <TiltCard
                  key={`${activePack.id}-${sticker.id}`}
                  sticker={sticker}
                  isSelected={sticker.id === activeSticker.id}
                  ground={ground}
                  onSelect={() => setSelectedId(sticker.id)}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Syntax-Highlighted Inline Code Bar */}
        <div className="flex flex-col gap-3 border-t border-as-line-faint bg-as-footer-bg px-4 py-3 text-as-footer-fg in-[.dark]:border-white/12 sm:flex-row sm:items-center sm:justify-between">
          <code className="overflow-x-auto font-mono text-xs whitespace-nowrap">
            <span className="text-zinc-400">import</span>{" "}
            <span className="text-zinc-300">{"{ "}</span>
            <span className="font-semibold text-blue-400">
              {activeSticker.componentName}
            </span>
            <span className="text-zinc-300">{" }"}</span>{" "}
            <span className="text-zinc-400">from</span>{" "}
            <span className="text-red-300">&quot;anistix&quot;</span>
            <span className="text-zinc-400">;</span>{" "}
            <span className="text-zinc-100">
              &lt;{activeSticker.componentName} size={"{120}"} /&gt;
            </span>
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
              className="inline-flex h-8 items-center justify-center rounded-lg border border-white/20 px-3 text-xs font-semibold text-as-footer-fg transition-colors duration-150 hover:border-white/40 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-footer-fg"
            >
              All 62 →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Akari,
  AshenVow,
  Astra,
  BestLife,
  Buffering,
  CaughtABug,
  CinderEdge,
  CodeTangle,
  Dreadveil,
  Duskguard,
  Fenrir,
  FinallyFixed,
  Freya,
  GitBotError,
  GitBotLove,
  GitBotWave,
  GraveSilk,
  HelpingTheWeak,
  HollowBell,
  Huh,
  IronHush,
  Jinx,
  Kael,
  Kain,
  Kickflip,
  Kiri,
  LastBug,
  LiveOrDie,
  Lyra,
  MyEnemiesAreMany,
  Nah,
  NahLarp,
  Nightblade,
  NoodlePanic,
  Nyx,
  Pitstop,
  PixelPop,
  Pyre,
  Rei,
  Riven,
  Ryujin,
  Sable,
  SableHood,
  SableEcho,
  SableDusk,
  SableChrome,
  SableAsh,
  SableMint,
  SableIndigo,
  SableRuby,
  SableJade,
  SableAmber,
  SableFrost,
  SableRose,
  Saya,
  ScarletCross,
  Snap,
  StrawHat,
  Valkyr,
  Vesper,
  Wraith,
  ZombieSnarl,
  type StickerProps,
} from "anistix";
import { CopyButton } from "./CopyButton";

type StageBackground = "paper" | "studio";

type StickerPack = "dev" | "ronin" | "halftone" | "logos" | "punchlines" | "git-bot" | "soft-fashion";

interface StickerItem {
  id: string;
  name: string;
  componentName: string;
  category: string;
  pack: StickerPack;
  component: ComponentType<StickerProps>;
}

const STICKERS: StickerItem[] = [
  { id: "buffering", name: "Buffering", componentName: "Buffering", category: "developer coder", pack: "dev", component: Buffering },
  { id: "last-bug", name: "Last Bug", componentName: "LastBug", category: "debugging fatigue", pack: "dev", component: LastBug },
  { id: "finally-fixed", name: "Finally Fixed", componentName: "FinallyFixed", category: "debugging relief", pack: "dev", component: FinallyFixed },
  { id: "caught-a-bug", name: "Caught a Bug", componentName: "CaughtABug", category: "debugging surprise", pack: "dev", component: CaughtABug },
  { id: "code-tangle", name: "Code Tangle", componentName: "CodeTangle", category: "debugging frustration", pack: "dev", component: CodeTangle },
  { id: "noodle-panic", name: "Noodle Panic", componentName: "NoodlePanic", category: "developer coder", pack: "dev", component: NoodlePanic },
  { id: "kickflip", name: "Kickflip", componentName: "Kickflip", category: "chill", pack: "dev", component: Kickflip },
  { id: "pitstop", name: "Pitstop", componentName: "Pitstop", category: "chill", pack: "dev", component: Pitstop },
  { id: "ashen-vow", name: "Ashen Vow", componentName: "AshenVow", category: "warrior", pack: "ronin", component: AshenVow },
  { id: "dreadveil", name: "Dreadveil", componentName: "Dreadveil", category: "warrior", pack: "ronin", component: Dreadveil },
  { id: "duskguard", name: "Duskguard", componentName: "Duskguard", category: "warrior", pack: "ronin", component: Duskguard },
  { id: "grave-silk", name: "Grave Silk", componentName: "GraveSilk", category: "warrior", pack: "ronin", component: GraveSilk },
  { id: "hollow-bell", name: "Hollow Bell", componentName: "HollowBell", category: "warrior", pack: "ronin", component: HollowBell },
  { id: "iron-hush", name: "Iron Hush", componentName: "IronHush", category: "warrior", pack: "ronin", component: IronHush },
  { id: "kiri", name: "Kiri", componentName: "Kiri", category: "warrior", pack: "ronin", component: Kiri },
  { id: "wraith", name: "Wraith", componentName: "Wraith", category: "warrior", pack: "ronin", component: Wraith },
  { id: "nightblade", name: "Nightblade", componentName: "Nightblade", category: "dark swordsman", pack: "ronin", component: Nightblade },
  { id: "akari", name: "Akari", componentName: "Akari", category: "warrior", pack: "ronin", component: Akari },
  { id: "saya", name: "Saya", componentName: "Saya", category: "warrior", pack: "ronin", component: Saya },
  { id: "rei", name: "Rei", componentName: "Rei", category: "warrior", pack: "ronin", component: Rei },
  { id: "ryujin", name: "Ryujin", componentName: "Ryujin", category: "dragon warrior", pack: "ronin", component: Ryujin },
  { id: "fenrir", name: "Fenrir", componentName: "Fenrir", category: "wolf assassin", pack: "ronin", component: Fenrir },
  { id: "jinx", name: "Jinx", componentName: "Jinx", category: "halftone", pack: "halftone", component: Jinx },
  { id: "nyx", name: "Nyx", componentName: "Nyx", category: "halftone", pack: "halftone", component: Nyx },
  { id: "snap", name: "Snap", componentName: "Snap", category: "reaction", pack: "halftone", component: Snap },
  { id: "pixel-pop", name: "Pixel Pop", componentName: "PixelPop", category: "halftone", pack: "halftone", component: PixelPop },
  { id: "kael", name: "Kael", componentName: "Kael", category: "halftone", pack: "halftone", component: Kael },
  { id: "riven", name: "Riven", componentName: "Riven", category: "halftone", pack: "halftone", component: Riven },
  { id: "lyra", name: "Lyra", componentName: "Lyra", category: "halftone", pack: "halftone", component: Lyra },
  { id: "freya", name: "Freya", componentName: "Freya", category: "halftone", pack: "halftone", component: Freya },
  { id: "vesper", name: "Vesper", componentName: "Vesper", category: "halftone", pack: "halftone", component: Vesper },
  { id: "sable", name: "Sable", componentName: "Sable", category: "streetwear", pack: "soft-fashion", component: Sable },
  { id: "sable-hood-y2k", name: "Sable Hood", componentName: "SableHood", category: "streetwear", pack: "soft-fashion", component: SableHood },
  { id: "sable-echo-y2k", name: "Sable Echo", componentName: "SableEcho", category: "streetwear", pack: "soft-fashion", component: SableEcho },
  { id: "sable-dusk-y2k", name: "Sable Dusk", componentName: "SableDusk", category: "streetwear", pack: "soft-fashion", component: SableDusk },
  { id: "sable-chrome-y2k", name: "Sable Chrome", componentName: "SableChrome", category: "streetwear", pack: "soft-fashion", component: SableChrome },
  { id: "sable-ash", name: "Sable Ash", componentName: "SableAsh", category: "streetwear", pack: "soft-fashion", component: SableAsh },
  { id: "sable-mint", name: "Sable Mint", componentName: "SableMint", category: "streetwear", pack: "soft-fashion", component: SableMint },
  { id: "sable-indigo", name: "Sable Indigo", componentName: "SableIndigo", category: "streetwear", pack: "soft-fashion", component: SableIndigo },
  { id: "sable-ruby", name: "Sable Ruby", componentName: "SableRuby", category: "streetwear", pack: "soft-fashion", component: SableRuby },
  { id: "sable-jade", name: "Sable Jade", componentName: "SableJade", category: "streetwear", pack: "soft-fashion", component: SableJade },
  { id: "sable-amber", name: "Sable Amber", componentName: "SableAmber", category: "streetwear", pack: "soft-fashion", component: SableAmber },
  { id: "sable-frost", name: "Sable Frost", componentName: "SableFrost", category: "streetwear", pack: "soft-fashion", component: SableFrost },
  { id: "sable-rose", name: "Sable Rose", componentName: "SableRose", category: "streetwear", pack: "soft-fashion", component: SableRose },
  { id: "astra", name: "Astra", componentName: "Astra", category: "cosmic", pack: "halftone", component: Astra },
  { id: "valkyr", name: "Valkyr", componentName: "Valkyr", category: "sorceress", pack: "halftone", component: Valkyr },
  { id: "pyre", name: "Pyre", componentName: "Pyre", category: "skull", pack: "halftone", component: Pyre },
  { id: "kain", name: "Kain", componentName: "Kain", category: "demon warrior", pack: "halftone", component: Kain },
  { id: "nah", name: "Nah", componentName: "Nah", category: "punchline", pack: "punchlines", component: Nah },
  { id: "live-or-die", name: "Live or Die", componentName: "LiveOrDie", category: "punchline", pack: "punchlines", component: LiveOrDie },
  { id: "helping-the-weak", name: "Helping the Weak", componentName: "HelpingTheWeak", category: "punchline", pack: "punchlines", component: HelpingTheWeak },
  { id: "best-life", name: "Best Life", componentName: "BestLife", category: "punchline", pack: "punchlines", component: BestLife },
  { id: "nah-larp", name: "Nah, I'd LARP", componentName: "NahLarp", category: "punchline", pack: "punchlines", component: NahLarp },
  { id: "huh", name: "HUH?", componentName: "Huh", category: "punchline", pack: "punchlines", component: Huh },
  { id: "my-enemies-are-many", name: "Napoleon Quote", componentName: "MyEnemiesAreMany", category: "punchline", pack: "punchlines", component: MyEnemiesAreMany },
  { id: "straw-hat", name: "Straw Hat", componentName: "StrawHat", category: "logo", pack: "logos", component: StrawHat },
  { id: "cinder-edge", name: "Cinder Edge", componentName: "CinderEdge", category: "sword", pack: "logos", component: CinderEdge },
  { id: "scarlet-cross", name: "Scarlet Cross", componentName: "ScarletCross", category: "crossed swords", pack: "logos", component: ScarletCross },
  { id: "zombie-snarl", name: "Zombie Snarl", componentName: "ZombieSnarl", category: "zombie horror", pack: "logos", component: ZombieSnarl },
  { id: "gitbot-wave", name: "Git Bot Wave", componentName: "GitBotWave", category: "welcome", pack: "git-bot", component: GitBotWave },
  { id: "gitbot-error", name: "Git Bot Error", componentName: "GitBotError", category: "error", pack: "git-bot", component: GitBotError },
  { id: "gitbot-love", name: "Git Bot Love", componentName: "GitBotLove", category: "reaction", pack: "git-bot", component: GitBotLove },
];

const PACKS: Array<{ id: "all" | StickerPack; label: string }> = [
  { id: "all", label: "All" },
  { id: "ronin", label: "Ronin Warriors" },
  { id: "punchlines", label: "Quotes & Memes" },
  { id: "dev", label: "Dev & Coding" },
  { id: "halftone", label: "Halftone Pop" },
  { id: "soft-fashion", label: "Streetwear" },
  { id: "git-bot", label: "Git Bot" },
  { id: "logos", label: "Badges & Props" },
];

const STAGE_BACKGROUNDS: Array<{ id: StageBackground; label: string }> = [
  { id: "paper", label: "Paper" },
  { id: "studio", label: "Studio" },
];

export function StickerWorkbench() {
  const [search, setSearch] = useState("");
  const [activePack, setActivePack] = useState<"all" | StickerPack>("all");
  const [selectedId, setSelectedId] = useState<string>(STICKERS[0].id);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [size, setSize] = useState(148);
  const [stageBg, setStageBg] = useState<StageBackground>("studio");
  const [svgMarkup, setSvgMarkup] = useState("");
  const previewRef = useRef<HTMLDivElement>(null);

  const packCounts = useMemo(() => {
    const counts: Record<string, number> = { all: STICKERS.length };
    for (const s of STICKERS) {
      counts[s.pack] = (counts[s.pack] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filteredStickers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return STICKERS.filter((s) => {
      if (activePack !== "all" && s.pack !== activePack) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.componentName.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.pack.toLowerCase().includes(q)
      );
    });
  }, [search, activePack]);

  const packSections = useMemo(
    () =>
      PACKS.filter((pack): pack is { id: StickerPack; label: string } => pack.id !== "all")
        .map((pack) => ({
          ...pack,
          items: filteredStickers.filter((s) => s.pack === pack.id),
        }))
        .filter((section) => section.items.length > 0),
    [filteredStickers]
  );

  const activeSticker =
    STICKERS.find((s) => s.id === selectedId) ?? STICKERS[0];

  function openPreview(id: string) {
    setSelectedId(id);
    setIsPreviewOpen(true);
  }

  useEffect(() => {
    if (!isPreviewOpen) return;
    const svg = previewRef.current?.querySelector("svg");
    setSvgMarkup(svg ? new XMLSerializer().serializeToString(svg) : "");
  }, [isPreviewOpen, activeSticker.id, size]);

  useEffect(() => {
    if (!isPreviewOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsPreviewOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPreviewOpen]);

  function handleDownloadSvg() {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${activeSticker.id}.svg`;
    link.click();
    URL.revokeObjectURL(url);
  }

  const tsxSnippet = `import { ${activeSticker.componentName} } from "anistix";\n\n<${activeSticker.componentName} size={${size}} />`;

  const stageGroundClass =
    stageBg === "paper" ? "as-ground-paper" : "as-ground-studio";

  const ActiveComponent = activeSticker.component;
  const stickerElement = (
    <ActiveComponent
      size={size}
      aria-label={activeSticker.name}
    />
  );

  function renderCard(sticker: StickerItem) {
    const Comp = sticker.component;
    const isSelected = activeSticker.id === sticker.id;
    return (
      <button
        key={sticker.id}
        type="button"
        onClick={() => openPreview(sticker.id)}
        aria-label={`Customize ${sticker.name}`}
        className={`group flex flex-col overflow-hidden rounded-2xl border-2 bg-as-canvas transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer ${
          isSelected && isPreviewOpen
            ? "border-as-text-strong"
            : "border-as-line-faint"
        }`}
      >
        <div className="flex h-36 w-full items-center justify-center bg-as-well/45 p-4">
          <div className="transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-2">
            <Comp size={120} aria-hidden />
          </div>
        </div>
        <div className="border-t border-as-line-faint bg-as-surface px-3 py-2 text-center">
          <span className="block truncate text-xs font-bold tracking-tight text-as-text-strong">
            {sticker.name}
          </span>
        </div>
      </button>
    );
  }

  return (
    <section
      id="workbench"
      className="mx-auto max-w-5xl px-4 py-6 sm:px-6"
      aria-label="Sticker collection and preview"
    >
      <div className="mb-6 space-y-3 rounded-2xl border-2 border-as-line bg-as-surface p-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-as-text-faint"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search stickers by name, pack, or keyword..."
              aria-label="Search stickers"
              className="h-9 w-full rounded-xl border border-as-line-faint bg-as-canvas pl-9 pr-3 text-xs text-as-text-strong placeholder:text-as-text-faint focus:outline-2 focus:outline-offset-1 focus:outline-as-accent"
            />
          </div>
          <span className="shrink-0 px-1 font-mono text-[11px] text-as-text-faint">
            {filteredStickers.length} of {STICKERS.length} stickers
          </span>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5 border-t border-as-line-faint pt-2.5"
          role="tablist"
          aria-label="Sticker pack filter"
        >
          {PACKS.map((pack) => {
            const active = activePack === pack.id;
            return (
              <button
                key={pack.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActivePack(pack.id)}
                className={`relative isolate inline-flex h-8 shrink-0 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold tracking-tight whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-as-brand-cobalt cursor-pointer ${
                  active
                    ? "border-transparent text-as-accent-text"
                    : "border-transparent bg-as-well/60 text-as-text hover:text-as-text-strong"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="workbench-pack-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-as-accent"
                  />
                )}
                <span>{pack.label}</span>
                <span
                  className={`font-mono text-[10px] ${
                    active ? "opacity-80" : "text-as-text-faint"
                  }`}
                >
                  {packCounts[pack.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-3xl border-2 border-as-line bg-as-surface p-5 sm:p-7">
        <div className="space-y-12">
          {packSections.length > 0 ? (
            packSections.map((section, sectionIndex) => {
              const isDark = sectionIndex % 2 === 0;
              return (
                <div key={section.id}>
                  <div
                    className={`mb-7 flex items-center justify-between rounded-xl border border-as-line-faint px-4 py-2.5 ${
                      isDark
                        ? "bg-as-accent text-as-accent-text"
                        : "bg-as-chrome text-as-text-strong"
                    }`}
                  >
                    <h2 className="text-sm font-black tracking-wider uppercase">
                      {section.label}
                    </h2>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold ${
                        isDark
                          ? "border-as-accent-text/25 bg-as-surface text-as-text-strong"
                          : "border-as-line bg-as-canvas text-as-text-strong"
                      }`}
                    >
                      {section.items.length}{" "}
                      {section.items.length === 1 ? "sticker" : "stickers"}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                    {section.items.map((sticker) => renderCard(sticker))}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-as-line bg-as-canvas px-6 py-12 text-center">
              <p className="text-sm font-semibold text-as-text-strong">
                No stickers match &ldquo;{search}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setActivePack("all");
                }}
                className="mt-3 rounded-full bg-as-accent px-4 py-1.5 text-xs font-bold uppercase text-as-accent-text cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {isPreviewOpen && (
          <motion.div
            key="preview-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeSticker.name} settings`}
            onClick={() => setIsPreviewOpen(false)}
          >
            <motion.div
              key="preview-dialog"
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-[calc(100vh-5rem)] w-full max-w-3xl overflow-y-auto rounded-3xl border-2 border-as-ink bg-as-surface p-5 as-print-shadow sm:p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-lg font-bold tracking-tight text-as-text-strong">
                    {activeSticker.name}
                  </h2>
                  <span className="rounded-full bg-as-well px-2.5 py-0.5 font-mono text-[11px] font-medium text-as-text-faint">
                    {activeSticker.pack}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPreviewOpen(false)}
                  aria-label="Close sticker settings"
                  className="inline-flex size-8 items-center justify-center rounded-full bg-as-well text-base text-as-text transition-colors duration-150 hover:text-as-text-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt cursor-pointer"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_1.1fr]">
                <div
                  ref={previewRef}
                  className={`flex h-64 items-center justify-center overflow-hidden rounded-2xl border border-as-line-faint p-4 md:h-[320px] ${stageGroundClass}`}
                >
                  {stickerElement}
                </div>

                <div className="flex flex-col justify-between space-y-5">
                  <div className="space-y-4 rounded-2xl bg-as-well/60 p-4">
                    <label className="flex items-center gap-3">
                      <span className="w-20 shrink-0 text-xs font-medium text-as-text">
                        Size
                      </span>
                      <input
                        type="range"
                        min={72}
                        max={220}
                        step={4}
                        value={size}
                        onChange={(e) => setSize(Number(e.target.value))}
                        className="h-1.5 flex-1 cursor-pointer accent-as-accent"
                      />
                      <span className="w-11 shrink-0 text-right font-mono text-xs font-medium text-as-text-strong">
                        {size}px
                      </span>
                    </label>

                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-as-text">
                        Background
                      </span>
                      <div className="flex items-center gap-2">
                        {STAGE_BACKGROUNDS.map((bg) => {
                          const active = stageBg === bg.id;
                          const swatchClass =
                            bg.id === "paper" ? "bg-[#ffffff]" : "bg-[#09090b]";
                          return (
                            <button
                              key={bg.id}
                              type="button"
                              onClick={() => setStageBg(bg.id)}
                              aria-label={`${bg.label} background`}
                              title={bg.label}
                              className={`size-6 rounded-full border border-as-line cursor-pointer ${swatchClass} ${
                                active
                                  ? "ring-2 ring-as-text-strong ring-offset-2 ring-offset-as-surface"
                                  : "opacity-75 hover:opacity-100"
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-as-text-strong">
                        Usage
                      </span>
                      {svgMarkup && (
                        <button
                          type="button"
                          onClick={handleDownloadSvg}
                          className="inline-flex h-7 items-center justify-center rounded-lg bg-as-well px-2.5 text-[11px] font-medium text-as-text-strong cursor-pointer"
                        >
                          ↓ Download SVG
                        </button>
                      )}
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-as-line-faint bg-as-well/60">
                      <div className="flex items-center justify-between border-b border-as-line-faint px-3.5 py-2">
                        <span className="font-mono text-[11px] text-as-text-faint">
                          &lt;{activeSticker.componentName} /&gt;
                        </span>
                        <CopyButton
                          text={tsxSnippet}
                          label="Copy code"
                          copiedLabel="Copied!"
                          variant="primary"
                          className="h-7 rounded-lg px-2.5 text-[11px] font-medium"
                        />
                      </div>
                      <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-5 text-as-text-strong">
                        <code>{tsxSnippet}</code>
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

"use client";

import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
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

type StageBackground = "paper" | "studio" | "grid";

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
  { id: "grid", label: "Grid" },
];

export function StickerWorkbench() {
  const [search, setSearch] = useState("");
  const [activePack, setActivePack] = useState<"all" | StickerPack>("all");
  const [selectedId, setSelectedId] = useState<string>(STICKERS[0].id);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [size, setSize] = useState(148);
  const [speed, setSpeed] = useState(1);
  const [stageBg, setStageBg] = useState<StageBackground>("studio");
  const [svgMarkup, setSvgMarkup] = useState("");
  const previewRef = useRef<HTMLDivElement>(null);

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
  }, [isPreviewOpen, activeSticker.id, size, speed]);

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
    stageBg === "paper"
      ? "as-ground-paper"
      : stageBg === "studio"
        ? "as-ground-studio"
        : "as-checkerboard";

  const ActiveComponent = activeSticker.component;
  const stickerElement = (
    <ActiveComponent
      size={size}
      aria-label={activeSticker.name}
      style={{ "--stix-speed": String(speed) } as React.CSSProperties}
    />
  );

function renderCard(sticker: StickerItem, index: number) {
    const Comp = sticker.component;
    const isSelected = activeSticker.id === sticker.id;
    const snippet = `import { ${sticker.componentName} } from "anistix";\n\n<${sticker.componentName} size={148} />`;
    return (
      <div
        key={sticker.id}
        className={`flex flex-col overflow-hidden rounded-2xl border bg-as-surface transition-transform duration-200 hover:-translate-y-1 ${
          isSelected && isPreviewOpen
            ? "border-as-accent ring-1 ring-as-accent"
            : "border-as-line-faint hover:border-as-line"
        }`}
      >
        <div className="flex items-center justify-between border-b border-as-line-faint bg-as-chrome/60 px-3 py-1.5 font-mono text-xs text-as-text-faint">
          <span className="font-semibold text-as-text-strong">
            #{String(index + 1).padStart(2, "0")}
          </span>
          <span className="truncate">{sticker.category}</span>
        </div>

        <button
          type="button"
          onClick={() => openPreview(sticker.id)}
          className="group flex aspect-square w-full items-center justify-center bg-as-well as-halftone p-6 cursor-pointer"
          aria-label={`Preview ${sticker.name}`}
        >
          <div className="transition-transform duration-200 group-hover:scale-105">
            <Comp size={152} aria-hidden />
          </div>
        </button>

        <div className="flex flex-col gap-2.5 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate text-sm font-bold tracking-tight text-as-text-strong">
              {sticker.name}
            </h3>
            <span className="shrink-0 rounded-md bg-as-well px-1.5 py-0.5 font-mono text-xs text-as-text-faint">
              &lt;{sticker.componentName} /&gt;
            </span>
          </div>

          <div className="flex items-center gap-2">
            <CopyButton
              text={snippet}
              label="Copy TSX"
              copiedLabel="Copied!"
              variant="primary"
              className="h-8 flex-1 rounded-lg px-3 text-xs font-semibold"
            />
            <button
              type="button"
              onClick={() => openPreview(sticker.id)}
              className="inline-flex h-8 items-center justify-center rounded-lg border border-as-line bg-as-canvas px-3 text-xs font-semibold text-as-text-strong hover:bg-as-well cursor-pointer"
            >
              Edit
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section
      id="workbench"
      className="mx-auto max-w-5xl px-4 py-8 sm:px-6"
      aria-label="Sticker collection and preview"
    >
      {/* Filter Pills + Search */}
      <div className="flex flex-col gap-3 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Sticker pack filter">
          {PACKS.map((pack) => {
            const active = activePack === pack.id;
            return (
              <button
                key={pack.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActivePack(pack.id)}
                className={`inline-flex h-8 items-center rounded-md px-3 text-xs font-semibold cursor-pointer ${
                  active
                    ? "bg-as-accent text-as-accent-text"
                    : "border border-as-line-faint bg-as-surface text-as-text-strong hover:bg-as-chrome"
                }`}
              >
                {pack.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-60">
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
            placeholder="Search stickers..."
            aria-label="Search stickers"
            className="h-9 w-full rounded-md border border-as-line-faint bg-as-surface pl-9 pr-3 text-sm text-as-text-strong placeholder:text-as-text-faint focus:outline-2 focus:outline-offset-1 focus:outline-as-accent"
          />
        </div>
      </div>

      {/* 3-Column Collection Grid */}
      <div className="space-y-12">
        {packSections.length > 0 ? (
          packSections.map((section) => (
            <div key={section.id}>
              <div className="mb-4 flex items-center justify-between border-b border-as-line-faint pb-2">
                <h2 className="text-lg font-extrabold tracking-tight text-white mix-blend-difference">
                  {section.label}
                </h2>
                <span className="font-mono text-xs text-white mix-blend-difference opacity-80">
                  {section.items.length}{" "}
                  {section.items.length === 1 ? "sticker" : "stickers"}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {section.items.map((sticker, index) => renderCard(sticker, index))}
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-as-line bg-as-surface px-6 py-12 text-center">
            <p className="text-sm font-semibold text-as-text-strong">
              No stickers match &ldquo;{search}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActivePack("all");
              }}
              className="mt-3 rounded-md bg-as-accent px-4 py-1.5 text-xs font-semibold text-as-accent-text cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>

      {/* Sticker Settings Modal (opens right over current scroll position on tap) */}
      {isPreviewOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeSticker.name} settings`}
          onClick={() => setIsPreviewOpen(false)}
        >
          <div
            className="as-modal-in w-full max-w-2xl overflow-hidden rounded-xl border border-as-line bg-as-surface shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-as-line-faint bg-as-chrome px-4 py-3">
              <div>
                <h2 className="text-base font-extrabold tracking-tight text-as-text-strong">
                  {activeSticker.name}
                </h2>
                <p className="font-mono text-xs text-as-text-faint">
                  &lt;{activeSticker.componentName} size=&#123;{size}&#125; /&gt;
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {STAGE_BACKGROUNDS.map((bg) => (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => setStageBg(bg.id)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                        stageBg === bg.id
                          ? "bg-as-accent text-as-accent-text"
                          : "bg-as-well text-as-text hover:bg-as-surface"
                      }`}
                    >
                      {bg.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setIsPreviewOpen(false)}
                  aria-label="Close sticker settings"
                  className="inline-flex size-7 items-center justify-center rounded-md border border-as-line bg-as-well text-sm font-bold text-as-text-strong hover:bg-as-surface cursor-pointer"
                >
                  ×
                </button>
              </div>
            </div>

            <div
              ref={previewRef}
              className={`flex min-h-64 items-center justify-center p-6 ${stageGroundClass}`}
            >
              {stickerElement}
            </div>

            <div className="space-y-4 p-5">
              <div className="grid grid-cols-2 gap-3">
                <label className="flex flex-col gap-1 rounded-lg bg-as-well p-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-as-text-strong">Size</span>
                    <span className="font-mono text-xs text-as-text-faint">{size}px</span>
                  </div>
                  <input
                    type="range"
                    min={72}
                    max={220}
                    step={4}
                    value={size}
                    onChange={(e) => setSize(Number(e.target.value))}
                  />
                </label>

                <label className="flex flex-col gap-1 rounded-lg bg-as-well p-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-as-text-strong">Tempo</span>
                    <span className="font-mono text-xs text-as-text-faint">{speed.toFixed(2)}x</span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={2}
                    step={0.25}
                    value={speed}
                    onChange={(e) => setSpeed(Number(e.target.value))}
                  />
                </label>
              </div>

              <div className="overflow-hidden rounded-lg bg-as-well">
                <pre className="overflow-x-auto p-3 font-mono text-xs leading-5 text-as-text-strong">
                  <code>{tsxSnippet}</code>
                </pre>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <CopyButton
                  text={tsxSnippet}
                  label="Copy TSX"
                  variant="primary"
                  className="rounded-md px-4 font-bold text-xs"
                />
                {svgMarkup && (
                  <>
                    <CopyButton
                      text={svgMarkup}
                      label="Copy SVG"
                      className="rounded-md px-3"
                    />
                    <button
                      type="button"
                      onClick={handleDownloadSvg}
                      className="inline-flex h-8.5 items-center justify-center rounded-md border border-as-line bg-as-canvas px-3 text-xs font-medium text-as-text-strong hover:bg-as-well cursor-pointer"
                    >
                      ↓ SVG
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

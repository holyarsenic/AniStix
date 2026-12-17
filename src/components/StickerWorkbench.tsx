"use client";

import { useEffect, useMemo, useRef, useState, type ComponentType } from "react";
import { useSearchParams } from "next/navigation";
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

async function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === "string") resolve(reader.result);
      else reject(new Error("Failed to convert blob to data URL"));
    };
    reader.onerror = () => reject(reader.error ?? new Error("FileReader error"));
    reader.readAsDataURL(blob);
  });
}

async function serializeStandaloneSvg(svg: SVGSVGElement): Promise<string> {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  if (!clone.getAttribute("xmlns")) {
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  }

  const images = Array.from(clone.querySelectorAll("image"));
  if (images.length > 0) {
    clone.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
    await Promise.all(
      images.map(async (img) => {
        const href =
          img.getAttribute("href") ||
          img.getAttributeNS("http://www.w3.org/1999/xlink", "href");
        if (!href || href.startsWith("data:")) return;
        try {
          const res = await fetch(href);
          if (!res.ok) return;
          const dataUrl = await blobToDataUrl(await res.blob());
          img.setAttribute("href", dataUrl);
          img.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", dataUrl);
        } catch {
          // Keep original href if fetch fails
        }
      })
    );
  }

  return new XMLSerializer().serializeToString(clone);
}

const VALID_PACK_IDS = new Set<string>(PACKS.map((p) => p.id));

export function StickerWorkbench() {
  const searchParams = useSearchParams();
  const packParam = searchParams.get("pack");
  const initialPack: "all" | StickerPack =
    packParam && VALID_PACK_IDS.has(packParam)
      ? (packParam as "all" | StickerPack)
      : "all";
  const stickerParam = searchParams.get("sticker");
  const initialSticker =
    STICKERS.find((s) => s.id === stickerParam)?.id ??
    STICKERS.find((s) => initialPack === "all" || s.pack === initialPack)?.id ??
    STICKERS[0].id;

  const [search, setSearch] = useState("");
  const [activePack, setActivePack] = useState<"all" | StickerPack>(initialPack);
  const [selectedId, setSelectedId] = useState<string>(initialSticker);
  const [size, setSize] = useState(148);
  const [speed, setSpeed] = useState(1);
  const [stageBg, setStageBg] = useState<StageBackground>("paper");
  const [svgMarkup, setSvgMarkup] = useState("");
  const previewRef = useRef<HTMLDivElement>(null);

  function handleSelectPack(packId: "all" | StickerPack) {
    setActivePack(packId);
    const url = new URL(window.location.href);
    if (packId === "all") {
      url.searchParams.delete("pack");
    } else {
      url.searchParams.set("pack", packId);
    }
    window.history.replaceState(null, "", url.pathname + url.search);
  }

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

  useEffect(() => {
    let cancelled = false;
    const svg = previewRef.current?.querySelector("svg");
    if (!svg) {
      setSvgMarkup("");
      return;
    }

    // Inline any <image href> assets (such as .webp stickers) so exported SVGs work standalone offline.
    void serializeStandaloneSvg(svg).then((markup) => {
      if (!cancelled) {
        setSvgMarkup(markup);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [activeSticker.id, size, speed]);

  async function handleDownloadSvg() {
    let markup = svgMarkup;
    if (!markup) {
      const svg = previewRef.current?.querySelector("svg");
      if (!svg) return;
      markup = await serializeStandaloneSvg(svg);
    }
    const xmlDocument = `<?xml version="1.0" encoding="UTF-8"?>\n${markup}`;
    const blob = new Blob([xmlDocument], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${activeSticker.id}.svg`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function handleDownloadWebp() {
    let markup = svgMarkup;
    if (!markup) {
      const svg = previewRef.current?.querySelector("svg");
      if (!svg) return;
      markup = await serializeStandaloneSvg(svg);
    }

    const exportSize = Math.max(512, size * 4);
    const svgBlob = new Blob([markup], { type: "image/svg+xml;charset=utf-8" });
    const svgUrl = URL.createObjectURL(svgBlob);

    try {
      const img = new Image();
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Failed to rasterize SVG"));
        img.src = svgUrl;
      });

      const canvas = document.createElement("canvas");
      canvas.width = exportSize;
      canvas.height = exportSize;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.clearRect(0, 0, exportSize, exportSize);
      ctx.drawImage(img, 0, 0, exportSize, exportSize);

      const webpBlob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob((blob) => resolve(blob), "image/webp", 0.95)
      );
      if (!webpBlob) return;

      const ext = webpBlob.type === "image/webp" ? "webp" : "png";
      const downloadUrl = URL.createObjectURL(webpBlob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = `${activeSticker.id}.${ext}`;
      link.click();
      URL.revokeObjectURL(downloadUrl);
    } finally {
      URL.revokeObjectURL(svgUrl);
    }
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

  function renderCard(sticker: StickerItem) {
    const Comp = sticker.component;
    const isSelected = activeSticker.id === sticker.id;
    return (
      <button
        key={sticker.id}
        type="button"
        onClick={() => setSelectedId(sticker.id)}
        className={`group relative flex flex-col rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
          isSelected
            ? "border-as-accent bg-as-raised ring-2 ring-as-accent shadow-(--as-shadow-ground)"
            : "border-as-line bg-as-surface hover:border-as-accent/45 hover:bg-as-well/70"
        }`}
      >
        {isSelected && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-as-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-as-accent-text">
            Selected
          </span>
        )}
        <div className="relative flex h-42 w-full items-center justify-center rounded-xl border border-as-line-faint bg-as-well p-5">
          <Comp size={112} aria-hidden />
        </div>
        <div className="mt-3 min-w-0">
          <div className="truncate text-sm font-bold text-as-text-strong">
            {sticker.name}
          </div>
          <div className="mt-0.5 truncate font-mono text-xs text-as-text-faint">
            Sticker · {sticker.category}
          </div>
        </div>
      </button>
    );
  }

  return (
    <section
      id="workbench"
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6"
      aria-label="Sticker library and preview"
    >
      {/* Top Filter Pills + Search Pill */}
      <div className="flex flex-col gap-4 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Sticker pack filter">
          {PACKS.map((pack) => {
            const active = activePack === pack.id;
            return (
              <button
                key={pack.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectPack(pack.id)}
                className={`inline-flex h-8.5 items-center rounded-full border px-4 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "border-transparent bg-as-accent text-as-accent-text shadow-xs"
                    : "border-as-line bg-as-surface text-as-text-strong hover:border-as-accent/40 hover:bg-as-chrome"
                }`}
              >
                {pack.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-as-text-faint"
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
            className="h-9.5 w-full rounded-full border border-as-line bg-as-surface pl-10 pr-4 text-sm text-as-text-strong placeholder:text-as-text-faint focus:outline-2 focus:outline-offset-1 focus:outline-as-accent"
          />
        </div>
      </div>

      {/* Pack Sections + Preview Card */}
      <div className="mt-2 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-8 lg:col-span-7">
          {packSections.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-as-line bg-as-surface px-6 py-16 text-center">
              <p className="text-base font-semibold text-as-text-strong">
                No stickers match &ldquo;{search}&rdquo;
              </p>
              <p className="mt-1 text-sm text-as-text-faint">
                Try another keyword or clear your active pack filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  handleSelectPack("all");
                }}
                className="mt-4 inline-flex h-9 items-center rounded-full bg-as-accent px-5 text-xs font-semibold text-as-accent-text cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            packSections.map((section) => (
              <div key={section.id}>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-extrabold tracking-tight text-as-text-strong sm:text-2xl">
                    {section.label}
                  </h2>
                  <span className="font-mono text-xs text-as-text-faint">
                    {section.items.length}{" "}
                    {section.items.length === 1 ? "sticker" : "stickers"}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                  {section.items.map(renderCard)}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right: Sticker Inspector */}
        <div className="sticky top-20 overflow-hidden rounded-2xl border border-as-line bg-as-surface shadow-(--as-shadow-ground) lg:col-span-5">
          <div className="flex items-center justify-between gap-3 border-b border-as-line-faint bg-as-chrome px-4 py-3">
            <span className="whitespace-nowrap font-mono text-xs font-bold uppercase tracking-wider text-as-text-strong">
              Inspector
            </span>
            <div className="flex items-center gap-1 rounded-full border border-as-line-faint bg-as-surface p-0.5">
              {STAGE_BACKGROUNDS.map((bg) => (
                <button
                  key={bg.id}
                  type="button"
                  onClick={() => setStageBg(bg.id)}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    stageBg === bg.id
                      ? "bg-as-accent text-as-accent-text"
                      : "text-as-text hover:text-as-text-strong"
                  }`}
                >
                  {bg.label}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={previewRef}
            className={`flex min-h-72 items-center justify-center p-6 ${stageGroundClass}`}
          >
            {stickerElement}
          </div>

          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-lg bg-as-well p-1">
                  <ActiveComponent size={32} aria-hidden />
                </div>
                <div>
                  <h3 className="text-base font-bold text-as-text-strong">
                    {activeSticker.name}
                  </h3>
                  <p className="font-mono text-xs text-as-text-faint">
                    &lt;{activeSticker.componentName} /&gt;
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-as-well px-3 py-1 text-xs font-semibold text-as-text-strong">
                {PACKS.find((pack) => pack.id === activeSticker.pack)?.label}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-1.5 rounded-xl bg-as-well p-3">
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

              <label className="flex flex-col gap-1.5 rounded-xl bg-as-well p-3">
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

            <div className="overflow-hidden rounded-xl border border-as-line-faint bg-as-well">
              <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-5 text-as-text-strong">
                <code>{tsxSnippet}</code>
              </pre>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <CopyButton
                text={tsxSnippet}
                label="Copy TSX"
                variant="primary"
                className="rounded-full px-5 font-bold"
              />
              {svgMarkup && (
                <>
                  <CopyButton
                    text={svgMarkup}
                    label="Copy SVG"
                    className="rounded-full px-4"
                  />
                  <button
                    type="button"
                    onClick={handleDownloadSvg}
                    className="inline-flex h-8.5 items-center justify-center gap-1.5 rounded-full border border-as-line bg-as-surface px-4 text-xs font-medium text-as-text-strong hover:bg-as-chrome cursor-pointer"
                  >
                    <span>↓ Download SVG</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadWebp}
                    className="inline-flex h-8.5 items-center justify-center gap-1.5 rounded-full border border-as-line bg-as-surface px-4 text-xs font-medium text-as-text-strong hover:bg-as-chrome cursor-pointer"
                  >
                    <span>↓ Download WebP</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

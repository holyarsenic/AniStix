
<div align="center">

```text
     _    _   _ ___ ____ _____ _____  __
    / \  | \ | |_ _/ ___|_   _|_ _\ \/ /
   / _ \ |  \| || |\___ \ | |  | |\  /
  / ___ \| |\  || | ___) || |  | |/  \
 /_/   \_\_| \_|___|____/ |_| |___/_/\_\

     ✦ ANIME STICKERS // Y2K WEB ✦
```

**Anime stickers for a web with personality.**

![React](https://img.shields.io/badge/REACT-00E5FF?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TYPESCRIPT-C4A7FF?style=for-the-badge&logo=typescript&logoColor=black)
![Open Source](https://img.shields.io/badge/OPEN_SOURCE-FF8ACD?style=for-the-badge)

`✦ COLLECT // CUSTOMIZE // COPY // REPEAT ✦`

</div>

---

## [01] // WHAT IS ANISTIX?

**AniStix** is an open-source anime sticker library for React and Next.js interfaces. A little internet nostalgia, a little manga energy, and a whole lot of personality.

Browse expressive characters, anime punchlines, logos and developer-themed stickers. Drop them into portfolios, landing pages, dashboards or whatever you're building next.

## [02] // STICKER SELECT

| PACK | COMPONENTS |
| :--- | :--- |
| ✦ Arcane | `Arcane` |
| ✦ Halftone | `Jinx`, `PixelPop`, `Nyx`, `Snap`, `Kiri`, `Wraith` |
| ✦ Logos | `StrawHat` |
| ✦ Punchlines | `Nah`, `Huh`, `NahLarp`, `LiveOrDie`, `BestLife`, `HelpingTheWeak`, `MyEnemiesAreMany` |
| ✦ Git Bot | `GitBotWave`, `GitBotError`, `GitBotLove` |

## [03] // THE WORKBENCH

- **Find** — Search stickers and filter by pack.
- **Preview** — Switch between paper, studio and grid backgrounds.
- **Customize** — Adjust sticker size and preview speed.
- **Copy** — Grab ready-to-use React TSX snippets.
- **Export** — Copy or download SVGs for supported stickers.
- **Integrate** — Use typed React components and SVG or WebP artwork.

## [04] // PLUG INTO YOUR UI

When the package is available on npm:

```bash
pnpm add anistix
```

or

```bash
npm install anistix
```

### ✦ Import all stickers

```tsx
import {
  // Arcane
  Arcane,

  // Halftone
  Jinx,
  PixelPop,
  Nyx,
  Snap,
  Kiri,
  Wraith,

  // Logos
  StrawHat,

  // Punchlines
  Nah,
  Huh,
  NahLarp,
  LiveOrDie,
  BestLife,
  HelpingTheWeak,
  MyEnemiesAreMany,

  // Git Bot
  GitBotWave,
  GitBotError,
  GitBotLove,
} from "anistix";
```

### ✦ ARCANE

```tsx
import { Arcane } from "anistix";

export default function StickerPack() {
  return (
    <div>
      <Arcane size={120} />
    </div>
  );
}
```

### ✦ HALFTONE

```tsx
import { Jinx, PixelPop, Nyx, Snap, Kiri, Wraith } from "anistix";

export default function StickerPack() {
  return (
    <div>
      <Jinx size={120} />
      <PixelPop size={120} />
      <Nyx size={120} />
      <Snap size={120} />
      <Kiri size={120} />
      <Wraith size={120} />
    </div>
  );
}
```

### ✦ LOGOS

```tsx
import { StrawHat } from "anistix";

export default function StickerPack() {
  return (
    <div>
      <StrawHat size={120} />
    </div>
  );
}
```

### ✦ PUNCHLINES

```tsx
import {
  Nah,
  Huh,
  NahLarp,
  LiveOrDie,
  BestLife,
  HelpingTheWeak,
  MyEnemiesAreMany,
} from "anistix";

export default function StickerPack() {
  return (
    <div>
      <Nah size={120} />
      <Huh size={120} />
      <NahLarp size={120} />
      <LiveOrDie size={120} />
      <BestLife size={120} />
      <HelpingTheWeak size={120} />
      <MyEnemiesAreMany size={120} />
    </div>
  );
}
```

### ✦ GIT BOT

```tsx
import {
  GitBotWave,
  GitBotError,
  GitBotLove,
} from "anistix";

export default function StickerPack() {
  return (
    <div>
      <GitBotWave size={120} />
      <GitBotError size={120} />
      <GitBotLove size={120} />
    </div>
  );
}
```

### ✦ CUSTOMIZE YOUR STICKERS

```tsx
import { Jinx } from "anistix";

export default function CustomSticker() {
  return (
    <Jinx
      size={160}
      className="my-sticker"
    />
  );
}
```

### ✦ RAW ARTWORK IMPORTS

Use the artwork directly through its source exports.

```tsx
import {
  arcaneSrc,
  jinxSrc,
  pixelPopSrc,
  nyxSrc,
  snapSrc,
  kiriSrc,
  wraithSrc,
  strawHatSrc,
} from "anistix";
```

## [05] // BOOT SEQUENCE

Clone the repository.

```bash
git clone https://github.com/holyarsenic/AniStix.git
cd AniStix
```

Install dependencies.

```bash
pnpm install
```

Start the development server.

```bash
pnpm dev
```

Open [localhost:3000](http://localhost:3000) to explore the sticker workbench.

```bash
pnpm build
pnpm lint
```

## [06] // SYSTEM CONFIG

![Next.js](https://img.shields.io/badge/NEXT.JS-000000?style=for-the-badge&logo=nextdotjs)
![React](https://img.shields.io/badge/REACT-00E5FF?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TYPESCRIPT-C4A7FF?style=for-the-badge&logo=typescript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/TAILWIND-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=black)
![pnpm](https://img.shields.io/badge/PNPM-FFD580?style=for-the-badge&logo=pnpm&logoColor=black)

### ✦ DIRECTORY

```text
AniStix/
├── packages/
│   └── anistix/        # Anime sticker library
├── src/                # Web app and workbench
├── package.json
└── pnpm-workspace.yaml
```

## [07] // CREDITS

Package License: **MIT**

Third-party characters and artwork may have separate rights.

Inspired by [Stick It Up](https://stickitupx.com).

---

<div align="center">

`★ NO BORING INTERFACES ALLOWED ★`

**✦ STAY PIXELATED. STAY ANIMATED. ✦**

`// END OF TRANSMISSION_`

</div>

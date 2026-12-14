
<div align="center">

<img src="./src/app/icon.svg" alt="AniStix logo" width="84" height="84" />

```text
     _    _   _ ___ ____ _____ _____  __
    / \  | \ | |_ _/ ___|_   _|_ _\ \/ /
   / _ \ |  \| || |\___ \ | |  | |\  /
  / ___ \| |\  || | ___) || |  | |/  \
 /_/   \_\_| \_|___|____/ |_| |___/_/\_\

     ✦ ANIME STICKERS FOR REACT UI ✦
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

Browse Ronin Warriors, Quotes & Memes, Dev & Coding reactions, Halftone Pop characters, Streetwear, Git Bot stickers, and Badges & Props. Drop them into portfolios, landing pages, dashboards or whatever you're building next.

## [02] // STICKER SELECT

| PACK | COMPONENTS |
| :--- | :--- |
| ✦ Ronin Warriors | `AshenVow`, `Dreadveil`, `Duskguard`, `GraveSilk`, `HollowBell`, `IronHush`, `Kiri`, `Wraith`, `Nightblade`, `Akari`, `Saya`, `Rei`, `Ryujin`, `Fenrir` |
| ✦ Quotes & Memes | `Nah`, `LiveOrDie`, `HelpingTheWeak`, `BestLife`, `NahLarp`, `Huh`, `MyEnemiesAreMany` |
| ✦ Dev & Coding | `Buffering`, `LastBug`, `FinallyFixed`, `CaughtABug`, `CodeTangle`, `NoodlePanic`, `Kickflip`, `Pitstop` |
| ✦ Halftone Pop | `Jinx`, `Nyx`, `Snap`, `PixelPop`, `Kael`, `Riven`, `Lyra`, `Freya`, `Vesper`, `Astra`, `Valkyr`, `Pyre`, `Kain` |
| ✦ Streetwear | `Sable`, `SableHood`, `SableEcho`, `SableDusk`, `SableChrome`, `SableAsh`, `SableMint`, `SableIndigo`, `SableRuby`, `SableJade`, `SableAmber`, `SableFrost`, `SableRose` |
| ✦ Git Bot | `GitBotWave`, `GitBotError`, `GitBotLove` |
| ✦ Badges & Props | `StrawHat`, `CinderEdge`, `ScarletCross`, `ZombieSnarl` |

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
  // Ronin
  AshenVow,
  Dreadveil,
  Duskguard,
  GraveSilk,
  HollowBell,
  IronHush,
  Kiri,
  Wraith,
  Nightblade,

  // Punchlines
  Nah,
  LiveOrDie,
  HelpingTheWeak,
  BestLife,
  NahLarp,
  Huh,
  MyEnemiesAreMany,

  // Dev Life
  Buffering,
  LastBug,
  FinallyFixed,
  CaughtABug,
  CodeTangle,
  NoodlePanic,
  Kickflip,
  Pitstop,

  // Halftone
  Jinx,
  Nyx,
  Snap,
  PixelPop,

  // Git Bot
  GitBotWave,
  GitBotError,
  GitBotLove,

  // Relics
  StrawHat,
  CinderEdge,
  ScarletCross,
  ZombieSnarl,
} from "anistix";
```

### ✦ RONIN

```tsx
import { AshenVow, Dreadveil, Duskguard } from "anistix";

export default function StickerPack() {
  return (
    <div>
      <AshenVow size={120} />
      <Dreadveil size={120} />
      <Duskguard size={120} />
    </div>
  );
}
```

### ✦ PUNCHLINES

```tsx
import { Nah, LiveOrDie, HelpingTheWeak } from "anistix";

export default function StickerPack() {
  return (
    <div>
      <Nah size={120} />
      <LiveOrDie size={120} />
      <HelpingTheWeak size={120} />
    </div>
  );
}
```

### ✦ DEV LIFE

```tsx
import { Buffering, LastBug, FinallyFixed } from "anistix";

export default function StickerPack() {
  return (
    <div>
      <Buffering size={120} />
      <LastBug size={120} />
      <FinallyFixed size={120} />
    </div>
  );
}
```

### ✦ HALFTONE

```tsx
import { Jinx, Nyx, Snap } from "anistix";

export default function StickerPack() {
  return (
    <div>
      <Jinx size={120} />
      <Nyx size={120} />
      <Snap size={120} />
    </div>
  );
}
```

### ✦ STREETWEAR

```tsx
import { Sable, SableHood, SableChrome } from "anistix";

export default function StickerPack() {
  return (
    <div>
      <Sable size={120} />
      <SableHood size={120} />
      <SableChrome size={120} />
    </div>
  );
}
```

### ✦ GIT BOT

```tsx
import { GitBotWave, GitBotError, GitBotLove } from "anistix";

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

### ✦ BADGES & PROPS

```tsx
import { StrawHat, CinderEdge, ScarletCross } from "anistix";

export default function StickerPack() {
  return (
    <div>
      <StrawHat size={120} />
      <CinderEdge size={120} />
      <ScarletCross size={120} />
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

Use a `Src` export when you need the transparent WebP as an image source. The React sticker components add the white SVG outline.

```tsx
import { cinderEdgeSrc } from "anistix";

export default function Artwork() {
  return <img src={cinderEdgeSrc} alt="Cinder Edge" width={120} height={120} />;
}
```

With a bundler that supports WebP imports, you can also import the asset directly.

```tsx
import nightbladeArtwork from "anistix/stickers/nightblade.webp";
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
---

<div align="center">

`★ NO BORING INTERFACES ALLOWED ★`

**✦ STAY PIXELATED. STAY ANIMATED. ✦**

`// END OF TRANSMISSION_`

</div>

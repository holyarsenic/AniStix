<p align="center">
  <img src="./public/hero-anistix-sticker.webp" alt="AniStix — Expressive anime stickers for React & Next.js" width="560" />
</p>

<p align="center">
  <img src="./src/app/icon.svg" alt="AniStix logo" width="22" height="22" align="absmiddle" /> &nbsp;|&nbsp; <strong>ANISTIX</strong>
</p>

<p align="center">
  <strong>62 expressive anime, manga, and Y2K stickers for React &amp; Next.js.</strong>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/anistix"><img src="https://img.shields.io/badge/npm-anistix-c81e1e?style=for-the-badge&logo=npm&logoColor=white&labelColor=09090b" alt="npm package" /></a>
  <img src="https://img.shields.io/badge/React-18%2B%20%2F%2019-1d4ed8?style=for-the-badge&logo=react&logoColor=white&labelColor=09090b" alt="React 18+ / 19" />
  <img src="https://img.shields.io/badge/Next.js-App%20Router-1d4ed8?style=for-the-badge&logo=nextdotjs&logoColor=white&labelColor=09090b" alt="Next.js App Router" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-c81e1e?style=for-the-badge&labelColor=09090b" alt="MIT License" /></a>
</p>

<p align="center">
  <a href="#installation">Installation</a> &middot;
  <a href="#quick-usage">Quick Usage</a> &middot;
  <a href="#sticker-packs">Sticker Packs</a> &middot;
  <a href="#contributing">Contributing</a>
</p>

---

## What is AniStix?

**AniStix** is an open-source anime sticker library for React and Next.js interfaces. It brings 62 expressive anime, manga, halftone, streetwear, and developer stickers into your app as tree-shakeable ESM components — with live customization, one-click TSX copy, and WebP/SVG downloads on the website.

## Watch the Demo

<p align="center">
  <a href="./.github/assets/anistix-promo.mp4">
    <img src="./.github/assets/anistix-promo-poster.webp" alt="Watch the 30-second AniStix demo video" width="720" />
  </a>
</p>

## Installation

Install `anistix` with your preferred package manager:

```bash
pnpm add anistix
```

```bash
npm install anistix
```

```bash
yarn add anistix
```

```bash
bun add anistix
```

## Quick Usage

Import any sticker by its PascalCase name and render it in your React or Next.js app:

```tsx
import { Jinx } from "anistix";

export function App() {
  return <Jinx size={120} className="animate-bounce" />;
}
```

### Supported Props

Every sticker component accepts `StickerProps` (which extends standard `SVGProps<SVGSVGElement>`):

| Prop | Type | Description |
| :--- | :--- | :--- |
| `size` | `number \| string` | Sets both width and height of the sticker. |
| `width` | `number \| string` | Optional custom width override. |
| `height` | `number \| string` | Optional custom height override. |
| `className` | `string` | Add Tailwind CSS or custom classes for styling and animations. |

## Why AniStix is Lightweight

- Ships as tree-shakeable ESM with `sideEffects: false`
- Zero external runtime dependencies
- Only the stickers you import are bundled into your app
- Works cleanly with Next.js App Router Server Components and SSR

## Sticker Packs

| Pack | Stickers |
| :--- | :--- |
| **Ronin Warriors** | `AshenVow`, `Dreadveil`, `Duskguard`, `GraveSilk`, `HollowBell`, `IronHush`, `Kiri`, `Wraith`, `Nightblade`, `Akari`, `Saya`, `Rei`, `Ryujin`, `Fenrir` |
| **Quotes & Memes** | `Nah`, `LiveOrDie`, `HelpingTheWeak`, `BestLife`, `NahLarp`, `Huh`, `MyEnemiesAreMany` |
| **Dev & Coding** | `Buffering`, `LastBug`, `FinallyFixed`, `CaughtABug`, `CodeTangle`, `NoodlePanic`, `Kickflip`, `Pitstop` |
| **Halftone Pop** | `Jinx`, `Nyx`, `Snap`, `PixelPop`, `Kael`, `Riven`, `Lyra`, `Freya`, `Vesper`, `Astra`, `Valkyr`, `Pyre`, `Kain` |
| **Streetwear** | `Sable`, `SableHood`, `SableEcho`, `SableDusk`, `SableChrome`, `SableAsh`, `SableMint`, `SableIndigo`, `SableRuby`, `SableJade`, `SableAmber`, `SableFrost`, `SableRose` |
| **Git Bot** | `GitBotWave`, `GitBotError`, `GitBotLove` |
| **Badges & Props** | `StrawHat`, `CinderEdge`, `ScarletCross`, `ZombieSnarl` |

## Project Structure

- `src/` — Next.js website and interactive sticker workbench
- `packages/anistix/` — Reusable `anistix` React sticker library
- `packages/anistix/src/index.ts` — Public package exports
- `packages/anistix/src/assets/` — Sticker artwork

## Local Development

Use `pnpm` for all workspace commands:

```bash
# Install dependencies
pnpm install --frozen-lockfile

# Start the website dev server
pnpm dev

# Run ESLint
pnpm lint

# Run TypeScript type checks
pnpm exec tsc --noEmit

# Build the sticker package
pnpm --filter anistix build

# Run the full production build
pnpm build
```

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and our [Code of Conduct](./CODE_OF_CONDUCT.md) before opening a pull request.

## License

MIT License — see [LICENSE](./LICENSE) for details.

<p align="center">
  <img src="./public/footer-anistix-fire.webp" alt="AniStix flames" width="100%" />
</p>

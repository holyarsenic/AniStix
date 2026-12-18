import Image from "next/image";
import { CopyButton } from "./CopyButton";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-30 px-4 pt-3 sm:px-6">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 rounded-2xl border border-as-line-faint bg-as-canvas/95 px-4 shadow-sm backdrop-blur-md">
        <a href="#" className="group flex items-center gap-2.5">
          <Image
            src="/icon.svg"
            alt="AniStix logo"
            height={30}
            width={30}
            className="size-8 rounded-lg border border-as-line transition-transform duration-150 group-hover:-rotate-6"
          />
          <span className="text-base font-black tracking-tight uppercase text-as-text-strong">
            AniStix
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-xl bg-as-well p-1 text-xs font-semibold text-as-text sm:flex"
        >
          <a
            href="#workbench"
            className="rounded-lg px-3 py-1.5 hover:bg-as-surface hover:text-as-text-strong"
          >
            Stickers
          </a>
          <a
            href="https://github.com/holyarsenic/AniStix"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg px-3 py-1.5 hover:bg-as-surface hover:text-as-text-strong"
          >
            GitHub
          </a>
          <a
            href="https://www.npmjs.com/package/anistix"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg px-3 py-1.5 hover:bg-as-surface hover:text-as-text-strong"
          >
            npm ↗
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <CopyButton
            text="pnpm add anistix"
            label="pnpm add anistix"
            copiedLabel="Copied!"
            className="hidden sm:inline-flex rounded-xl font-mono"
          />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

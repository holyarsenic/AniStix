import { FloatingStickerRibbon } from "@/components/FloatingStickerRibbon";
import { ForestBackdrop } from "@/components/ForestBackdrop";
import { GardenHero } from "@/components/GardenHero";
import { LivingGardenMeadow } from "@/components/LivingGardenMeadow";
import { Navbar } from "@/components/Navbar";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <ForestBackdrop />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />

        <main className="flex-1 pb-44 sm:pb-52">
          <GardenHero stickerCount={62} />

          <FloatingStickerRibbon />
        </main>

        <footer
          className="pointer-events-none fixed inset-x-0 bottom-0 z-20"
          aria-label="Living garden footer"
        >
          <LivingGardenMeadow />
        </footer>
      </div>
    </div>
  );
}

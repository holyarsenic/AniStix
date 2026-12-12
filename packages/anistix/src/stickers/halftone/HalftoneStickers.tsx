import freyaArtwork from "../../assets/freya.webp";
import jinxArtwork from "../../assets/jinx.webp";
import kaelArtwork from "../../assets/kael.webp";
import lyraArtwork from "../../assets/lyra.webp";
import nyxArtwork from "../../assets/nyx.webp";
import pixelPopArtwork from "../../assets/pixel-pop.webp";
import rivenArtwork from "../../assets/riven.webp";
import sableArtwork from "../../assets/sable.webp";
import snapArtwork from "../../assets/snap.webp";
import vesperArtwork from "../../assets/vesper.webp";
import zombieSnarlArtwork from "../../assets/zombie-snarl.webp";
import { createRasterSticker } from "../RasterSticker";

const freya = createRasterSticker(freyaArtwork, "Freya Sticker");
const jinx = createRasterSticker(jinxArtwork, "Jinx Sticker");
const kael = createRasterSticker(kaelArtwork, "Kael Sticker");
const lyra = createRasterSticker(lyraArtwork, "Lyra Sticker");
const nyx = createRasterSticker(nyxArtwork, "Nyx Sticker");
const pixelPop = createRasterSticker(pixelPopArtwork, "Pixel Pop Sticker");
const riven = createRasterSticker(rivenArtwork, "Riven Sticker");
const sable = createRasterSticker(sableArtwork, "Sable Sticker");
const snap = createRasterSticker(snapArtwork, "Snap Sticker");
const vesper = createRasterSticker(vesperArtwork, "Vesper Sticker");
const zombieSnarl = createRasterSticker(zombieSnarlArtwork, "Zombie Snarl Sticker");

export const freyaSrc = freya.src;
export const Freya = freya.Sticker;

export const jinxSrc = jinx.src;
export const Jinx = jinx.Sticker;

export const kaelSrc = kael.src;
export const Kael = kael.Sticker;

export const lyraSrc = lyra.src;
export const Lyra = lyra.Sticker;

export const nyxSrc = nyx.src;
export const Nyx = nyx.Sticker;

export const pixelPopSrc = pixelPop.src;
export const PixelPop = pixelPop.Sticker;

export const rivenSrc = riven.src;
export const Riven = riven.Sticker;

export const sableSrc = sable.src;
export const Sable = sable.Sticker;

export const snapSrc = snap.src;
export const Snap = snap.Sticker;

export const vesperSrc = vesper.src;
export const Vesper = vesper.Sticker;

export const zombieSnarlSrc = zombieSnarl.src;
export const ZombieSnarl = zombieSnarl.Sticker;

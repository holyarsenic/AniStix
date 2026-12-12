import jinxArtwork from "../../assets/jinx.webp";
import nyxArtwork from "../../assets/nyx.webp";
import pixelPopArtwork from "../../assets/pixel-pop.webp";
import snapArtwork from "../../assets/snap.webp";
import zombieSnarlArtwork from "../../assets/zombie-snarl.webp";
import { createRasterSticker } from "../RasterSticker";

const jinx = createRasterSticker(jinxArtwork, "Jinx Sticker");
const nyx = createRasterSticker(nyxArtwork, "Nyx Sticker");
const pixelPop = createRasterSticker(pixelPopArtwork, "Pixel Pop Sticker");
const snap = createRasterSticker(snapArtwork, "Snap Sticker");
const zombieSnarl = createRasterSticker(zombieSnarlArtwork, "Zombie Snarl Sticker");

export const jinxSrc = jinx.src;
export const Jinx = jinx.Sticker;

export const nyxSrc = nyx.src;
export const Nyx = nyx.Sticker;

export const pixelPopSrc = pixelPop.src;
export const PixelPop = pixelPop.Sticker;

export const snapSrc = snap.src;
export const Snap = snap.Sticker;

export const zombieSnarlSrc = zombieSnarl.src;
export const ZombieSnarl = zombieSnarl.Sticker;

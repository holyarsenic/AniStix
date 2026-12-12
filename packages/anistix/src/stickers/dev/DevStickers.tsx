import bufferingArtwork from "../../assets/buffering.webp";
import caughtABugArtwork from "../../assets/caught-a-bug.webp";
import codeTangleArtwork from "../../assets/code-tangle.webp";
import finallyFixedArtwork from "../../assets/finally-fixed.webp";
import kickflipArtwork from "../../assets/kickflip.webp";
import lastBugArtwork from "../../assets/last-bug.webp";
import noodlePanicArtwork from "../../assets/noodle-panic.webp";
import pitstopArtwork from "../../assets/pitstop.webp";
import { createRasterSticker } from "../RasterSticker";

const buffering = createRasterSticker(bufferingArtwork, "Buffering Sticker");
const caughtABug = createRasterSticker(caughtABugArtwork, "Caught a Bug Sticker");
const codeTangle = createRasterSticker(codeTangleArtwork, "Code Tangle Sticker");
const finallyFixed = createRasterSticker(finallyFixedArtwork, "Finally Fixed Sticker");
const kickflip = createRasterSticker(kickflipArtwork, "Kickflip Sticker");
const lastBug = createRasterSticker(lastBugArtwork, "Last Bug Sticker");
const noodlePanic = createRasterSticker(noodlePanicArtwork, "Noodle Panic Sticker");
const pitstop = createRasterSticker(pitstopArtwork, "Pitstop Sticker");

export const bufferingSrc = buffering.src;
export const Buffering = buffering.Sticker;

export const caughtABugSrc = caughtABug.src;
export const CaughtABug = caughtABug.Sticker;

export const codeTangleSrc = codeTangle.src;
export const CodeTangle = codeTangle.Sticker;

export const finallyFixedSrc = finallyFixed.src;
export const FinallyFixed = finallyFixed.Sticker;

export const kickflipSrc = kickflip.src;
export const Kickflip = kickflip.Sticker;

export const lastBugSrc = lastBug.src;
export const LastBug = lastBug.Sticker;

export const noodlePanicSrc = noodlePanic.src;
export const NoodlePanic = noodlePanic.Sticker;

export const pitstopSrc = pitstop.src;
export const Pitstop = pitstop.Sticker;

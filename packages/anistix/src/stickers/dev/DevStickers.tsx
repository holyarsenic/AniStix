import bufferingArtwork from "../../assets/buffering.webp";
import kickflipArtwork from "../../assets/kickflip.webp";
import noodlePanicArtwork from "../../assets/noodle-panic.webp";
import pitstopArtwork from "../../assets/pitstop.webp";
import quietCodeArtwork from "../../assets/quiet-code.webp";
import { createRasterSticker } from "../RasterSticker";

const buffering = createRasterSticker(bufferingArtwork, "Buffering Sticker");
const kickflip = createRasterSticker(kickflipArtwork, "Kickflip Sticker");
const noodlePanic = createRasterSticker(noodlePanicArtwork, "Noodle Panic Sticker");
const pitstop = createRasterSticker(pitstopArtwork, "Pitstop Sticker");
const quietCode = createRasterSticker(quietCodeArtwork, "Quiet Code Sticker");

export const bufferingSrc = buffering.src;
export const Buffering = buffering.Sticker;

export const kickflipSrc = kickflip.src;
export const Kickflip = kickflip.Sticker;

export const noodlePanicSrc = noodlePanic.src;
export const NoodlePanic = noodlePanic.Sticker;

export const pitstopSrc = pitstop.src;
export const Pitstop = pitstop.Sticker;

export const quietCodeSrc = quietCode.src;
export const QuietCode = quietCode.Sticker;

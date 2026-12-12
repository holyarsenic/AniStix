import React from "react";
import artwork from "../../assets/violet-gaze.webp";
import type { StickerProps } from "../../types";
import { RasterSticker } from "../RasterSticker";

export const violetGazeSrc =
  typeof artwork === "string" ? artwork : artwork.src;

export function VioletGaze(props: StickerProps) {
  return (
    <RasterSticker
      src={violetGazeSrc}
      label="Violet Gaze Sticker"
      {...props}
    />
  );
}

import React from "react";
import artwork from "../../assets/rooftop-echo.webp";
import type { StickerProps } from "../../types";
import { RasterSticker } from "../RasterSticker";

export const rooftopEchoSrc =
  typeof artwork === "string" ? artwork : artwork.src;

export function RooftopEcho(props: StickerProps) {
  return (
    <RasterSticker
      src={rooftopEchoSrc}
      label="Rooftop Echo Sticker"
      {...props}
    />
  );
}

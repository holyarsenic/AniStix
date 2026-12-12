import React, { useId } from "react";
import type { StickerProps } from "../types";

export type AssetImport = string | { src: string };

interface RasterStickerProps extends StickerProps {
  src: string;
  label: string;
  backdrop?: React.ReactNode;
  roundedOutline?: boolean;
}

// Shared SVG wrapper for raster (.webp) stickers with a die-cut white outline.

export function RasterSticker({
  src,
  label,
  backdrop,
  roundedOutline = false,
  size = 120,
  width = size,
  height = size,
  ...props
}: RasterStickerProps) {
  const filterId = useId();

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 120 120"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
      {...props}
    >
      <defs>
        <filter id={filterId} x="-15%" y="-15%" width="130%" height="130%">
          {roundedOutline ? (
            <>
              <feMorphology
                in="SourceAlpha"
                operator="dilate"
                radius="2.5"
                result="spread"
              />
              <feGaussianBlur in="spread" stdDeviation="1.15" result="softAlpha" />
              <feComponentTransfer in="softAlpha" result="dilated">
                <feFuncA type="linear" slope="12" intercept="-3" />
              </feComponentTransfer>
            </>
          ) : (
            <feMorphology in="SourceAlpha" operator="dilate" radius="3" result="dilated" />
          )}
          <feFlood floodColor="#ffffff" floodOpacity="1" result="white" />
          <feComposite
            in="white"
            in2="dilated"
            operator="in"
            result="outline"
          />
          <feMerge>
            <feMergeNode in="outline" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {backdrop}
      <image
        href={src}
        x="6"
        y="6"
        width="108"
        height="108"
        filter={`url(#${filterId})`}
      />
    </svg>
  );
}

export function resolveSrc(artwork: AssetImport) {
  return typeof artwork === "string" ? artwork : artwork.src;
}

export function createRasterSticker(
  artwork: AssetImport,
  label: string,
  { roundedOutline = false }: Pick<RasterStickerProps, "roundedOutline"> = {},
) {
  const src = resolveSrc(artwork);
  function Sticker(props: StickerProps) {
    return <RasterSticker src={src} label={label} {...props} roundedOutline={roundedOutline} />;
  }
  return { src, Sticker };
}

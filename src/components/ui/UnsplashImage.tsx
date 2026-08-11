"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { unsplashUrl, type UnsplashKey } from "@/data/images";

type UnsplashImageProps = Omit<ImageProps, "src"> & {
  photo: UnsplashKey;
  sourceWidth?: number;
  quality?: number;
};

export function UnsplashImage({
  photo,
  sourceWidth = 1600,
  quality = 80,
  alt,
  className,
  ...rest
}: UnsplashImageProps) {
  const [failed, setFailed] = useState(false);

  const fallbackHeight = Math.round(sourceWidth * 0.6);
  const src = failed
    ? `https://picsum.photos/seed/${encodeURIComponent(photo)}/${sourceWidth}/${fallbackHeight}`
    : unsplashUrl(photo, sourceWidth, quality);

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      unoptimized
      {...rest}
    />
  );
}

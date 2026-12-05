"use client";

import Image, { type ImageProps } from "next/image";
import { useState, type CSSProperties } from "react";
import { paintPoster } from "@/features/products/poster";

// next/image that paints a poster version of itself once loaded.
// CSS (poster-image) shows it in Strip only; Office keeps the original photo.
export function PosterImage({ className, alt, ...props }: ImageProps) {
  const [poster, setPoster] = useState<string | null>(null);

  return (
    <Image
      {...props}
      alt={alt}
      className={`poster-image ${className ?? ""}`}
      style={
        poster
          ? ({ "--poster": `url("${poster}")` } as CSSProperties)
          : undefined
      }
      onLoad={(event) => setPoster(paintPoster(event.currentTarget))}
    />
  );
}

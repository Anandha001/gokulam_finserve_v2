"use client";

import { useState, type ReactNode } from "react";
import Image, { type ImageProps } from "next/image";

/**
 * next/image wrapper that swaps in a fallback node if the file fails to load.
 * A broken image icon never reaches the page.
 */
export function SafeImage({
  fallback,
  alt,
  ...props
}: Omit<ImageProps, "alt"> & { alt: string; fallback: ReactNode }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return <Image {...props} alt={alt} onError={() => setFailed(true)} />;
}

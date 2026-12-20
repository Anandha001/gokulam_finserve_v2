"use client";

import { useState, type ReactNode } from "react";
import Image, { type ImageProps } from "next/image";
import { withBasePath } from "@/data/site";

/**
 * next/image wrapper that prefixes local paths with `SITE.basePath` (for GitHub Pages subpaths)
 * and swaps in a fallback node if the file fails to load.
 */
export function SafeImage({
  fallback,
  alt,
  src,
  ...props
}: Omit<ImageProps, "alt"> & { alt: string; fallback: ReactNode }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  const resolvedSrc = typeof src === "string" ? withBasePath(src) : src;
  return <Image {...props} src={resolvedSrc} alt={alt} onError={() => setFailed(true)} />;
}

import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { THEME_COLORS } from "@/lib/theme";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.legalName,
    description: SITE.shortDescription,
    start_url: "/",
    display: "standalone",
    background_color: THEME_COLORS.canvas,
    theme_color: THEME_COLORS.navy,
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}

import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE.url.replace(/\/$/, "");
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${baseUrl}/images/hero-wealth.png`,
        `${baseUrl}/images/family-legacy.png`,
        `${baseUrl}/images/wealth-strategy.png`,
      ],
    },
  ];
}

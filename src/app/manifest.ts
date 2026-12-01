import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#08090C",
    theme_color: "#08090C",
    icons: [
      { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icon.svg`, sizes: "any", type: "image/svg+xml" },
      { src: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/apple-icon`, sizes: "180x180", type: "image/png" },
    ],
  };
}

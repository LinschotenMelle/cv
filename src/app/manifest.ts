import type { MetadataRoute } from "next";
import { BRAND_BLUE, BRAND_PAPER, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Melle",
    description: SITE_DESCRIPTION,
    lang: "nl",
    start_url: "/",
    display: "browser",
    background_color: BRAND_PAPER,
    theme_color: BRAND_BLUE,
    icons: [{ src: "/icon.svg", type: "image/svg+xml", sizes: "any" }],
  };
}

import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "LuxVA - Grow Your Social Media Accounts",
    short_name: "LuxVA",
    description: "Full-service social media management: content, community, analytics — all handled for you. Grow your brand on Instagram, TikTok & LinkedIn.",
    start_url: "/",
    display: "standalone",
    background_color: "#0d0f1a",
    theme_color: "#7c3aed",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    orientation: "portrait",
    scope: "/",
    lang: "en",
    categories: ["social", "marketing", "business", "productivity"],
  };
}



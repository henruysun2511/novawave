import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://novawave.vercel.app").replace(/\/$/, "");
  return ["", "/about", "/album", "/artist", "/genre", "/news", "/plan", "/playlist", "/product", "/room"].map((path) => ({ url: `${base}${path}` }));
}

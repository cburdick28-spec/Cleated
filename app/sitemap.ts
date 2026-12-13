import type { MetadataRoute } from "next";

const PAGES = ["", "/kickoff", "/customize", "/gallery", "/teams", "/about", "/send-in", "/sizing", "/returns"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({
    url: `https://cleated.vercel.app${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}

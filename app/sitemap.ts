import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://padma-darshan-protfolio.vercel.app/", changeFrequency: "monthly", priority: 1 }];
}

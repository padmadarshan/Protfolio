import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: "https://padma-darshan-protfolio.vercel.app/sitemap.xml" };
}

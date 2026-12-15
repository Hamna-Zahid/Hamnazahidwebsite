import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    host: "https://hamnazahid.com",
    rules: {
      userAgent: "*",
      allow: "/"
    },
    sitemap: "https://hamnazahid.com/sitemap.xml"
  };
}

import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://hamnazahid.com",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1
    },
    { url: "https://hamnazahid.com/expertise/production-data-platforms", lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: "https://hamnazahid.com/expertise/applied-machine-learning", lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: "https://hamnazahid.com/expertise/llmops-retrieval-systems", lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 }
  ];
}

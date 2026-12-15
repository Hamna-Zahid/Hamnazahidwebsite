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
    ,
    ...[
      "ai-infrastructure-maintenance",
      "fractional-ai-infrastructure-engineer",
      "freelance-ai-infrastructure-engineer",
      "llmops-consultant",
      "rag-pipeline-maintenance",
      "ai-production-support-retainer",
      "hire-ai-engineer-for-startup"
    ].map((slug) => ({
      url: `https://hamnazahid.com/services/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.9
    })),
    { url: "https://hamnazahid.com/guides/ai-infrastructure-for-startups", lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
    ...[
      "how-ai-infrastructure-is-designed",
      "10-ai-infrastructure-pitfalls",
      "cut-llm-costs",
      "optimize-quality-without-raising-cost",
      "monitor-an-llm-app",
      "rag-in-production",
      "fractional-vs-full-time-ai-infrastructure-engineer",
      "ai-infrastructure-maintenance-checklist",
      "ai-infrastructure-retainer",
      "ai-infrastructure-incident-postmortem"
    ].map((slug) => ({
      url: `https://hamnazahid.com/guides/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8
    }))
  ];
}

import type { MetadataRoute } from "next";

const aiCrawlers = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-Web", "Claude-SearchBot", "anthropic-ai", "CCBot", "Google-Extended", "PerplexityBot", "Perplexity-User", "Bytespider", "Applebot-Extended", "Meta-ExternalAgent", "Meta-ExternalFetcher", "Amazonbot", "cohere-ai", "Diffbot", "ImagesiftBot", "YouBot", "Timpibot", "omgili", "omgilibot", "DuckAssistBot", "AI2Bot", "Ai2Bot-Dolma", "MistralAI-User", "PanguBot", "Scrapy", "img2dataset", "NagetBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/", "/admin", "/dashboard", "/anak", "/periksa", "/laporan", "/menunggu"] },
      { userAgent: aiCrawlers, disallow: "/" },
    ],
    sitemap: "https://sindaparka.web.id/sitemap.xml",
  };
}

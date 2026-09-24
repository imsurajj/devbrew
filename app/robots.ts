import { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    host: "https://getdevbrew.vercel.app",
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: [
          "Googlebot",
          "GPTBot",
          "ChatGPT-User",
          "ClaudeBot",
          "Claude-Web",
          "PerplexityBot",
          "CCBot",
          "cohere-ai",
          "Google-Extended",
          "Applebot-Extended",
          "Amazonbot",
          "FacebookBot",
        ],
        allow: "/",
      },
    ],
    sitemap: "https://getdevbrew.vercel.app/sitemap.xml",
  }
}

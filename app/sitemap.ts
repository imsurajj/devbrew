import { MetadataRoute } from "next"
import { ALL_TOOLS_LIST } from "@/lib/tools-config"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://getdevbrew.vercel.app"
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
  ]

  const toolRoutes: MetadataRoute.Sitemap = ALL_TOOLS_LIST.map((tool) => ({
    url: `${baseUrl}/${tool.slug}`,
    lastModified: now,
    changeFrequency: "daily",
    priority: 0.9,
  }))

  return [...staticRoutes, ...toolRoutes]
}

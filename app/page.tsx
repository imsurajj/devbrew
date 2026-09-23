import type { Metadata } from "next"
import { TOOLS_CONFIG } from "@/lib/tools-config"
import { ToolPageClient } from "@/components/tool-page-client"
import { SeoSchema } from "@/components/seo-schema"

const tool = TOOLS_CONFIG["youtube-to-mp3"]

export const metadata: Metadata = {
  title: tool.metaTitle,
  description: tool.metaDescription,
  keywords: tool.keywords,
  alternates: {
    canonical: "https://getdevbrew.vercel.app",
  },
  openGraph: {
    title: tool.metaTitle,
    description: tool.metaDescription,
    url: "https://getdevbrew.vercel.app",
    siteName: "DevBrew",
    type: "website",
    images: [
      {
        url: "/banner.png",
        width: 1200,
        height: 630,
        alt: "DevBrew - Free YouTube to MP3 Converter & Downloader",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: tool.metaTitle,
    description: tool.metaDescription,
    images: ["/banner.png"],
  },
}

export default function Home() {
  return (
    <>
      <SeoSchema tool={tool} url="https://getdevbrew.vercel.app" />
      <ToolPageClient tool={tool} />
    </>
  )
}

import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { TOOLS_CONFIG } from "@/lib/tools-config"
import { ToolPageClient } from "@/components/tool-page-client"
import { SeoSchema } from "@/components/seo-schema"

interface PageProps {
  params: Promise<{ tool: string }>
}

export async function generateStaticParams() {
  return Object.keys(TOOLS_CONFIG).map((slug) => ({
    tool: slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { tool: slug } = await params
  const tool = TOOLS_CONFIG[slug]

  if (!tool) {
    return {
      title: "Tool Not Found - Free Media Downloader",
    }
  }

  const canonicalUrl = `https://getdevbrew.vercel.app/${tool.slug}`

  return {
    title: tool.metaTitle,
    description: tool.metaDescription,
    keywords: tool.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: tool.metaTitle,
      description: tool.metaDescription,
      url: canonicalUrl,
      siteName: "Media Downloader",
      type: "website",
      images: [
        {
          url: "/banner.png",
          width: 1200,
          height: 630,
          alt: `${tool.name} - Free Online Media Converter`,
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
}

export default async function ToolPage({ params }: PageProps) {
  const { tool: slug } = await params
  const tool = TOOLS_CONFIG[slug]

  if (!tool) {
    notFound()
  }

  return (
    <>
      <SeoSchema tool={tool} url="https://getdevbrew.vercel.app" />
      <ToolPageClient tool={tool} />
    </>
  )
}

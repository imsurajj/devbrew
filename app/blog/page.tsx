import type { Metadata } from "next"
import { BlogListClient } from "@/components/blog-list-client"
import { BLOG_POSTS } from "@/lib/blog-data"

export const metadata: Metadata = {
  title: "Media Downloader Guides, Tutorials & Tips (2026)",
  description:
    "Explore step-by-step guides and tips on downloading videos and audio from YouTube, TikTok, Instagram, Twitter / X, and SoundCloud in up to 320kbps & 1080p HD.",
  keywords: [
    "video downloader guides",
    "how to download tiktok without watermark",
    "convert youtube to mp3 320kbps guide",
    "download youtube 1080p with audio",
    "save instagram reels to camera roll",
    "download twitter x video gif",
    "soundcloud to mp3 guide",
    "youtube shorts downloader",
    "youtube reels downloader",
    "tiktok downloader free",
    "instagram reels no watermark",
    "youtube to mp3 vs mp4",
    "best social media downloader alternative",
    "free vs paid video downloader",
    "mp3 mp4 wav flac m4a converter guide",
  ],
  alternates: {
    canonical: "https://getdevbrew.vercel.app/blog",
  },
  openGraph: {
    title: "Media Downloader Guides, Tutorials & Tips (2026)",
    description:
      "Explore step-by-step guides on downloading videos without watermarks, extracting 320kbps audio, and saving offline media.",
    url: "https://getdevbrew.vercel.app/blog",
    siteName: "Media Downloader",
    type: "website",
    images: [
      {
        url: "/banner.png",
        width: 1200,
        height: 630,
        alt: "Media Downloader Guides & Tutorials",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Media Downloader Guides, Tutorials & Tips (2026)",
    description:
      "Step-by-step tutorials on downloading videos without watermarks and extracting high-fidelity audio.",
    images: ["/banner.png"],
  },
}

export default function BlogIndexPage() {
  const blogListSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Media Downloader Guides & Tutorials",
    description:
      "Comprehensive tutorials on downloading videos without watermarks and extracting high-fidelity audio.",
    url: "https://getdevbrew.vercel.app/blog",
    hasPart: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: `https://getdevbrew.vercel.app/blog/${post.slug}`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: {
        "@type": "Organization",
        name: "Audio/Video Tech Lab",
      },
    })),
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://getdevbrew.vercel.app",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog & Guides",
        item: "https://getdevbrew.vercel.app/blog",
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <BlogListClient />
    </>
  )
}

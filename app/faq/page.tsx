import type { Metadata } from "next"
import { FaqPageClient } from "@/components/faq-page-client"
import { ALL_FAQS } from "@/lib/faq-data"

export const metadata: Metadata = {
  title: "FAQ - Free YouTube Video & Audio Downloader | Questions & Answers",
  description:
    "Find answers to common questions about converting and downloading YouTube to MP3 320kbps, YouTube 1080p MP4, TikTok watermark removal, and Instagram Reels saving.",
  keywords: [
    "youtube to mp3 faq",
    "how to download tiktok without watermark faq",
    "youtube 1080p downloader questions",
    "save instagram reels camera roll faq",
    "free online media converter questions",
    "is youtube to mp3 safe",
  ],
  alternates: {
    canonical: "https://getdevbrew.vercel.app/faq",
  },
  openGraph: {
    title: "FAQ - Free Media Downloader & Video/Audio Converter",
    description:
      "Answers to common questions about converting and downloading videos and audio from YouTube, TikTok, Instagram, Twitter / X, and SoundCloud.",
    url: "https://getdevbrew.vercel.app/faq",
    siteName: "Media Downloader",
    type: "website",
    images: [
      {
        url: "/banner.png",
        width: 1200,
        height: 630,
        alt: "Frequently Asked Questions - Media Downloader",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ - Free Media Downloader & Converter",
    description:
      "Answers to common questions about downloading YouTube, TikTok, Instagram, and Twitter videos.",
    images: ["/banner.png"],
  },
}

export default function FaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ALL_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1"),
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
        name: "FAQ",
        item: "https://getdevbrew.vercel.app/faq",
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <FaqPageClient />
    </>
  )
}

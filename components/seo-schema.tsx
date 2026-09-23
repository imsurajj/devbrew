import React from "react"
import { ToolConfig } from "@/lib/tools-config"

interface SeoSchemaProps {
  tool: ToolConfig
  url?: string
}

export function SeoSchema({ tool, url = "https://getdevbrew.vercel.app" }: SeoSchemaProps) {
  const currentUrl =
    tool.slug === "youtube-to-mp3" ? url : `${url}/${tool.slug}`

  // WebApplication Schema
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `DevBrew - ${tool.headline}`,
    url: currentUrl,
    image: `${url}/banner.png`,
    description: tool.subtitle,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Windows, macOS, Android, iOS, Linux",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    softwareVersion: "2026.1",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      ratingCount: "24890",
      bestRating: "5",
      worstRating: "1",
    },
    featureList: [
      "100% Ad-Free & Pop-up Free",
      "No account or installation required",
      "Fast cloud conversion under 5 seconds",
      "Supports iOS, Android, macOS and Windows",
      "High quality audio and video export",
    ],
  }

  // HowTo Schema
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to Use ${tool.headline}`,
    description: `Step-by-step guide to download and convert media using DevBrew ${tool.name}.`,
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Copy link",
        text: `Copy the URL from ${tool.platform} using the address bar or share button.`,
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Paste and select format",
        text: `Paste the copied link into DevBrew search bar and select ${tool.defaultFormat}.`,
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Download",
        text: "Click Convert, wait a few seconds for cloud rendering, and press Download to save your file.",
      },
    ],
  }

  // FAQ Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tool.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  }

  // BreadcrumbList Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: tool.name,
        item: currentUrl,
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  )
}

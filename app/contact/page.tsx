import type { Metadata } from "next"
import { ContactPageClient } from "@/components/contact-page-client"

export const metadata: Metadata = {
  title: "Contact & Support - Free Online Media Converter",
  description:
    "Get in touch with our technical support team for assistance with video and audio conversions, bug reports, and feedback.",
  keywords: [
    "contact support",
    "youtube to mp3 support",
    "video downloader help",
    "report broken link",
  ],
  alternates: {
    canonical: "https://getdevbrew.vercel.app/contact",
  },
  openGraph: {
    title: "Contact Us - Free Online Media Downloader & Converter",
    description:
      "Have questions or need support? Contact our technical support team.",
    url: "https://getdevbrew.vercel.app/contact",
    siteName: "Media Downloader",
    type: "website",
  },
}

export default function ContactPage() {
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
        name: "Contact Us",
        item: "https://getdevbrew.vercel.app/contact",
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ContactPageClient />
    </>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import { FileText, ArrowLeft, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Terms of Service - Free Online Media Converter & Downloader",
  description:
    "Terms of Service for our free online media conversion and downloader tools. Understand usage guidelines, intellectual property terms, and service limitations.",
  keywords: [
    "terms of service",
    "terms of use",
    "youtube to mp3 terms",
    "media downloader terms",
    "online converter conditions",
  ],
  alternates: {
    canonical: "https://getdevbrew.vercel.app/terms",
  },
  openGraph: {
    title: "Terms of Service - Free Media Downloader & Video/Audio Converter",
    description:
      "Review the terms and conditions governing the use of our free online media conversion tools.",
    url: "https://getdevbrew.vercel.app/terms",
    siteName: "Media Downloader",
    type: "website",
  },
}

export default function TermsPage() {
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
        name: "Terms of Service",
        item: "https://getdevbrew.vercel.app/terms",
      },
    ],
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />

      <main className="flex-1">
        <div className="mx-auto max-w-[920px] px-5 pt-8 sm:pt-12">
          {/* Breadcrumb / Back */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#b47b53] hover:underline mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Converter
          </Link>

          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#b47b53]/15 px-2.5 py-0.5 text-xs font-bold text-[#b47b53]">
              <FileText className="h-3.5 w-3.5" /> Agreement
            </span>
            <span className="text-xs text-muted-foreground">Updated: March 2026</span>
          </div>

          <h1 className="text-[28px] sm:text-[36px] font-extrabold tracking-tight text-foreground leading-tight">
            Terms of Service
          </h1>

          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            By accessing or using our website and media conversion services, you agree to comply with and be bound by these Terms of Service. If you do not agree, please discontinue use immediately.
          </p>

          {/* Quick terms summary box */}
          <div className="my-8 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#181513]/60 p-5 space-y-3">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#b47b53]" /> Summary of Important Points
            </h3>
            <ul className="text-xs sm:text-sm text-muted-foreground space-y-2 list-disc pl-5">
              <li>Our tools are intended strictly for personal, non-commercial offline access.</li>
              <li>You may only convert and download content you have the legal right or permission to access.</li>
              <li>We do not host or archive media files; we provide cloud-based streaming format conversion.</li>
              <li>You agree not to abuse or send automated high-frequency bot requests to our infrastructure.</li>
            </ul>
          </div>

          {/* Legal Sections */}
          <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                1. Permitted Use
              </h2>
              <p>
                Our services are provided free of charge for lawful, personal, and non-commercial purposes. You may use the tools to format and convert public media content (such as YouTube videos, TikTok clips, Instagram Reels, Twitter videos, and SoundCloud tracks) that you are authorized to download under fair use or with creator authorization.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                2. Intellectual Property & Copyright
              </h2>
              <p>
                We respect the intellectual property rights of content creators, artists, and copyright holders. Users are solely responsible for ensuring that their downloads comply with applicable copyright laws. We do not support or endorse copyright infringement. For copyright claims, see our{" "}
                <Link href="/dmca" className="text-[#b47b53] font-semibold hover:underline">
                  DMCA Policy
                </Link>.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                3. Prohibited Activities
              </h2>
              <p>You agree not to:</p>
              <ul className="list-disc pl-5 space-y-1.5 mt-2">
                <li>Deploy automated scrapers, denial-of-service tools, or bot nets against our conversion APIs.</li>
                <li>Attempt to reverse-engineer, decompile, or disrupt server infrastructure.</li>
                <li>Download content protected by technological access control measures or private accounts.</li>
                <li>Use converted media for commercial distribution or unauthorized resale.</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                4. Disclaimer of Warranties
              </h2>
              <p>
                The service is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without warranties of any kind, whether express or implied. We do not warrant that service operations will be uninterrupted, error-free, or compatible with every hardware device.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                5. Limitation of Liability
              </h2>
              <p>
                To the fullest extent permitted by applicable law, in no event shall our operators or affiliates be liable for any indirect, incidental, punitive, or consequential damages resulting from your use of or inability to use the service.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                6. Modifications to Terms
              </h2>
              <p>
                We reserve the right to revise these Terms of Service at any time. Continued use of the website following changes constitutes acceptance of the revised terms.
              </p>
            </section>
          </div>

          {/* Quick link to FAQ and Contact */}
          <div className="mt-12 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#181513]/60 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-bold text-foreground">Have questions about our terms?</h4>
              <p className="text-xs text-muted-foreground mt-0.5">
                Check our FAQ section or reach out to our team.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/faq"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#b47b53] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#a16c47] transition-colors"
              >
                <span>Read FAQ</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161311] px-3.5 py-1.5 text-xs font-semibold text-foreground hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

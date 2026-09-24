import type { Metadata } from "next"
import Link from "next/link"
import { ShieldCheck, ArrowLeft, ArrowRight, Lock, EyeOff, Server, Cookie } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "Privacy Policy - Free YouTube to MP3 & Video Downloader",
  description:
    "Privacy Policy for our free online media downloader. Learn how we protect your privacy with zero registration, ephemeral file handling, and limited analytics.",
  keywords: [
    "privacy policy",
    "safe youtube downloader",
    "youtube to mp3 privacy",
    "anonymous video converter",
    "no log media downloader",
  ],
  alternates: {
    canonical: "https://getdevbrew.vercel.app/privacy",
  },
  openGraph: {
    title: "Privacy Policy - Free Media Downloader & Video/Audio Converter",
    description:
      "We believe in maximum privacy: no sign-ups, ephemeral media conversion, and no sale of personal data.",
    url: "https://getdevbrew.vercel.app/privacy",
    siteName: "Media Downloader",
    type: "website",
  },
}

export default function PrivacyPage() {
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
        name: "Privacy Policy",
        item: "https://getdevbrew.vercel.app/privacy",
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
              <ShieldCheck className="h-3.5 w-3.5" /> Legal & Privacy
            </span>
            <span className="text-xs text-muted-foreground">Effective: March 2026</span>
          </div>

          <h1 className="text-[28px] sm:text-[36px] font-extrabold tracking-tight text-foreground leading-tight">
            Privacy Policy
          </h1>

          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            Our platform is designed to hold onto almost nothing. There is no account registration, no login, and converting a video or downloading an audio file never asks for your personal identification.
          </p>

          {/* Key Privacy Highlights Grid */}
          <div className="my-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#181513]/60 p-4">
              <EyeOff className="h-5 w-5 text-[#b47b53] mb-2" />
              <h3 className="text-sm font-semibold text-foreground">Zero User Accounts</h3>
              <p className="text-xs text-muted-foreground mt-1">
                You never need to supply an email address, name, or payment details.
              </p>
            </div>

            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#181513]/60 p-4">
              <Server className="h-5 w-5 text-[#b47b53] mb-2" />
              <h3 className="text-sm font-semibold text-foreground">Ephemeral Processing</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Media streams are processed in memory and purged immediately after download.
              </p>
            </div>

            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#181513]/60 p-4">
              <Cookie className="h-5 w-5 text-[#b47b53] mb-2" />
              <h3 className="text-sm font-semibold text-foreground">No Invasive Cookies</h3>
              <p className="text-xs text-muted-foreground mt-1">
                We do not sell data to data brokers or use behavioral advertising trackers.
              </p>
            </div>

            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#181513]/60 p-4">
              <Lock className="h-5 w-5 text-[#b47b53] mb-2" />
              <h3 className="text-sm font-semibold text-foreground">End-to-End SSL</h3>
              <p className="text-xs text-muted-foreground mt-1">
                All network communication with our servers is encrypted using modern HTTPS/TLS.
              </p>
            </div>
          </div>

          {/* Legal Sections */}
          <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                1. Information We Do Not Collect
              </h2>
              <p>
                We do not collect names, email addresses, phone numbers, postal addresses, or payment card information. Our services are accessible without creating an account or subscribing to any newsletter.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                2. Information Processed Automatically
              </h2>
              <p>
                When you input a URL to download a video or extract audio (such as from YouTube, TikTok, Instagram, Twitter / X, or SoundCloud), our cloud conversion engine temporarily receives the media URL strictly to fetch the corresponding stream. We do not link public URLs to individual user identities or IP addresses.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                3. File Retention & Storage
              </h2>
              <p>
                We do not maintain a permanent database or archive of converted media. Converted files reside temporarily in volatile server memory or encrypted cache containers only as long as needed to deliver the file to your browser, after which they are deleted automatically.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                4. Analytics
              </h2>
              <p>
                We use privacy-focused site analytics (including Google Analytics and Vercel Analytics) to understand aggregate traffic such as page views and referring sources. These tools may set cookies or collect device and usage data as described in their respective privacy policies. We do not use analytics for behavioral advertising or sell personal data.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                5. Third-Party Links & Services
              </h2>
              <p>
                Our tools interact with public third-party APIs and content distribution networks (such as YouTube, TikTok, and Instagram). We encourage you to review the terms and privacy notices of those platforms when using their respective services.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                6. Contacting Us
              </h2>
              <p>
                If you have questions about this Privacy Policy or wish to request information, please visit our{" "}
                <Link href="/contact" className="text-[#b47b53] font-semibold hover:underline">
                  Contact Page
                </Link>{" "}
                or submit inquiries through our feedback channels.
              </p>
            </section>
          </div>

          {/* Quick Converter Links */}
          <div className="mt-12 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#181513]/60 p-6 text-center">
            <h3 className="text-base font-bold text-foreground">
              Ready to download media securely?
            </h3>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#b47b53] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#a16c47] transition-colors"
              >
                <span>YouTube to MP3</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
              <Link
                href="/tiktok-downloader"
                className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161311] px-3.5 py-1.5 text-xs font-semibold text-foreground hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>TikTok Downloader</span>
              </Link>
              <Link
                href="/instagram-downloader"
                className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161311] px-3.5 py-1.5 text-xs font-semibold text-foreground hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Instagram Downloader</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

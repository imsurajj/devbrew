import type { Metadata } from "next"
import Link from "next/link"
import { ShieldAlert, ArrowLeft, ArrowRight, Mail, CheckCircle2 } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export const metadata: Metadata = {
  title: "DMCA & Copyright Policy - Free YouTube to MP3 & Media Downloader",
  description:
    "DMCA and Copyright Compliance Policy. We respect intellectual property and host no media library or copyrighted audio/video files. Learn how to submit takedown notices.",
  keywords: [
    "dmca copyright",
    "dmca policy",
    "youtube to mp3 dmca",
    "copyright infringement notice",
    "takedown request",
  ],
  alternates: {
    canonical: "https://getdevbrew.vercel.app/dmca",
  },
  openGraph: {
    title: "DMCA and Copyright - Free Online Media Converter",
    description:
      "We respect creator copyright. We host no library of songs or videos and upload nothing ourselves.",
    url: "https://getdevbrew.vercel.app/dmca",
    siteName: "Media Downloader",
    type: "website",
  },
}

export default function DmcaPage() {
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
        name: "DMCA & Copyright",
        item: "https://getdevbrew.vercel.app/dmca",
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
              <ShieldAlert className="h-3.5 w-3.5" /> Copyright Protection
            </span>
            <span className="text-xs text-muted-foreground">Digital Millennium Copyright Act</span>
          </div>

          <h1 className="text-[28px] sm:text-[36px] font-extrabold tracking-tight text-foreground leading-tight">
            DMCA & Copyright Policy
          </h1>

          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            We strictly respect the intellectual property rights of others. We host no library of songs or videos and upload nothing ourselves: our service acts solely as an automated technical tool converting user-supplied public links in real time.
          </p>

          {/* Technical clarification banner */}
          <div className="my-8 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#181513]/60 p-5 space-y-3">
            <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#b47b53]" /> Stateless Platform Operation
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Our servers do not store, catalog, index, or distribute copyrighted media files. All conversions are performed dynamically upon individual user requests and streams are discarded immediately following transfer to the user&apos;s browser.
            </p>
          </div>

          {/* DMCA notice instructions */}
          <div className="space-y-6 text-sm text-muted-foreground leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                Filing a DMCA Takedown Request or URL Block
              </h2>
              <p>
                If you are a copyright owner or an authorized agent thereof and believe that any material converted through our tool infringes your rights, you may submit a formal notification pursuant to the Digital Millennium Copyright Act (17 U.S.C. § 512(c)).
              </p>
              <p>
                Upon receipt of a valid notice, we will promptly block the specified content URL from being processed by our conversion engine.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                Required Notice Information
              </h2>
              <p>To be effective, your notification must include:</p>
              <ol className="list-decimal pl-5 space-y-2 mt-2">
                <li>A physical or electronic signature of a person authorized to act on behalf of the owner of an exclusive right that is allegedly infringed.</li>
                <li>Identification of the copyrighted work claimed to have been infringed, or a representative list of such works.</li>
                <li>Identification of the specific URL(s) on YouTube, TikTok, SoundCloud, or other platforms that you request to be blocked from conversion.</li>
                <li>Information reasonably sufficient to permit us to contact you, such as an address, telephone number, and email address.</li>
                <li>A statement that you have a good faith belief that use of the material in the manner complained of is not authorized by the copyright owner, its agent, or the law.</li>
                <li>A statement that the information in the notification is accurate, and under penalty of perjury, that you are authorized to act on behalf of the owner.</li>
              </ol>
            </section>

            <section className="space-y-2">
              <h2 className="text-base sm:text-lg font-bold text-foreground">
                Where to Submit DMCA Notices
              </h2>
              <p>
                Please transmit your notice to our designated copyright response team at:
              </p>
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161311] p-4 flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#b47b53] shrink-0" />
                <div>
                  <span className="text-xs font-semibold text-muted-foreground uppercase">Email for DMCA Notices</span>
                  <p className="text-sm font-bold text-foreground">dmca@getDevBrew.vercel.app</p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                We review all requests within 24 to 48 business hours and will implement URL blocklists accordingly.
              </p>
            </section>
          </div>

          {/* Quick links to Tools & Contact */}
          <div className="mt-12 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#181513]/60 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-bold text-foreground">Have additional questions?</h4>
              <p className="text-xs text-muted-foreground mt-0.5">
                Visit our Contact page or read our Frequently Asked Questions.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#b47b53] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#a16c47] transition-colors"
              >
                <span>Contact Page</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
              <Link
                href="/faq"
                className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161311] px-3.5 py-1.5 text-xs font-semibold text-foreground hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>FAQ</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

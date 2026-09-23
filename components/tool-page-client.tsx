"use client"

import * as React from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "motion/react"
import { Navbar } from "@/components/navbar"
import { MobileNav } from "@/components/mobile-nav"
import { Converter } from "@/components/converter"
import { ContentSection } from "@/components/content-section"
import { Footer } from "@/components/footer"
import { ToolConfig } from "@/lib/tools-config"

interface ToolPageClientProps {
  tool: ToolConfig
}

const PROMO_ITEMS = [
  { text: "⚡ TikTok: Download MP4 Without Watermark & Sound", href: "/tiktok-downloader" },
  { text: "🔥 Instagram: Save High-Def Reels, Stories & Audio", href: "/instagram-downloader" },
  { text: "🎬 YouTube: Convert to 1080p & 4K MP4 with Sound", href: "/youtube-to-mp4" },
  { text: "🎵 YouTube: Studio Master 320kbps MP3 Audio Extraction", href: "/" },
  { text: "🎧 SoundCloud: Download 320kbps MP3 & DJ Mix Sets", href: "/soundcloud-downloader" },
  { text: "🚀 Twitter / X: Save HD Videos & Looped GIFs in MP4", href: "/twitter-downloader" },
]

export function ToolPageClient({ tool }: ToolPageClientProps) {
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false)
  const [promoIndex, setPromoIndex] = React.useState(0)

  // Cycle promo messages with fade animation every 3.5 seconds
  React.useEffect(() => {
    const timer = setInterval(() => {
      setPromoIndex((prev) => (prev + 1) % PROMO_ITEMS.length)
    }, 3500)
    return () => clearInterval(timer)
  }, [])

  const handleStartConverting = () => {
    const el = document.getElementById("converter")
    if (el) {
      el.scrollIntoView({ behavior: "smooth" })
      const input = el.querySelector("input")
      if (input) {
        input.focus()
      }
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Mobile Navigation Drawer */}
      <MobileNav
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        onStartConverting={handleStartConverting}
        currentSlug={tool.slug}
      />

      {/* Top Header Navbar with Platforms and Formats dropdowns */}
      <Navbar
        onOpenMobileNav={() => setMobileNavOpen(true)}
        currentSlug={tool.slug}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-[760px] px-5 pt-10 sm:pt-16 text-center">
          {/* Animated Promo Badge with smooth fade */}
          <div className="flex justify-center mb-4">
            <Link
              href={PROMO_ITEMS[promoIndex].href}
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200/90 bg-white px-3.5 py-1 text-xs font-semibold text-[#b47b53] shadow-xs hover:border-[#b47b53]/50 transition-all dark:border-neutral-800 dark:bg-[#191512]"
            >
              <span className="h-2 w-2 rounded-full bg-[#b47b53] shrink-0 animate-pulse" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={promoIndex}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.3 }}
                  className="inline-block truncate max-w-[280px] sm:max-w-[460px]"
                >
                  {PROMO_ITEMS[promoIndex].text}
                </motion.span>
              </AnimatePresence>
            </Link>
          </div>

          {/* Heading with size increased by 4-5px */}
          <h1 className="text-[35px] sm:text-[42px] md:text-[45px] font-extrabold tracking-tight leading-[1.12] text-foreground">
            {tool.headline}
          </h1>
          <p className="mx-auto mt-4 max-w-[620px] text-[15px] sm:text-base leading-relaxed text-muted-foreground">
            {tool.subtitle}
          </p>
        </section>

        {/* Dynamic Converter */}
        <Converter tool={tool} />

        {/* Dynamic SEO Explanations, Features Grid, and FAQ Accordions */}
        <ContentSection tool={tool} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

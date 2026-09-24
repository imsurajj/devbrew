"use client"

import * as React from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "motion/react"
import {
  HelpCircle,
  Search,
  ChevronDown,
  ArrowRight,
  Sparkles,
  ExternalLink,
} from "lucide-react"
import { Navbar } from "@/components/navbar"
import { MobileNav } from "@/components/mobile-nav"
import { Footer } from "@/components/footer"
import { FormattedText } from "@/components/blog-content-renderer"
import { ALL_TOOLS_LIST } from "@/lib/tools-config"
import { ALL_FAQS, FAQ_CATEGORIES, type FaqItem } from "@/lib/faq-data"


export function FaqPageClient() {
  const [selectedCategory, setSelectedCategory] = React.useState("All")
  const [searchQuery, setSearchQuery] = React.useState("")
  const [openFaqIndex, setOpenFaqIndex] = React.useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index)
  }

  const filteredFaqs = ALL_FAQS.filter((faq) => {
    const matchesCategory =
      selectedCategory === "All" || faq.category === selectedCategory
    const matchesSearch =
      searchQuery === "" ||
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Navbar */}
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-[960px] px-5 pt-10 sm:pt-14 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200/90 bg-white px-3.5 py-1 text-xs font-semibold text-[#b47b53] shadow-xs mb-4 dark:border-neutral-800 dark:bg-[#191512]">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>Help Center & Knowledge Base</span>
          </div>

          <h1 className="text-[32px] sm:text-[42px] font-extrabold tracking-tight leading-[1.15] text-foreground">
            Frequently Asked Questions
          </h1>
          <p className="mx-auto mt-4 max-w-[600px] text-[15px] sm:text-base leading-relaxed text-muted-foreground">
            Everything you need to know about downloading videos, audio bitrates, watermark removal, and mobile saving on iPhone and Android.
          </p>

          {/* Quick Tool Links Bar */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-1">
              Direct Converters:
            </span>
            {ALL_TOOLS_LIST.map((t) => {
              const href = t.slug === "youtube-to-mp3" ? "/" : `/${t.slug}`
              return (
                <Link
                  key={t.slug}
                  href={href}
                  className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100/70 dark:bg-[#181513]/70 px-2.5 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:text-[#b47b53] hover:border-[#b47b53]/50 transition-colors"
                >
                  {t.name}
                </Link>
              )
            })}
          </div>

          {/* Search Box */}
          <div className="mt-8 max-w-[580px] mx-auto">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search questions (e.g. watermark, iPhone, 320kbps, 1080p)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#161311] pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#b47b53]/40"
              />
            </div>

            {/* Category Filter Chips */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-4">
              {FAQ_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                    selectedCategory === cat
                      ? "bg-[#b47b53] text-white shadow-xs"
                      : "bg-neutral-100 dark:bg-neutral-800/60 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs Accordion Section */}
        <section className="mx-auto max-w-[960px] px-5 mt-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold tracking-tight text-foreground">
              {selectedCategory === "All" ? "All Questions" : selectedCategory} (
              {filteredFaqs.length})
            </h2>
          </div>

          {filteredFaqs.length === 0 ? (
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-10 text-center">
              <p className="text-muted-foreground">
                No questions found matching &quot;{searchQuery}&quot;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("All")
                }}
                className="mt-3 text-sm font-semibold text-[#b47b53] hover:underline"
              >
                Reset search & filters
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFaqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx
                return (
                  <div
                    key={faq.q}
                    className="rounded-xl border border-neutral-200 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#181513]/40 overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="flex w-full items-center justify-between p-4 text-left font-semibold text-foreground hover:text-[#b47b53] transition-colors"
                    >
                      <span className="text-[15px]">{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-muted-foreground shrink-0 ml-3 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#b47b53]" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div className="px-4 pb-4 pt-1 border-t border-neutral-200/60 dark:border-neutral-800/60 text-[14px] leading-relaxed text-muted-foreground">
                            <FormattedText text={faq.a} />
                            {faq.toolLink && (
                              <div className="mt-3">
                                <Link
                                  href={faq.toolLink.url}
                                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#b47b53]/15 px-3 py-1.5 text-xs font-semibold text-[#b47b53] hover:bg-[#b47b53]/25 transition-colors"
                                >
                                  <span>{faq.toolLink.text}</span>
                                  <ArrowRight className="h-3 w-3" />
                                </Link>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          )}
        </section>

        {/* Still have questions CTA */}
        <section className="mx-auto max-w-[960px] px-5 mt-16">
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-gradient-to-br from-neutral-50 to-[#b47b53]/5 dark:from-[#181513] dark:to-[#b47b53]/10 p-6 sm:p-8 text-center">
            <h3 className="text-xl font-bold tracking-tight text-foreground">
              Still have a question or need assistance?
            </h3>
            <p className="mt-2 text-sm text-muted-foreground max-w-[480px] mx-auto">
              Our support team is available to assist with format questions, bug reports, and feedback.
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#b47b53] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-[#a16c47] transition-colors"
              >
                <span>Contact Support</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#161311] px-4 py-2 text-xs sm:text-sm font-semibold text-foreground hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
              >
                <span>Read Tutorials</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

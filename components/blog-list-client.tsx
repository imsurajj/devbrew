"use client"

import * as React from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "motion/react"
import {
  BookOpen,
  Clock,
  Calendar,
  ArrowRight,
  Search,
  ChevronDown,
  Sparkles,
  Zap,
} from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BLOG_POSTS, BlogPost } from "@/lib/blog-data"
import { ALL_TOOLS_LIST } from "@/lib/tools-config"
import { FormattedText } from "@/components/blog-content-renderer"

const CATEGORIES = ["All", "TikTok Guide", "YouTube Audio", "YouTube Video", "Instagram Guide", "Twitter / X", "SoundCloud Audio", "Comparison & Reviews"]

const GENERAL_FAQS = [
  {
    q: "How do I download TikTok videos without a watermark?",
    a: "You can download watermark-free TikTok videos using our specialized [TikTok Downloader Without Watermark](/tiktok-downloader). Simply copy the share link from TikTok, paste it into the converter, and download the pristine HD MP4 file.",
  },
  {
    q: "Can I convert YouTube videos to 320kbps MP3 audio for free?",
    a: "Yes! Use the [YouTube to MP3 Converter](/) to extract clean, uncompressed audio up to 320 kbps. It works entirely in your browser with zero queue time.",
  },
  {
    q: "How can I download YouTube videos in 1080p or 4K with sound?",
    a: "Most websites fail at 1080p because YouTube separates audio and video streams. Our [YouTube to MP4 Downloader](/youtube-to-mp4) automatically merges high-definition video with audio on the fly in the cloud.",
  },
  {
    q: "Is it possible to save Instagram Reels directly to my phone camera roll?",
    a: "Yes. Paste the Reel link into our [Instagram Reels & Video Downloader](/instagram-downloader) to download the high-definition MP4. On iPhone, open the file in the Files app and tap 'Save Video' to add it to your Photos camera roll.",
  },
  {
    q: "How do I save videos and looped GIFs from Twitter / X?",
    a: "Use our [Twitter / X Video Downloader](/twitter-downloader). It works with both x.com and twitter.com links and converts looping GIFs into standard MP4 files.",
  },
  {
    q: "Can I download long SoundCloud DJ sets and podcasts?",
    a: "Yes! Our [SoundCloud to MP3 Downloader](/soundcloud-downloader) supports long sets (2+ hours) and embeds high-resolution album cover artwork and artist tags into the MP3.",
  },
  {
    q: "Do any of these downloader tools require software installation or account creation?",
    a: "No. All tools are 100% web-based, free, ad-free, and require no account registration or browser extensions.",
  },
]

export function BlogListClient() {
  const [selectedCategory, setSelectedCategory] = React.useState("All")
  const [searchQuery, setSearchQuery] = React.useState("")
  const [openFaqIndex, setOpenFaqIndex] = React.useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index)
  }

  const filteredPosts = BLOG_POSTS.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.tag === selectedCategory
    const matchesSearch =
      searchQuery === "" ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const featuredPost = BLOG_POSTS[0]

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Navbar */}
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-[1000px] px-5 pt-10 sm:pt-14 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200/90 bg-white px-3.5 py-1 text-xs font-semibold text-[#b47b53] shadow-xs mb-4 dark:border-neutral-800 dark:bg-[#191512]">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Guides, Tutorials & Audio/Video Tips</span>
          </div>

          <h1 className="text-[34px] sm:text-[42px] font-extrabold tracking-tight leading-[1.15] text-foreground">
            Media Downloader Guides & Tutorials
          </h1>
          <p className="mx-auto mt-4 max-w-[620px] text-[15px] sm:text-base leading-relaxed text-muted-foreground">
            Learn how to download videos without watermarks, extract 320kbps audio, save Instagram Reels to camera roll, and master offline media.
          </p>

          {/* Quick Tool Links Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-1">
              Direct Tools:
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

          {/* Search & Filter Bar */}
          <div className="mt-10 max-w-[620px] mx-auto">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search guides (e.g. TikTok, 320kbps, Reels)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#161311] pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#b47b53]/40"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center justify-center gap-1.5 mt-4">
              {CATEGORIES.map((cat) => (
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

        {/* Featured Post Banner (if on All and no search query) */}
        {selectedCategory === "All" && !searchQuery && (
          <section className="mx-auto max-w-[1000px] px-5 mt-10">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="group block relative overflow-hidden rounded-2xl border border-[#b47b53]/30 bg-gradient-to-br from-neutral-50 to-[#b47b53]/5 dark:from-[#181513] dark:to-[#b47b53]/10 p-6 sm:p-8 transition-all hover:border-[#b47b53] shadow-sm"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#b47b53]/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#b47b53]">
                  <Sparkles className="h-3 w-3" /> Featured Guide
                </span>
                <span className="text-xs text-muted-foreground">
                  {featuredPost.readTime}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground group-hover:text-[#b47b53] transition-colors">
                {featuredPost.title}
              </h2>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground max-w-[700px]">
                {featuredPost.excerpt}
              </p>

              <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#b47b53]">
                <span>Read Full Guide</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </section>
        )}

        {/* Blog Posts Grid */}
        <section className="mx-auto max-w-[1000px] px-5 mt-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold tracking-tight text-foreground">
              {selectedCategory === "All" ? "All Articles" : selectedCategory} (
              {filteredPosts.length})
            </h2>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 p-12 text-center">
              <p className="text-muted-foreground">
                No articles found matching &quot;{searchQuery}&quot;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("All")
                }}
                className="mt-3 text-sm font-semibold text-[#b47b53] hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col justify-between rounded-xl border border-neutral-200/90 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#181513]/60 p-5 transition-all hover:border-[#b47b53]/50 hover:bg-neutral-100/50 dark:hover:bg-[#181513]"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-2.5">
                      <span className="rounded-md bg-neutral-200/60 dark:bg-neutral-800 px-2 py-0.5 font-semibold text-foreground text-[11px]">
                        {post.tag}
                      </span>
                      <span className="flex items-center gap-1 text-[11px]">
                        <Clock className="h-3 w-3" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-foreground group-hover:text-[#b47b53] transition-colors leading-snug">
                      {post.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-neutral-200/60 dark:border-neutral-800/60 flex items-center justify-between text-xs font-semibold text-[#b47b53]">
                    <span className="text-[11px] text-muted-foreground font-normal">
                      Tool: {post.featuredTool.name}
                    </span>
                    <span className="flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                      Read Guide <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* Global FAQ Section with Hyperlinks */}
        <section id="faq" className="mx-auto max-w-[1000px] px-5 mt-16 pt-10 border-t border-neutral-200 dark:border-neutral-800">
          <div className="text-center mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#b47b53]">
              Knowledge Base
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1">
              Frequently Asked Questions & Tool Links
            </h2>
            <p className="text-sm text-muted-foreground mt-2 max-w-[550px] mx-auto">
              Direct answers to common questions with one-click links to convert and download your files.
            </p>
          </div>

          <div className="space-y-3">
            {GENERAL_FAQS.map((item, idx) => {
              const isOpen = openFaqIndex === idx
              return (
                <div
                  key={item.q}
                  className="rounded-xl border border-neutral-200 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#181513]/40 overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="flex w-full items-center justify-between p-4 text-left font-semibold text-foreground hover:text-[#b47b53] transition-colors"
                  >
                    <span className="text-[15px]">{item.q}</span>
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
                          <FormattedText text={item.a} />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

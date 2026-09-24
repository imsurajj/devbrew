"use client"

import * as React from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "motion/react"
import {
  Clock,
  Calendar,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Info,
  CheckCircle2,
} from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BlogPost, BLOG_POSTS } from "@/lib/blog-data"
import { FormattedText } from "@/components/blog-content-renderer"

interface BlogPostClientProps {
  post: BlogPost
}

export function BlogPostClient({ post }: BlogPostClientProps) {
  const [openFaqIndex, setOpenFaqIndex] = React.useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index)
  }

  // Find next and previous posts
  const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === post.slug)
  const prevPost = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null
  const nextPost =
    currentIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[currentIndex + 1] : null

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Navbar */}
      <Navbar />

      <main className="flex-1">
        <article className="mx-auto max-w-[920px] px-5 pt-8 sm:pt-12">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground flex-wrap">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0" />
            <Link href="/blog" className="hover:text-foreground transition-colors">
              Guides & Blog
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0" />
            <span className="truncate max-w-[260px] text-foreground font-medium">
              {post.title}
            </span>
          </nav>

          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#b47b53] hover:underline mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Guides
          </Link>

          {/* Article Header */}
          <header className="mb-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="rounded-md bg-neutral-100 dark:bg-neutral-800 px-2.5 py-0.5 text-xs font-bold text-[#b47b53]">
                {post.tag}
              </span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {post.readTime}
              </span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                Updated {post.updatedAt}
              </span>
            </div>

            <h1 className="text-[28px] sm:text-[38px] font-extrabold tracking-tight leading-[1.2] text-foreground">
              {post.headline}
            </h1>

            <p className="mt-4 text-[16px] sm:text-[17px] leading-relaxed text-muted-foreground">
              {post.excerpt}
            </p>
          </header>

          {/* Featured Tool Hero Action Card */}
          <div className="mb-10 rounded-2xl border border-[#b47b53]/40 bg-gradient-to-br from-[#b47b53]/10 via-transparent to-neutral-50 dark:to-[#181513] p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#b47b53] mb-1">
                  <Sparkles className="h-3 w-3" /> Recommended Tool
                </span>
                <h3 className="text-lg font-bold text-foreground">
                  {post.featuredTool.name}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-[460px]">
                  {post.featuredTool.description}
                </p>
              </div>

              <Link
                href={post.featuredTool.url}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#b47b53] px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#a16c47] transition-all shrink-0"
              >
                <span>Launch Tool Now</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Article Body Content */}
          <div className="space-y-8 text-[15px] leading-relaxed text-foreground/90">
            {post.sections.map((section, idx) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground pt-3 border-t border-neutral-200/80 dark:border-neutral-800/80">
                  {section.heading}
                </h2>

                {section.isList ? (
                  <ol className="list-decimal space-y-2.5 pl-5 text-muted-foreground text-[15px]">
                    {section.content.map((item, i) => (
                      <li key={i}>
                        <FormattedText text={item} />
                      </li>
                    ))}
                  </ol>
                ) : (
                  section.content.map((p, i) => (
                    <p key={i} className="text-muted-foreground text-[15px] leading-relaxed">
                      <FormattedText text={p} />
                    </p>
                  ))
                )}

                {/* Callout Box */}
                {section.callout && (
                  <div className="my-5 flex gap-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100/60 dark:bg-[#181513]/70 p-4">
                    <Info className="h-5 w-5 text-[#b47b53] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">
                        {section.callout.title}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                        {section.callout.text}
                      </p>
                    </div>
                  </div>
                )}

                {/* Comparison Table */}
                {section.table && (
                  <div className="my-5 overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-neutral-100/80 dark:bg-neutral-800/60 font-semibold text-foreground border-b border-neutral-200 dark:border-neutral-800">
                        <tr>
                          {section.table.headers.map((header, hIdx) => (
                            <th key={hIdx} className="px-4 py-3">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-200/60 dark:divide-neutral-800/60 text-muted-foreground">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/30">
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-4 py-3 ${
                                  cIdx === 0
                                    ? "font-medium text-foreground"
                                    : ""
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* FAQs Section */}
          {post.faqs && post.faqs.length > 0 && (
            <section className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800">
              <div className="mb-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#b47b53]">
                  Common Questions
                </span>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground mt-1">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-3">
                {post.faqs.map((faq, idx) => {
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
                              {faq.linkHref && faq.linkText && (
                                <div className="mt-2.5">
                                  <Link
                                    href={faq.linkHref}
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#b47b53] hover:underline"
                                  >
                                    <span>{faq.linkText}</span>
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
            </section>
          )}

          {/* Related Tools Box */}
          <section className="mt-12 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#181513]/60 p-6">
            <h3 className="text-base font-bold text-foreground mb-4">
              Related Converters & Downloaders
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {post.relatedTools.map((tool) => (
                <Link
                  key={tool.name}
                  href={tool.url}
                  className="group rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#151210] p-4 transition-all hover:border-[#b47b53]/50"
                >
                  <div className="flex items-center justify-between text-sm font-semibold text-foreground group-hover:text-[#b47b53] transition-colors">
                    <span>{tool.name}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {tool.desc}
                  </p>
                </Link>
              ))}
            </div>
          </section>

          {/* Bottom Next/Previous navigation */}
          <nav className="mt-10 pt-6 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-4">
            {prevPost ? (
              <Link
                href={`/blog/${prevPost.slug}`}
                className="group flex flex-col text-left max-w-[48%]"
              >
                <span className="text-[11px] font-semibold text-muted-foreground flex items-center gap-1">
                  <ArrowLeft className="h-3 w-3" /> Previous Guide
                </span>
                <span className="text-xs sm:text-sm font-bold text-foreground group-hover:text-[#b47b53] transition-colors line-clamp-1 mt-0.5">
                  {prevPost.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextPost ? (
              <Link
                href={`/blog/${nextPost.slug}`}
                className="group flex flex-col text-right max-w-[48%]"
              >
                <span className="text-[11px] font-semibold text-muted-foreground flex items-center justify-end gap-1">
                  Next Guide <ArrowRight className="h-3 w-3" />
                </span>
                <span className="text-xs sm:text-sm font-bold text-foreground group-hover:text-[#b47b53] transition-colors line-clamp-1 mt-0.5">
                  {nextPost.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        </article>
      </main>

      <Footer />
    </div>
  )
}

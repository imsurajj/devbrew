"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { BLOG_POSTS } from "@/lib/blog-data"
import { ALL_TOOLS_LIST, TOOLS_CONFIG } from "@/lib/tools-config"

export function Footer() {
  const pathname = usePathname()
  const currentToolSlug = pathname === "/" ? "youtube-to-mp3" : pathname.split("/")[1]
  const currentTool = TOOLS_CONFIG[currentToolSlug]
  const currentBlog = pathname.startsWith("/blog/")
    ? BLOG_POSTS.find((post) => `/blog/${post.slug}` === pathname)
    : undefined
  const currentPlatform = currentTool?.platform
    || ALL_TOOLS_LIST.find((tool) => tool.slug === currentBlog?.featuredTool.slug)?.platform

  const latestGuides = [...BLOG_POSTS]
    .filter((post) => {
      if (!currentPlatform) return true
      return ALL_TOOLS_LIST.find((tool) => tool.slug === post.featuredTool.slug)?.platform === currentPlatform
    })
    .sort((first, second) => second.updatedAt.localeCompare(first.updatedAt))
    .slice(0, 4)

  return (
    <footer id="contact" className="mt-20 border-t border-neutral-200 dark:border-neutral-800/80">
      <div className="mx-auto w-full max-w-[1040px] px-5 py-10">
        {/* Guides Quick Links */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Latest {currentPlatform ? `${currentPlatform} ` : ""}Guides
            </p>
            <Link
              href="/blog"
              className="text-xs font-semibold text-[#b47b53] transition-colors hover:text-foreground"
            >
              Read all guides →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
            {latestGuides.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex min-h-40 flex-col justify-between rounded-xl border border-neutral-200/90 bg-neutral-50/50 p-4 transition-all hover:border-[#b47b53]/50 hover:bg-neutral-100/50 dark:border-neutral-800/80 dark:bg-[#181513]/60 dark:hover:bg-[#181513]"
              >
                <span>
                  <span className="flex items-center justify-between gap-2 text-[10px] text-muted-foreground">
                    <span className="rounded-md bg-neutral-200/60 px-1.5 py-0.5 font-semibold text-foreground dark:bg-neutral-800">
                      {post.tag}
                    </span>
                    <span>{post.readTime}</span>
                  </span>
                  <span className="mt-2 block line-clamp-3 text-sm font-bold leading-snug text-foreground transition-colors group-hover:text-[#b47b53]">
                    {post.title}
                  </span>
                  <span className="mt-2 block line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {post.excerpt}
                  </span>
                </span>
                <span className="mt-3 text-xs font-semibold text-[#b47b53]">Read guide →</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-neutral-200 dark:border-neutral-800/60 pt-6 text-sm text-neutral-500 dark:text-neutral-400 sm:flex-row">
          <div className="flex items-center gap-2 shrink-0">
            <img
              src="/logo.png"
              alt="DevBrew logo"
              className="h-5 w-5 rounded-md object-contain"
            />
            <span className="font-semibold text-foreground">DevBrew</span>
            <span className="text-xs">© 2026 DevBrew. All rights reserved.</span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-5 gap-y-1.5 text-xs sm:flex-nowrap sm:justify-end">
            <Link className="whitespace-nowrap transition-colors hover:text-foreground" href="/blog">
              Blog & Guides
            </Link>
            <Link className="whitespace-nowrap transition-colors hover:text-foreground" href="/faq">
              FAQ
            </Link>
            <Link className="whitespace-nowrap transition-colors hover:text-foreground" href="/contact">
              Contact
            </Link>
            <Link className="whitespace-nowrap transition-colors hover:text-foreground" href="/privacy">
              Privacy
            </Link>
            <Link className="whitespace-nowrap transition-colors hover:text-foreground" href="/terms">
              Terms
            </Link>
            <Link className="whitespace-nowrap transition-colors hover:text-foreground" href="/dmca">
              DMCA
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}

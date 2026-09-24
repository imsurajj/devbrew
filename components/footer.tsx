"use client"

import * as React from "react"
import Link from "next/link"
import { ALL_TOOLS_LIST } from "@/lib/tools-config"

export function Footer() {
  return (
    <footer id="contact" className="mt-20 border-t border-neutral-200 dark:border-neutral-800/80">
      <div className="mx-auto w-full max-w-[1040px] px-5 py-10">
        {/* Tools Quick Links */}
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Popular Converters & Downloaders
          </p>
          <div className="flex flex-wrap gap-2">
            {ALL_TOOLS_LIST.map((tool) => {
              const href = tool.slug === "youtube-to-mp3" ? "/" : `/${tool.slug}`
              return (
                <Link
                  key={tool.slug}
                  href={href}
                  className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100/60 dark:bg-[#181513]/70 px-2.5 py-1 text-xs text-neutral-600 dark:text-neutral-400 hover:text-foreground hover:border-[#b47b53] transition-colors"
                >
                  {tool.name}
                </Link>
              )
            })}
          </div>
        </div>

        {/* Guides Quick Links */}
        <div className="mb-8 border-t border-neutral-200/60 dark:border-neutral-800/60 pt-6">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Popular Tutorials & Guides
            </p>
            <Link
              href="/blog"
              className="text-xs font-semibold text-[#b47b53] hover:underline"
            >
              View All Guides →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/blog/how-to-download-tiktok-videos-without-watermark"
              className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100/60 dark:bg-[#181513]/70 px-2.5 py-1 text-xs text-neutral-600 dark:text-neutral-400 hover:text-foreground hover:border-[#b47b53] transition-colors"
            >
              How to Download TikTok Without Watermark
            </Link>
            <Link
              href="/blog/how-to-convert-youtube-to-mp3-320kbps"
              className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100/60 dark:bg-[#181513]/70 px-2.5 py-1 text-xs text-neutral-600 dark:text-neutral-400 hover:text-foreground hover:border-[#b47b53] transition-colors"
            >
              Convert YouTube to 320kbps MP3
            </Link>
            <Link
              href="/blog/how-to-download-youtube-videos-in-1080p-4k-mp4"
              className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100/60 dark:bg-[#181513]/70 px-2.5 py-1 text-xs text-neutral-600 dark:text-neutral-400 hover:text-foreground hover:border-[#b47b53] transition-colors"
            >
              Download YouTube 1080p MP4
            </Link>
            <Link
              href="/blog/how-to-save-instagram-reels-and-videos-to-phone"
              className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100/60 dark:bg-[#181513]/70 px-2.5 py-1 text-xs text-neutral-600 dark:text-neutral-400 hover:text-foreground hover:border-[#b47b53] transition-colors"
            >
              Save Instagram Reels to Camera Roll
            </Link>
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

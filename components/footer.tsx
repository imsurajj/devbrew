"use client"

import * as React from "react"
import Link from "next/link"
import { ALL_TOOLS_LIST } from "@/lib/tools-config"

export function Footer() {
  return (
    <footer id="contact" className="mt-20 border-t border-neutral-200 dark:border-neutral-800/80">
      <div className="mx-auto w-full max-w-[800px] px-5 py-10">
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

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-neutral-200 dark:border-neutral-800/60 pt-6 text-sm text-neutral-500 dark:text-neutral-400 sm:flex-row">
          <div className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="DevBrew logo"
              className="h-5 w-5 rounded-md object-contain"
            />
            <span className="font-semibold text-foreground">devbrew</span>
            <span className="text-xs">© 2026 DevBrew. All rights reserved.</span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs">
            <a className="transition-colors hover:text-foreground" href="#faq">
              FAQ
            </a>
            <a className="transition-colors hover:text-foreground" href="#contact">
              Contact
            </a>
            <a className="transition-colors hover:text-foreground" href="#privacy">
              Privacy
            </a>
            <a className="transition-colors hover:text-foreground" href="#terms">
              Terms
            </a>
            <a className="transition-colors hover:text-foreground" href="#dmca">
              DMCA
            </a>
          </nav>
        </div>
      </div>
    </footer>
  )
}

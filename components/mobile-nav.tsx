"use client"

import * as React from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "motion/react"
import { X, ArrowUpRight, ChevronDown, Sun, Moon } from "lucide-react"
import { useTheme } from "./theme-provider"
import { ALL_TOOLS_LIST } from "@/lib/tools-config"

interface MobileNavProps {
  isOpen: boolean
  onClose: () => void
  onStartConverting: () => void
  currentSlug?: string
}

export function MobileNav({
  isOpen,
  onClose,
  onStartConverting,
  currentSlug,
}: MobileNavProps) {
  const { theme, toggleTheme } = useTheme()
  // Closed by default per user request
  const [platformsOpen, setPlatformsOpen] = React.useState(false)
  const [formatsOpen, setFormatsOpen] = React.useState(false)

  // Reset dropdowns when menu closes/opens
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
      setPlatformsOpen(false)
      setFormatsOpen(false)
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex flex-col bg-[#12100e] text-neutral-100"
        >
          {/* Top Bar with brand and borderless theme + close icons */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800/80 bg-[#161311]">
            <Link
              href="/"
              onClick={onClose}
              className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-neutral-100"
            >
              <img
                src="/logo.png"
                alt="DevBrew logo"
                className="h-7 w-7 rounded-lg object-contain"
              />
              <span className="text-xl font-bold tracking-tight text-white">DevBrew</span>
            </Link>

            {/* Right icons: Borderless theme toggle + close button */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800/50 transition-colors"
              >
                {theme === "dark" ? (
                  <Sun className="h-4.5 w-4.5 text-[#b47b53]" />
                ) : (
                  <Moon className="h-4.5 w-4.5 text-neutral-300" />
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800/50 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Links list - Compact items, closed by default, clean nested accordions */}
          <div className="flex-1 overflow-y-auto px-6 py-3 divide-y divide-neutral-800/40">
            {/* Platforms Accordion */}
            <div className="py-3">
              <button
                type="button"
                onClick={() => setPlatformsOpen(!platformsOpen)}
                className="flex w-full items-center justify-between text-sm font-semibold tracking-tight text-white hover:text-[#b47b53] transition-colors"
              >
                <span>Platforms</span>
                <ChevronDown
                  className={`h-4 w-4 text-neutral-400 transition-transform duration-200 ${platformsOpen ? "rotate-180 text-[#b47b53]" : ""
                    }`}
                />
              </button>

              <AnimatePresence>
                {platformsOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden pl-2 pt-2 space-y-1"
                  >
                    {ALL_TOOLS_LIST.map((tool) => {
                      const href = tool.slug === "youtube-to-mp3" ? "/" : `/${tool.slug}`
                      const isActive =
                        currentSlug === tool.slug ||
                        (!currentSlug && tool.slug === "youtube-to-mp3")
                      return (
                        <Link
                          key={tool.slug}
                          href={href}
                          onClick={onClose}
                          className={`flex items-center justify-between py-1.5 px-2.5 rounded-lg text-xs font-medium transition-colors ${isActive
                              ? "bg-[#b47b53]/20 text-[#c4865c] font-semibold"
                              : "text-neutral-400 hover:text-white hover:bg-neutral-800/40"
                            }`}
                        >
                          <span className="flex items-center gap-2">
                            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#b47b53]" />
                            {tool.name}
                          </span>
                          <span className="text-[10px] text-neutral-500 uppercase font-mono">
                            {tool.platform}
                          </span>
                        </Link>
                      )
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Formats Accordion */}
            <div className="py-3">
              <button
                type="button"
                onClick={() => setFormatsOpen(!formatsOpen)}
                className="flex w-full items-center justify-between text-sm font-semibold tracking-tight text-white hover:text-[#b47b53] transition-colors"
              >
                <span>Formats</span>
                <ChevronDown
                  className={`h-4 w-4 text-neutral-400 transition-transform duration-200 ${formatsOpen ? "rotate-180 text-[#b47b53]" : ""
                    }`}
                />
              </button>

              <AnimatePresence>
                {formatsOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden pl-2 pt-2 space-y-1"
                  >
                    <Link
                      href="/"
                      onClick={onClose}
                      className="block py-1.5 px-2.5 rounded-lg text-xs font-medium text-neutral-400 hover:text-white hover:bg-neutral-800/40"
                    >
                      MP3 Audio (320kbps)
                    </Link>
                    <Link
                      href="/youtube-to-mp4"
                      onClick={onClose}
                      className="block py-1.5 px-2.5 rounded-lg text-xs font-medium text-neutral-400 hover:text-white hover:bg-neutral-800/40"
                    >
                      MP4 Video (1080p & 4K)
                    </Link>
                    <Link
                      href="/tiktok-downloader"
                      onClick={onClose}
                      className="block py-1.5 px-2.5 rounded-lg text-xs font-medium text-neutral-400 hover:text-white hover:bg-neutral-800/40"
                    >
                      TikTok No Watermark MP4
                    </Link>
                    <Link
                      href="/instagram-downloader"
                      onClick={onClose}
                      className="block py-1.5 px-2.5 rounded-lg text-xs font-medium text-neutral-400 hover:text-white hover:bg-neutral-800/40"
                    >
                      Instagram Reels MP4 & Audio
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* How it works Link */}
            <div className="py-3">
              <a
                href="#how-it-works"
                onClick={onClose}
                className="flex items-center justify-between text-sm font-semibold tracking-tight text-white hover:text-[#b47b53] transition-colors"
              >
                <span>How it works</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
              </a>
            </div>

            {/* Guides & blog Link */}
            <div className="py-3">
              <Link
                href="/blog"
                onClick={onClose}
                className="flex items-center justify-between text-sm font-semibold tracking-tight text-white hover:text-[#b47b53] transition-colors"
              >
                <span>Guides & Blog</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
              </Link>
            </div>

            {/* FAQ Link */}
            <div className="py-3">
              <Link
                href="/faq"
                onClick={onClose}
                className="flex items-center justify-between text-sm font-semibold tracking-tight text-white hover:text-[#b47b53] transition-colors"
              >
                <span>FAQ</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
              </Link>
            </div>

            {/* Contact Link */}
            <div className="py-3">
              <Link
                href="/contact"
                onClick={onClose}
                className="flex items-center justify-between text-sm font-semibold tracking-tight text-white hover:text-[#b47b53] transition-colors"
              >
                <span>Contact & Support</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-neutral-400" />
              </Link>
            </div>
          </div>

          {/* Bottom Actions - Styled with app copper theme, zero neon */}
          <div className="p-6 bg-[#151210] border-t border-neutral-800/80">
            <button
              type="button"
              onClick={() => {
                onClose()
                onStartConverting()
              }}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#b47b53] py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#c3875d] active:scale-[0.99] transition-all shadow-md"
            >
              <span>Start converting</span>
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

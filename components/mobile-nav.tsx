"use client"

import * as React from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "motion/react"
import { X, ArrowUpRight, ChevronDown, ChevronRight, Sun, Moon } from "lucide-react"
import { useTheme } from "./theme-provider"
import { ALL_TOOLS_LIST } from "@/lib/tools-config"

const PLATFORM_ICONS: Record<string, string> = {
  YouTube: "https://cdn.simpleicons.org/youtube",
  TikTok: "https://cdn.simpleicons.org/tiktok",
  Instagram: "https://cdn.simpleicons.org/instagram",
  Twitter: "https://cdn.simpleicons.org/x",
  SoundCloud: "https://cdn.simpleicons.org/soundcloud",
}

const DARK_PLATFORM_ICONS: Record<string, string> = {
  TikTok: "https://cdn.simpleicons.org/tiktok/ffffff",
  Twitter: "https://cdn.simpleicons.org/x/ffffff",
}

const PLATFORMS = Array.from(new Set(ALL_TOOLS_LIST.map((tool) => tool.platform)))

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
  const [openPlatform, setOpenPlatform] = React.useState<string | null>(null)

  // Reset dropdowns when menu closes/opens
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
      setPlatformsOpen(false)
      setOpenPlatform(null)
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

          {/* Links list - compact and quiet on small screens */}
          <div className="flex-1 overflow-y-auto px-5 py-3 divide-y divide-neutral-800/40">
            {/* Platforms Accordion */}
            <div className="py-2.5">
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
                    className="overflow-hidden pl-0.5 pt-2"
                  >
                    {PLATFORMS.map((platform) => {
                      const isOpen = openPlatform === platform
                      const platformTools = ALL_TOOLS_LIST.filter((tool) => tool.platform === platform)
                      return (
                        <div key={platform}>
                          <button
                            type="button"
                            onClick={() => setOpenPlatform(isOpen ? null : platform)}
                            className={`group flex w-full items-center justify-between rounded-md px-2.5 py-3 text-left text-sm font-semibold transition-colors ${isOpen
                              ? "bg-neutral-800/45 text-[#c4865c]"
                              : "text-neutral-300 hover:bg-neutral-800/40 hover:text-white"
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <img
                                src={theme === "dark" && DARK_PLATFORM_ICONS[platform]
                                  ? DARK_PLATFORM_ICONS[platform]
                                  : PLATFORM_ICONS[platform]}
                                width="18"
                                height="18"
                                alt=""
                                className="h-[18px] w-[18px] object-contain transition-transform duration-200 group-hover:scale-110"
                              />
                              {platform}
                            </span>
                            <ChevronRight
                              className={`h-4 w-4 text-neutral-500 transition-transform duration-200 ${isOpen ? "rotate-90 text-[#b47b53]" : "group-hover:translate-x-0.5"
                                }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.18, ease: "easeOut" }}
                                className="overflow-hidden pl-8"
                              >
                                {platformTools.map((tool) => {
                                  const href = tool.slug === "youtube-to-mp3" ? "/" : `/${tool.slug}`
                                  const isActive =
                                    currentSlug === tool.slug ||
                                    (!currentSlug && tool.slug === "youtube-to-mp3")
                                  return (
                                    <Link
                                      key={tool.slug}
                                      href={href}
                                      onClick={onClose}
                                      className={`block border-l py-2 pl-3 text-sm transition-colors ${isActive
                                        ? "border-[#b47b53] text-[#c4865c] font-semibold"
                                        : "border-neutral-800 text-neutral-400 hover:border-neutral-600 hover:text-white"
                                        }`}
                                    >
                                      {tool.name}
                                    </Link>
                                  )
                                })}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* How it works Link */}
            <div className="py-3">
              <a
                href="#how-it-works"
                onClick={onClose}
                className="block text-sm font-semibold tracking-tight text-white hover:text-[#b47b53] transition-colors"
              >
                <span>How it works</span>
              </a>
            </div>

            {/* Guides & blog Link */}
            <div className="py-3">
              <Link
                href="/blog"
                onClick={onClose}
                className="block text-sm font-semibold tracking-tight text-white hover:text-[#b47b53] transition-colors"
              >
                <span>Guides & Blog</span>
              </Link>
            </div>

            {/* FAQ Link */}
            <div className="py-3">
              <Link
                href="/faq"
                onClick={onClose}
                className="block text-sm font-semibold tracking-tight text-white hover:text-[#b47b53] transition-colors"
              >
                <span>FAQ</span>
              </Link>
            </div>

            {/* Contact Link */}
            <div className="py-3">
              <Link
                href="/contact"
                onClick={onClose}
                className="block text-sm font-semibold tracking-tight text-white hover:text-[#b47b53] transition-colors"
              >
                <span>Contact & Support</span>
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

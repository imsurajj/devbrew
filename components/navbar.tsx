"use client"

import * as React from "react"
import Link from "next/link"
import { Sun, Moon, Menu, ChevronDown, ArrowRight } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { useTheme } from "./theme-provider"
import { ALL_TOOLS_LIST } from "@/lib/tools-config"
import { MobileNav } from "@/components/mobile-nav"

interface NavbarProps {
  currentSlug?: string
}

const PLATFORM_ICONS: Record<string, string> = {
  YouTube: "🎬",
  TikTok: "🎵",
  Instagram: "📸",
  Twitter: "🐦",
  SoundCloud: "🎧",
}

const PLATFORM_DESCS: Record<string, string> = {
  "youtube-to-mp3": "Extract 320kbps MP3 audio",
  "youtube-to-mp4": "Download 1080p/4K video",
  "tiktok-downloader": "Save without watermark",
  "instagram-downloader": "Reels, Stories & Carousels",
  "twitter-downloader": "Videos & looping GIFs",
  "soundcloud-downloader": "Tracks, sets & podcasts",
}

export function Navbar({ currentSlug }: NavbarProps) {
  const { theme, toggleTheme } = useTheme()
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false)
  const [platformsOpen, setPlatformsOpen] = React.useState(false)

  const platformsTimerRef = React.useRef<NodeJS.Timeout | null>(null)
  const platformsRef = React.useRef<HTMLDivElement>(null)

  // Clear timers on unmount
  React.useEffect(() => {
    return () => {
      if (platformsTimerRef.current) clearTimeout(platformsTimerRef.current)
    }
  }, [])

  // Close on outside click
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (platformsRef.current && !platformsRef.current.contains(event.target as Node)) {
        setPlatformsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Platforms hover handlers
  const handlePlatformsMouseEnter = () => {
    if (platformsTimerRef.current) {
      clearTimeout(platformsTimerRef.current)
      platformsTimerRef.current = null
    }
    setPlatformsOpen(true)
  }

  const handlePlatformsMouseLeave = () => {
    if (platformsTimerRef.current) {
      clearTimeout(platformsTimerRef.current)
    }
    platformsTimerRef.current = setTimeout(() => {
      setPlatformsOpen(false)
    }, 2000)
  }

  return (
    <>
      <MobileNav
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        onStartConverting={() => { }}
      />
      <header className="mx-auto flex w-full max-w-[960px] items-center justify-between px-5 py-3.5 relative z-40">
        {/* Brand Logo - DevBrew */}
        <Link
          className="flex items-center gap-2.5 text-[1.35rem] font-extrabold tracking-tight text-foreground transition-opacity hover:opacity-90"
          href="/"
        >
          <img
            src="/logo.png"
            alt="DevBrew logo"
            className="h-7 w-7 rounded-lg object-contain"
          />
          <span className="tracking-tight text-foreground font-black">DevBrew</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="flex items-center gap-1">
          {/* Platforms Dropdown */}
          <div
            className="relative hidden sm:block"
            ref={platformsRef}
            onMouseEnter={handlePlatformsMouseEnter}
            onMouseLeave={handlePlatformsMouseLeave}
          >
            <button
              type="button"
              onClick={() => setPlatformsOpen((prev) => !prev)}
              className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors ${platformsOpen
                  ? "bg-neutral-200/60 dark:bg-neutral-800/80 text-foreground"
                  : "text-foreground/80 hover:bg-neutral-200/50 hover:text-foreground dark:hover:bg-neutral-800/60"
                }`}
            >
              <span>Tools</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${platformsOpen ? "rotate-180" : ""
                  }`}
              />
            </button>

            <AnimatePresence>
              {platformsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.96 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  onMouseEnter={handlePlatformsMouseEnter}
                  onMouseLeave={handlePlatformsMouseLeave}
                  className="absolute left-0 top-full mt-2 w-[300px] overflow-hidden rounded-2xl border border-neutral-200/90 dark:border-neutral-800/80 bg-white/98 dark:bg-[#161311]/98 backdrop-blur-xl p-1.5 shadow-2xl z-50"
                >
                  <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Download & Convert
                  </div>
                  <div className="space-y-0.5">
                    {ALL_TOOLS_LIST.map((t) => {
                      const href = t.slug === "youtube-to-mp3" ? "/" : `/${t.slug}`
                      const isActive = currentSlug === t.slug || (!currentSlug && t.slug === "youtube-to-mp3")
                      const icon = PLATFORM_ICONS[t.platform] || "🔗"
                      const desc = PLATFORM_DESCS[t.slug] || ""
                      return (
                        <Link
                          key={t.slug}
                          href={href}
                          onClick={() => setPlatformsOpen(false)}
                          className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${isActive
                              ? "bg-[#b47b53]/10 text-[#b47b53]"
                              : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/60"
                            }`}
                        >
                          <span className="text-lg shrink-0 leading-none">{icon}</span>
                          <div className="flex-1 min-w-0">
                            <div className={`text-[13px] font-semibold leading-tight ${isActive ? "text-[#b47b53]" : ""}`}>
                              {t.name}
                            </div>
                            {desc && (
                              <div className="text-[11px] text-muted-foreground mt-0.5 leading-tight">
                                {desc}
                              </div>
                            )}
                          </div>
                          <ArrowRight className={`h-3.5 w-3.5 shrink-0 transition-all duration-200 ${isActive
                              ? "text-[#b47b53] opacity-100 translate-x-0"
                              : "opacity-0 -translate-x-1 group-hover:opacity-50 group-hover:translate-x-0"
                            }`} />
                        </Link>
                      )
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            className="hidden rounded-lg px-2.5 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-neutral-200/50 hover:text-foreground dark:hover:bg-neutral-800/60 sm:block"
            href="/blog"
          >
            Blog
          </Link>

          <Link
            className="hidden rounded-lg px-2.5 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-neutral-200/50 hover:text-foreground dark:hover:bg-neutral-800/60 sm:block"
            href="/faq"
          >
            FAQ
          </Link>

          <Link
            className="hidden rounded-lg px-2.5 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-neutral-200/50 hover:text-foreground dark:hover:bg-neutral-800/60 sm:block"
            href="/contact"
          >
            Contact
          </Link>

          {/* Theme Toggle Button - BORDERLESS */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-foreground/75 hover:text-foreground hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="h-4.5 w-4.5" />
            ) : (
              <Moon className="h-4.5 w-4.5" />
            )}
          </button>

          {/* Mobile Menu Hamburger - BORDERLESS */}
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-foreground/75 hover:text-foreground hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 transition-colors sm:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </nav>
      </header>

      {/* Divider */}
      <div className="h-px w-full bg-neutral-200/80 dark:bg-neutral-800/70" />
    </>
  )
}

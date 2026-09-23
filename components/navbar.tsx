"use client"

import * as React from "react"
import Link from "next/link"
import { Sun, Moon, Menu, ChevronDown, Video, Music, Sparkles } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { useTheme } from "./theme-provider"
import { ALL_TOOLS_LIST } from "@/lib/tools-config"

interface NavbarProps {
  onOpenMobileNav: () => void
  currentSlug?: string
}

export function Navbar({ onOpenMobileNav, currentSlug }: NavbarProps) {
  const { theme, toggleTheme } = useTheme()
  const [platformsOpen, setPlatformsOpen] = React.useState(false)
  const [formatsOpen, setFormatsOpen] = React.useState(false)

  const platformsTimerRef = React.useRef<NodeJS.Timeout | null>(null)
  const formatsTimerRef = React.useRef<NodeJS.Timeout | null>(null)

  const platformsRef = React.useRef<HTMLDivElement>(null)
  const formatsRef = React.useRef<HTMLDivElement>(null)

  // Clear timers on unmount
  React.useEffect(() => {
    return () => {
      if (platformsTimerRef.current) clearTimeout(platformsTimerRef.current)
      if (formatsTimerRef.current) clearTimeout(formatsTimerRef.current)
    }
  }, [])

  // Close on outside click
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (platformsRef.current && !platformsRef.current.contains(event.target as Node)) {
        setPlatformsOpen(false)
      }
      if (formatsRef.current && !formatsRef.current.contains(event.target as Node)) {
        setFormatsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Platforms hover handlers - immediately closes formats if open
  const handlePlatformsMouseEnter = () => {
    if (formatsTimerRef.current) {
      clearTimeout(formatsTimerRef.current)
      formatsTimerRef.current = null
    }
    setFormatsOpen(false)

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

  // Formats hover handlers - immediately closes platforms if open
  const handleFormatsMouseEnter = () => {
    if (platformsTimerRef.current) {
      clearTimeout(platformsTimerRef.current)
      platformsTimerRef.current = null
    }
    setPlatformsOpen(false)

    if (formatsTimerRef.current) {
      clearTimeout(formatsTimerRef.current)
      formatsTimerRef.current = null
    }
    setFormatsOpen(true)
  }

  const handleFormatsMouseLeave = () => {
    if (formatsTimerRef.current) {
      clearTimeout(formatsTimerRef.current)
    }
    formatsTimerRef.current = setTimeout(() => {
      setFormatsOpen(false)
    }, 2000)
  }

  return (
    <>
      <header className="mx-auto flex w-full max-w-[800px] items-center justify-between px-5 py-3.5 relative z-40">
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
          <span className="tracking-tight text-foreground font-black">devbrew</span>
        </Link>

        {/* Desktop Navigation - Clean, borderless controls */}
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
              onClick={() => {
                if (formatsTimerRef.current) clearTimeout(formatsTimerRef.current)
                setFormatsOpen(false)
                setPlatformsOpen((prev) => !prev)
              }}
              className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors ${
                platformsOpen
                  ? "bg-neutral-200/60 dark:bg-neutral-800/80 text-foreground"
                  : "text-foreground/80 hover:bg-neutral-200/50 hover:text-foreground dark:hover:bg-neutral-800/60"
              }`}
            >
              <span>Platforms</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  platformsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {platformsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 4, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 3, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  onMouseEnter={handlePlatformsMouseEnter}
                  onMouseLeave={handlePlatformsMouseLeave}
                  className="absolute left-0 top-full mt-2 w-64 overflow-hidden rounded-2xl border border-neutral-200/90 dark:border-neutral-800/80 bg-white/95 dark:bg-[#161311]/95 backdrop-blur-md p-2 shadow-2xl z-50"
                >
                  <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Supported Tools
                  </div>
                  <div className="space-y-1">
                    {ALL_TOOLS_LIST.map((t) => {
                      const href = t.slug === "youtube-to-mp3" ? "/" : `/${t.slug}`
                      const isActive = currentSlug === t.slug || (!currentSlug && t.slug === "youtube-to-mp3")
                      return (
                        <Link
                          key={t.slug}
                          href={href}
                          onClick={() => setPlatformsOpen(false)}
                          className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs sm:text-sm font-medium transition-colors ${
                            isActive
                              ? "bg-[#b47b53]/15 text-[#b47b53] font-semibold"
                              : "text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/60"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#b47b53]" />
                            {t.name}
                          </span>
                          <span className="text-[10px] text-muted-foreground uppercase font-bold">
                            {t.platform}
                          </span>
                        </Link>
                      )
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Formats Dropdown */}
          <div
            className="relative hidden sm:block"
            ref={formatsRef}
            onMouseEnter={handleFormatsMouseEnter}
            onMouseLeave={handleFormatsMouseLeave}
          >
            <button
              type="button"
              onClick={() => {
                if (platformsTimerRef.current) clearTimeout(platformsTimerRef.current)
                setPlatformsOpen(false)
                setFormatsOpen((prev) => !prev)
              }}
              className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors ${
                formatsOpen
                  ? "bg-neutral-200/60 dark:bg-neutral-800/80 text-foreground"
                  : "text-foreground/80 hover:bg-neutral-200/50 hover:text-foreground dark:hover:bg-neutral-800/60"
              }`}
            >
              <span>Formats</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  formatsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {formatsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 4, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 3, scale: 0.97 }}
                  transition={{ duration: 0.15 }}
                  onMouseEnter={handleFormatsMouseEnter}
                  onMouseLeave={handleFormatsMouseLeave}
                  className="absolute left-0 top-full mt-2 w-60 overflow-hidden rounded-2xl border border-neutral-200/90 dark:border-neutral-800/80 bg-white/95 dark:bg-[#161311]/95 backdrop-blur-md p-2 shadow-2xl z-50"
                >
                  <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Available Codecs
                  </div>
                  <div className="space-y-1">
                    <Link
                      href="/"
                      onClick={() => setFormatsOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/60"
                    >
                      <Music className="h-4 w-4 text-[#b47b53]" />
                      <span>MP3 Audio (320kbps)</span>
                    </Link>
                    <Link
                      href="/youtube-to-mp4"
                      onClick={() => setFormatsOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/60"
                    >
                      <Video className="h-4 w-4 text-[#b47b53]" />
                      <span>MP4 Video (1080p/4K)</span>
                    </Link>
                    <Link
                      href="/tiktok-downloader"
                      onClick={() => setFormatsOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/60"
                    >
                      <Sparkles className="h-4 w-4 text-[#b47b53]" />
                      <span>No Watermark MP4</span>
                    </Link>
                    <Link
                      href="/soundcloud-downloader"
                      onClick={() => setFormatsOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/60"
                    >
                      <Music className="h-4 w-4 text-[#b47b53]" />
                      <span>WAV / FLAC Lossless</span>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            className="hidden rounded-lg px-2.5 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-neutral-200/50 hover:text-foreground dark:hover:bg-neutral-800/60 sm:block"
            href="#faq"
          >
            FAQ
          </a>

          <a
            className="hidden rounded-lg px-2.5 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-neutral-200/50 hover:text-foreground dark:hover:bg-neutral-800/60 sm:block"
            href="#contact"
          >
            Contact
          </a>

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
            onClick={onOpenMobileNav}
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

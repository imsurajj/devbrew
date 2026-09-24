"use client"

import * as React from "react"
import Link from "next/link"
import { Sun, Moon, Menu, ChevronDown, ChevronRight } from "lucide-react"
import { motion, AnimatePresence } from "motion/react"
import { useTheme } from "./theme-provider"
import { ALL_TOOLS_LIST } from "@/lib/tools-config"
import { MobileNav } from "@/components/mobile-nav"

interface NavbarProps {
  currentSlug?: string
}

const TOOLS_BY_PLATFORM = ALL_TOOLS_LIST.reduce<Record<string, typeof ALL_TOOLS_LIST>>(
  (groups, tool) => {
    const platformTools = groups[tool.platform] || []
    platformTools.push(tool)
    groups[tool.platform] = platformTools
    return groups
  },
  {},
)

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

export function Navbar({ currentSlug }: NavbarProps) {
  const { theme, toggleTheme } = useTheme()
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false)
  const [platformsOpen, setPlatformsOpen] = React.useState(false)
  const [activePlatform, setActivePlatform] = React.useState<string | null>(null)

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
        setActivePlatform(null)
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
      setActivePlatform(null)
    }, 1500)
  }

  const closePlatforms = () => {
    if (platformsTimerRef.current) clearTimeout(platformsTimerRef.current)
    setPlatformsOpen(false)
    setActivePlatform(null)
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
            className="h-7 w-7 rounded-lg bg-[#161311] object-contain p-0.5 ring-1 ring-[#b47b53]/50 dark:bg-[#161311]"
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
              onClick={() => {
                setPlatformsOpen((prev) => !prev)
                setActivePlatform(null)
              }}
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
                  className="absolute left-0 top-full z-[60] mt-2 w-[190px] max-w-[80vw] overflow-visible rounded-xl border border-neutral-200 bg-white p-1.5 shadow-lg dark:border-neutral-800 dark:bg-[#161311]"
                >
                  <div className="relative">
                    {Object.keys(TOOLS_BY_PLATFORM).map((platform, platformIndex) => (
                      <button
                        key={platform}
                        type="button"
                        onMouseEnter={() => setActivePlatform(platform)}
                        onFocus={() => setActivePlatform(platform)}
                        onClick={() => setActivePlatform(platform)}
                        className={`group flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left text-xs font-semibold transition-colors ${activePlatform === platform
                          ? "bg-neutral-100/60 text-foreground dark:bg-neutral-800/50"
                          : "text-neutral-700 hover:bg-neutral-100/60 dark:text-neutral-300 dark:hover:bg-neutral-800/40"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <img
                            src={theme === "dark" && DARK_PLATFORM_ICONS[platform]
                              ? DARK_PLATFORM_ICONS[platform]
                              : PLATFORM_ICONS[platform]}
                            width="18"
                            height="18"
                            alt={platform}
                            className="h-[18px] w-[18px] object-contain transition-transform duration-200 group-hover:scale-110"
                          />
                          <span>{platform}</span>
                        </span>
                        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5" />
                      </button>
                    ))}

                    <AnimatePresence mode="wait" initial={false}>
                      {activePlatform && (
                        <motion.div
                          key={activePlatform}
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 6 }}
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          style={{
                            top: `${Object.keys(TOOLS_BY_PLATFORM).indexOf(activePlatform) * 36 + 6}px`,
                          }}
                          className="absolute left-full z-[70] ml-2 w-[210px] max-w-[calc(80vw-12px)] rounded-xl border border-neutral-200 bg-white p-1.5 shadow-lg dark:border-neutral-800 dark:bg-[#161311]"
                          onMouseEnter={() => {
                            if (platformsTimerRef.current) clearTimeout(platformsTimerRef.current)
                          }}
                        >
                          <div>
                            {(TOOLS_BY_PLATFORM[activePlatform] || []).map((tool) => {
                              const href = tool.slug === "youtube-to-mp3" ? "/" : `/${tool.slug}`
                              return (
                                <Link
                                  key={tool.slug}
                                  href={href}
                                  onClick={() => {
                                    setPlatformsOpen(false)
                                    setActivePlatform(null)
                                  }}
                                  className="block rounded-md px-2 py-2 text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-100/60 dark:text-neutral-300 dark:hover:bg-neutral-800/40"
                                >
                                  {tool.name}
                                </Link>
                              )
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            onMouseEnter={closePlatforms}
            onFocus={closePlatforms}
            className="hidden rounded-lg px-2.5 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-neutral-200/50 hover:text-foreground dark:hover:bg-neutral-800/60 sm:block"
            href="/blog"
          >
            Blog
          </Link>

          <Link
            onMouseEnter={closePlatforms}
            onFocus={closePlatforms}
            className="hidden rounded-lg px-2.5 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-neutral-200/50 hover:text-foreground dark:hover:bg-neutral-800/60 sm:block"
            href="/faq"
          >
            FAQ
          </Link>

          <Link
            onMouseEnter={closePlatforms}
            onFocus={closePlatforms}
            className="hidden rounded-lg px-2.5 py-1.5 text-sm font-medium text-foreground/80 transition-colors hover:bg-neutral-200/50 hover:text-foreground dark:hover:bg-neutral-800/60 sm:block"
            href="/contact"
          >
            Contact
          </Link>

          {/* Theme Toggle Button - BORDERLESS */}
          <button
            type="button"
            onClick={toggleTheme}
            onMouseEnter={closePlatforms}
            onFocus={closePlatforms}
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

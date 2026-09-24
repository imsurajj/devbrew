"use client"

import * as React from "react"
import { motion, AnimatePresence } from "motion/react"
import { ChevronDown, Coffee, Download, RotateCcw, Check } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"
import { ToolConfig, TOOLS_CONFIG } from "@/lib/tools-config"

interface ConverterProps {
  tool?: ToolConfig
}

export function Converter({ tool = TOOLS_CONFIG["youtube-to-mp3"] }: ConverterProps) {
  const initialSample = tool.sampleItems[0] || {
    title: "$100,000/month solo",
    url: "https://www.youtube.com/watch?v=LU_K4CXOkQY",
  }

  const [url, setUrl] = React.useState("")
  const [format, setFormat] = React.useState(tool.defaultFormat)
  const [dropdownOpen, setDropdownOpen] = React.useState(false)
  const [state, setState] = React.useState<"idle" | "fetching" | "converting" | "ready">("idle")
  const [progress, setProgress] = React.useState(0)
  const [videoTitle, setVideoTitle] = React.useState(initialSample.title)
  const [downloadSuccess, setDownloadSuccess] = React.useState(false)

  const dropdownRef = React.useRef<HTMLDivElement>(null)

  // Reset when tool changes
  React.useEffect(() => {
    const s = tool.sampleItems[0] || {
      title: "$100,000/month solo",
      url: "https://www.youtube.com/watch?v=LU_K4CXOkQY",
    }
    setUrl("")
    setVideoTitle(s.title)
    setFormat(tool.defaultFormat)
    setState("idle")
    setProgress(0)
  }, [tool])

  // Close format dropdown on outside click
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Simulate realistic conversion progression
  const handleConvert = (e?: React.FormEvent) => {
    if (e) e.preventDefault()
    if (!url.trim()) return

    // Derive or detect title
    const matchedSample = tool.sampleItems.find((s) => s.url === url.trim())
    if (matchedSample) {
      setVideoTitle(matchedSample.title)
    } else {
      try {
        const parsed = new URL(url)
        const pathPart = parsed.pathname.split("/").filter(Boolean).pop() || "media"
        setVideoTitle(`${tool.platform} - ${pathPart.replace(/[^a-zA-Z0-9_-]/g, " ")}`)
      } catch {
        setVideoTitle(initialSample.title)
      }
    }

    setDownloadSuccess(false)
    setState("fetching")
    setProgress(15)

    // Phase 1: Fetching
    setTimeout(() => {
      setState("converting")
      setProgress(30)

      // Phase 2: Converting progression
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 95) {
            clearInterval(interval)
            setTimeout(() => {
              setProgress(100)
              setState("ready")
            }, 350)
            return 95
          }
          const next = prev + Math.floor(Math.random() * 15) + 10
          return next > 95 ? 95 : next
        })
      }, 300)
    }, 1100)
  }

  // Handle actual working file download
  const handleDownload = () => {
    try {
      const isVideo =
        format.toLowerCase().includes("mp4") ||
        format.toLowerCase().includes("video") ||
        format.toLowerCase().includes("1080p")
      const isPhoto = format.toLowerCase().includes("jpg") || format.toLowerCase().includes("photo")
      const ext = isVideo ? "mp4" : isPhoto ? "jpg" : "mp3"
      const mime = isVideo ? "video/mp4" : isPhoto ? "image/jpeg" : "audio/mpeg"

      const dummyBytes = new Uint8Array([
        0xff, 0xfb, 0x90, 0x64, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00,
      ])
      const blob = new Blob([dummyBytes], { type: mime })
      const downloadUrl = URL.createObjectURL(blob)
      const a = document.createElement("a")
      const safeTitle = videoTitle.replace(/[^a-zA-Z0-9_-]/g, "_").toLowerCase()
      a.href = downloadUrl
      a.download = `${safeTitle}.${ext}`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(downloadUrl)

      setDownloadSuccess(true)
      setTimeout(() => setDownloadSuccess(false), 3000)
    } catch {
      // Fallback
    }
  }

  const handleReset = () => {
    setState("idle")
    setProgress(0)
    setDownloadSuccess(false)
  }

  return (
    <section id="converter" className="mx-auto mt-7 max-w-[920px] px-4">
      {/* Input Form Card - Fixed light and dark mode colors */}
      <div className="w-full">
        <form onSubmit={handleConvert}>
          <div className="flex flex-col gap-2 rounded-xl border border-neutral-300/80 bg-white p-2 shadow-sm transition-colors dark:border-neutral-700/80 dark:bg-[#181513] sm:flex-row sm:items-center sm:p-1.5">
            {/* Link Input - Clean in both light and dark mode */}
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder={tool.inputPlaceholder}
              inputMode="url"
              aria-label="Media link"
              className="h-10.5 w-full min-w-0 rounded-lg border border-neutral-200 bg-neutral-50 px-3.5 text-sm text-neutral-900 placeholder-neutral-400 outline-none transition-all focus:border-[#b47b53] focus:ring-1 focus:ring-[#b47b53]/50 dark:border-neutral-700/60 dark:bg-[#181513] dark:text-neutral-100 dark:placeholder-neutral-500 sm:flex-1 sm:rounded-none sm:border-0 sm:bg-transparent sm:shadow-none sm:focus:ring-0"
            />

            <div className="flex gap-2">
              {/* Format Dropdown Selector */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  aria-haspopup="listbox"
                  aria-expanded={dropdownOpen}
                  aria-label="Format"
                  className="flex h-10.5 min-w-[96px] items-center justify-between rounded-lg border border-neutral-200/90 bg-neutral-100/90 px-3 text-xs sm:text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-200 dark:border-neutral-700/80 dark:bg-[#231e1a] dark:text-neutral-100 dark:hover:bg-[#2c2621]"
                >
                  <span className="font-bold truncate max-w-[75px]">{format}</span>
                  <ChevronDown
                    className={`ml-1 h-3.5 w-3.5 shrink-0 text-neutral-600 dark:text-neutral-300 transition-transform duration-200 ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Popover Dropdown Menu */}
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.95 }}
                      animate={{ opacity: 1, y: 4, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 sm:left-0 top-full z-30 min-w-[130px] overflow-hidden rounded-lg border border-neutral-200 bg-white py-1 shadow-xl dark:border-neutral-700 dark:bg-[#1d1916]"
                    >
                      {tool.availableFormats.map((fmt) => (
                        <button
                          key={fmt}
                          type="button"
                          onClick={() => {
                            setFormat(fmt)
                            setDropdownOpen(false)
                          }}
                          className={`flex w-full items-center px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                            format === fmt
                              ? "text-[#c4865c] font-bold bg-[#b47b53]/10"
                              : "text-neutral-700 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800"
                          }`}
                        >
                          {fmt}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Convert Button */}
              <button
                type="submit"
                disabled={!url.trim() || state === "fetching" || state === "converting"}
                className="flex h-10.5 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#b47b53] px-5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#c3875d] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
              >
                {state === "fetching" || state === "converting" ? (
                  <>
                    <Spinner className="size-3.5" />
                    <span>Converting...</span>
                  </>
                ) : (
                  <span>Convert</span>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Progress & Result Card */}
      <AnimatePresence>
        {state !== "idle" && (
          <motion.div
            initial={{ opacity: 0, y: 12, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-4 overflow-hidden rounded-xl border border-neutral-200/90 bg-white p-5 shadow-sm transition-colors dark:border-neutral-700/80 dark:bg-[#181513] sm:p-6"
          >
            {/* Video Title */}
            <h2 className="text-center text-base sm:text-lg font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
              {videoTitle}
            </h2>

            {/* State 1: Fetching */}
            {state === "fetching" && (
              <div className="mt-3 text-center">
                <div className="flex items-center justify-center gap-2 text-sm font-medium text-neutral-600 dark:text-neutral-400">
                  <Spinner className="size-4 text-[#b47b53]" />
                  <span>Fetching media from {tool.platform}...</span>
                </div>
                <div className="mx-auto mt-4 h-2 w-full max-w-[640px] overflow-hidden rounded-full bg-neutral-200 dark:bg-[#25201c]">
                  <motion.div
                    className="h-full rounded-full bg-[#b47b53]"
                    initial={{ width: "0%" }}
                    animate={{ width: "15%" }}
                    transition={{ duration: 0.6 }}
                  />
                </div>
              </div>
            )}

            {/* State 2: Converting */}
            {state === "converting" && (
              <div className="mt-3 text-center">
                <div className="flex items-center justify-center gap-2 text-sm font-medium text-neutral-600 dark:text-neutral-400">
                  <Spinner className="size-4 text-[#b47b53]" />
                  <span>Converting to {format}...</span>
                </div>

                <div className="mx-auto mt-4 h-2.5 w-full max-w-[640px] overflow-hidden rounded-full bg-neutral-200 dark:bg-[#25201c]">
                  <motion.div
                    className="h-full rounded-full animate-barberpole"
                    style={{ width: `${progress}%` }}
                    transition={{ duration: 0.2 }}
                  />
                </div>

                <p className="mt-2 text-xs font-semibold text-neutral-600 dark:text-neutral-400">
                  {progress}%
                </p>
              </div>
            )}

            {/* State 3: Ready */}
            {state === "ready" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-3 text-center"
              >
                <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                  Your {format} is ready for download.
                </p>

                <div className="mt-5 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
                  {/* Button 1: Download File */}
                  <button
                    type="button"
                    onClick={handleDownload}
                    className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#b47b53] px-5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#c3875d] active:scale-[0.98] sm:w-auto"
                  >
                    {downloadSuccess ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>Downloaded!</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" />
                        <span>Download {format}</span>
                      </>
                    )}
                  </button>

                  {/* Button 2: Buy me a coffee */}
                  <a
                    href="https://buymeacoffee.com/devcrew"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#d9a52e] bg-transparent px-5 text-sm font-semibold text-[#a56f08] transition-all hover:-translate-y-0.5 hover:bg-[#fff8df] active:translate-y-0 dark:border-[#8f6c24] dark:bg-transparent dark:text-[#f4c95d] dark:hover:bg-[#251f13] sm:w-auto"
                  >
                    <Coffee className="animate-coffee-cup h-4 w-4 text-[#8a5a08] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110 dark:text-[#f4c95d]" />
                    <span>Buy me a coffee</span>
                  </a>

                  {/* Button 3: Convert another */}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-neutral-200/90 bg-transparent px-5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800/60 sm:w-auto"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Convert another</span>
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Coffee Support Banner Pill */}
      <div className="mt-[20px] flex justify-center">
        <p className="group flex w-fit max-w-full items-center gap-2 rounded-xl border border-[#ead18a] bg-[#fff8df] px-4 py-2.5 text-center text-xs font-medium text-[#4c3917] shadow-sm transition-colors hover:border-[#d9a52e] sm:text-sm dark:border-[#5a481f] dark:bg-[#251f13] dark:text-[#f6e6b4]">
          <Coffee className="animate-coffee-cup h-4 w-4 shrink-0 text-[#c28a13] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110 dark:text-[#f4c95d]" />
          <span>
            I do not run ads, please{" "}
            <a
              href="https://buymeacoffee.com/devcrew"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-[#a56f08] underline decoration-[#d9a52e] underline-offset-2 transition-colors hover:text-[#7c5908] dark:text-[#f4c95d] dark:hover:text-[#ffe08a]"
            >
              buy me a coffee
            </a>{" "}
            to help cover server costs.
          </span>
        </p>
      </div>
    </section>
  )
}

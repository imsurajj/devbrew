"use client"

import Link from "next/link"
import { ArrowRight, Download, FileAudio, FileVideo, Image, Music2 } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ALL_TOOLS_LIST } from "@/lib/tools-config"

const PLATFORM_COLORS: Record<string, string> = {
  YouTube: "text-red-500",
  TikTok: "text-cyan-400",
  Instagram: "text-pink-500",
  Twitter: "text-foreground",
  SoundCloud: "text-orange-500",
}

function getToolIcon(toolName: string) {
  if (toolName.includes("MP3") || toolName.includes("SoundCloud")) {
    return <FileAudio className="h-5 w-5" />
  }
  if (toolName.includes("MP4")) {
    return <FileVideo className="h-5 w-5" />
  }
  if (toolName.includes("Instagram")) {
    return <Image className="h-5 w-5" />
  }
  return <Music2 className="h-5 w-5" />
}

export function ToolHubClient() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <section className="mx-auto max-w-[920px] px-5 pb-12 pt-12 text-center sm:pt-20">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#b47b53]/30 bg-[#b47b53]/10 text-[#b47b53]">
            <Download className="h-6 w-6" />
          </div>
          <h1 className="mt-5 text-[34px] font-extrabold leading-tight tracking-tight sm:text-[46px]">
            Choose a tool for your media link
          </h1>
          <p className="mx-auto mt-4 max-w-[620px] text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            Download and convert public videos, audio, Reels, Shorts, and social media files in the format that fits your needs.
          </p>
        </section>

        <section className="mx-auto grid max-w-[920px] gap-3 px-5 pb-20 sm:grid-cols-2">
          {ALL_TOOLS_LIST.map((tool) => {
            const href = `/${tool.slug}`
            return (
              <Link
                key={tool.slug}
                href={href}
                className="group flex min-h-36 items-start gap-4 rounded-xl border border-neutral-200/90 bg-neutral-50/50 p-5 transition-all hover:-translate-y-0.5 hover:border-[#b47b53]/50 hover:bg-neutral-100/70 dark:border-neutral-800/80 dark:bg-[#181513]/60 dark:hover:bg-[#211c19]"
              >
                <span className={`${PLATFORM_COLORS[tool.platform] || "text-[#b47b53]"} mt-0.5 shrink-0`}>
                  {getToolIcon(tool.name)}
                </span>
                <span className="min-w-0 flex-1 text-left">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {tool.platform}
                  </span>
                  <span className="mt-1 block text-base font-bold text-foreground transition-colors group-hover:text-[#b47b53]">
                    {tool.name}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                    {tool.subtitle}
                  </span>
                </span>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-[#b47b53]" />
              </Link>
            )
          })}
        </section>
      </main>
      <Footer />
    </div>
  )
}

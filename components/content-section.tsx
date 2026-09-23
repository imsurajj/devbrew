"use client"

import * as React from "react"
import { motion, AnimatePresence } from "motion/react"
import { ChevronDown, Music, ShieldCheck, Zap, Smartphone } from "lucide-react"
import { ToolConfig, TOOLS_CONFIG } from "@/lib/tools-config"

interface ContentSectionProps {
  tool?: ToolConfig
}

export function ContentSection({ tool = TOOLS_CONFIG["youtube-to-mp3"] }: ContentSectionProps) {
  const [openFaqIndex, setOpenFaqIndex] = React.useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index)
  }

  const getIcon = (name: string) => {
    switch (name) {
      case "Zap":
        return <Zap className="h-5 w-5 text-[#b47b53] mb-2" />
      case "Music":
        return <Music className="h-5 w-5 text-[#b47b53] mb-2" />
      case "ShieldCheck":
        return <ShieldCheck className="h-5 w-5 text-[#b47b53] mb-2" />
      default:
        return <Smartphone className="h-5 w-5 text-[#b47b53] mb-2" />
    }
  }

  return (
    <>
      {/* Divider */}
      <div className="my-[4.5rem] h-px w-full bg-neutral-200 dark:bg-neutral-800/80" />

      {/* Feature Highlights Grid */}
      <section id="formats" className="mx-auto max-w-[800px] px-5 mb-14">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {tool.features.map((feat) => (
            <div
              key={feat.title}
              className="flex flex-col items-center rounded-xl border border-neutral-200 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#181513]/60 p-4 text-center"
            >
              {getIcon(feat.iconName)}
              <span className="text-sm font-semibold text-foreground">{feat.title}</span>
              <span className="text-xs text-muted-foreground mt-0.5">{feat.desc}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SEO Article & Documentation */}
      <section id="how-it-works" className="mx-auto max-w-[800px] px-5">
        <article className="text-left space-y-6">
          <p className="leading-relaxed text-muted-foreground text-[15px]">
            {tool.article.intro}
          </p>

          {tool.article.sections.map((sec) => (
            <div key={sec.heading} className="pt-4">
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                {sec.heading}
              </h2>

              {sec.isList ? (
                <ol className="mt-3 list-decimal space-y-2.5 pl-5 leading-relaxed text-muted-foreground text-[15px]">
                  {sec.content.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ol>
              ) : (
                sec.content.map((p, i) => (
                  <p key={i} className="mt-3 leading-relaxed text-muted-foreground text-[15px]">
                    {p}
                  </p>
                ))
              )}
            </div>
          ))}

          {/* Interactive FAQ Section */}
          <div id="faq" className="pt-6">
            <h2 className="text-xl font-bold tracking-tight text-foreground mb-4">
              Frequently asked questions
            </h2>
            <div className="space-y-3">
              {tool.faq.map((item, idx) => {
                const isOpen = openFaqIndex === idx
                return (
                  <div
                    key={item.q}
                    className="rounded-xl border border-neutral-200 dark:border-neutral-800/80 bg-neutral-50/50 dark:bg-[#181513]/40 overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="flex w-full items-center justify-between p-4 text-left font-semibold text-foreground hover:text-[#b47b53] transition-colors"
                    >
                      <span className="text-[15px]">{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#b47b53]" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="px-4 pb-4 pt-1"
                        >
                          <p className="text-[14px] leading-relaxed text-muted-foreground">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </article>
      </section>
    </>
  )
}

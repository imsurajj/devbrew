"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "motion/react"

export function LandingSplash() {
  const router = useRouter()
  const [step, setStep] = React.useState(1)
  const messages = [
    "Choosing the right tool",
    "Preparing your media workspace",
    "Opening the converter",
  ]

  React.useEffect(() => {
    const stepTimer = window.setInterval(() => {
      setStep((current) => Math.min(current + 1, 3))
    }, 900)
    const redirectTimer = window.setTimeout(() => {
      router.replace("/youtube-to-mp3")
    }, 3000)

    return () => {
      window.clearInterval(stepTimer)
      window.clearTimeout(redirectTimer)
    }
  }, [router])

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#12100e] text-white">
      <div className="flex flex-col items-center">
        <div className="relative flex h-20 w-20 items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={step}
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 1.1 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="absolute text-5xl font-extrabold tracking-tight text-[#f4c95d]"
            >
              {step}
            </motion.span>
          </AnimatePresence>
        </div>
        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.24em] text-neutral-400">
          {messages[step - 1]}
        </p>
      </div>
    </div>
  )
}

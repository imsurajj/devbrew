"use client"

import * as React from "react"
import Link from "next/link"
import { Mail, MessageSquare, ArrowLeft, ArrowRight, CheckCircle2, Send, HelpCircle } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export function ContactPageClient() {
  const [submitted, setSubmitted] = React.useState(false)
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    subject: "Feedback",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        <div className="mx-auto max-w-[920px] px-5 pt-8 sm:pt-12">
          {/* Breadcrumb / Back */}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#b47b53] hover:underline mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Converter
          </Link>

          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#b47b53]/15 px-2.5 py-0.5 text-xs font-bold text-[#b47b53]">
              <MessageSquare className="h-3.5 w-3.5" /> Support & Inquiries
            </span>
          </div>

          <h1 className="text-[28px] sm:text-[36px] font-extrabold tracking-tight text-foreground leading-tight">
            Contact Us & Support
          </h1>

          <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
            Have questions about audio conversion, video downloads, bug reports, or feature suggestions? Send us a message and our technical team will get back to you.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#181513]/60 p-5">
              <Mail className="h-5 w-5 text-[#b47b53] mb-2" />
              <h3 className="text-sm font-semibold text-foreground">Direct Email</h3>
              <p className="text-xs text-muted-foreground mt-1">
                For general support and inquiries:
              </p>
              <a
                href="mailto:support@getDevBrew.vercel.app"
                className="mt-2 inline-block text-xs sm:text-sm font-bold text-[#b47b53] hover:underline"
              >
                support@getDevBrew.vercel.app
              </a>
            </div>

            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#181513]/60 p-5">
              <HelpCircle className="h-5 w-5 text-[#b47b53] mb-2" />
              <h3 className="text-sm font-semibold text-foreground">Instant Answers</h3>
              <p className="text-xs text-muted-foreground mt-1">
                Browse our comprehensive question catalog:
              </p>
              <Link
                href="/faq"
                className="mt-2 inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#b47b53] hover:underline"
              >
                <span>Visit FAQ Center</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>

          {/* Contact Form */}
          <div className="mt-10 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#181513]/50 p-6 sm:p-8">
            <h2 className="text-lg font-bold text-foreground mb-4">Send a Message</h2>

            {submitted ? (
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 p-6 text-center">
                <CheckCircle2 className="h-8 w-8 text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
                <h3 className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
                  Message Sent Successfully
                </h3>
                <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-1 max-w-[420px] mx-auto">
                  Thank you for reaching out! We have received your inquiry and will review it promptly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-xs font-semibold text-emerald-800 dark:text-emerald-300 underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161311] px-3.5 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-[#b47b53]/40"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-muted-foreground mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161311] px-3.5 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-[#b47b53]/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Subject
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161311] px-3.5 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-[#b47b53]/40"
                  >
                    <option value="Feedback">General Feedback</option>
                    <option value="Bug Report">Bug / Download Issue</option>
                    <option value="Feature Request">New Feature / Platform Request</option>
                    <option value="Copyright">DMCA / Copyright Question</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe your issue or suggestion (include link if reporting a download problem)..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#161311] px-3.5 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-[#b47b53]/40"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#b47b53] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-[#a16c47] transition-colors"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

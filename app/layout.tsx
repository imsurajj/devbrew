import type { Metadata, Viewport } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"
import Script from "next/script"
import "./globals.css"
import { cn } from "@/lib/utils"
import { ThemeProvider } from "@/components/theme-provider"
import { Analytics } from "@vercel/analytics/next"

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
})

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#12100e" },
    { media: "(prefers-color-scheme: light)", color: "#faf8f5" },
  ],
  width: "device-width",
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL("https://getdevbrew.vercel.app"),
  title: {
    default: "Free Media Downloader & Video to MP3/MP4 Converter Online",
    template: "%s",
  },
  description:
    "Free online media downloader and converter. Download MP3 and MP4 from YouTube, TikTok, Instagram, Twitter / X, and SoundCloud in up to 320kbps & 1080p HD without software or popups.",
  keywords: [
    "youtube to mp3",
    "youtube to mp3 converter",
    "youtube video download",
    "free youtube video downloader",
    "youtube mp3 downloader 320kbps",
    "tiktok downloader without watermark",
    "tiktok video download without watermark",
    "instagram reel download",
    "download instagram reel",
    "instagram reels downloader",
    "twitter video downloader",
    "soundcloud to mp3 320kbps",
    "free ad-free converter",
    "y2mate alternative",
    "how to convert youtube to mp3 online",
    "safe youtube converter no virus",
    "free online video downloader",
  ],
  authors: [{ name: "Media Downloader" }],
  creator: "Media Downloader",
  publisher: "Media Downloader",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Free Online Media Downloader & Audio/Video Converter",
    description:
      "Download videos and audio from YouTube, TikTok, Instagram, Twitter / X, and SoundCloud without watermarks or ads.",
    url: "https://getdevbrew.vercel.app",
    siteName: "Media Downloader",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/banner.png",
        width: 1200,
        height: 630,
        alt: "Universal Media Downloader & MP3/MP4 Converter",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Online Media Downloader & Video/Audio Converter",
    description:
      "Download MP3 audio and MP4 videos from YouTube, TikTok, Instagram, Twitter / X and SoundCloud ad-free.",
    images: ["/banner.png"],
  },
  alternates: {
    canonical: "https://getdevbrew.vercel.app",
  },
  verification: {
    google: "Ma9zNKrnRDgOafD3KKmvRwkxJkbg63tWEgIjWbP2jUM",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={cn("h-full dark antialiased", plusJakartaSans.variable)}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground transition-colors selection:bg-[#b47b53]/30 selection:text-[#b47b53]">
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-7V1QPZ9GYF"
        />
        <Script id="google-analytics">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());

gtag('config', 'G-7V1QPZ9GYF');`}
        </Script>
        <Script
          id="bmc-widget"
          strategy="afterInteractive"
          data-name="BMC-Widget"
          data-cfasync="false"
          src="https://cdnjs.buymeacoffee.com/1.0.0/widget.prod.min.js"
          data-id="devcrew"
          data-description="Support DevBrew and keep fast, ad-free conversions running."
          data-message="Enjoying DevBrew? Buy me a coffee and help keep fast, ad-free conversions running."
          data-color="#FF813F"
          data-position="Right"
          data-x_margin="18"
          data-y_margin="18"
        />
      </body>
    </html>
  )
}

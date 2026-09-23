<p align="center">
  <img src="public/logo.png" alt="DevBrew Logo" width="72" height="72" />
</p>

<h1 align="center">DevBrew</h1>

<p align="center">
  Free online converter & downloader for YouTube, TikTok, Instagram, SoundCloud and more.<br/>
  Built with Next.js 15, Tailwind CSS v4, and shadcn/ui.
</p>

<p align="center">
  <a href="https://github.com/imsurajj/devbrew/blob/main/LICENSE"><img src="https://img.shields.io/github/license/imsurajj/devbrew?style=flat-square" alt="License MIT" /></a>
  <a href="https://github.com/imsurajj/devbrew/stargazers"><img src="https://img.shields.io/github/stars/imsurajj/devbrew?style=flat-square" alt="Stars" /></a>
  <img src="https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/Tailwind-v4-38bdf8?style=flat-square&logo=tailwindcss" alt="Tailwind v4" />
</p>

---

## ✨ Features

- 🎵 **YouTube → MP3** — 320 kbps audio extraction
- 🎬 **YouTube → MP4** — 1080p / 4K video download
- 🎵 **SoundCloud Downloader** — WAV / FLAC lossless
- 📱 **TikTok Downloader** — no-watermark MP4
- 📸 **Instagram Downloader** — Reels, posts, stories
- 🌙 **Dark / Light mode** — system-aware with manual toggle
- ⚡ **Edge-ready** — optimised for Vercel / Cloudflare Pages
- 🔍 **Full SEO** — JSON-LD schemas, Open Graph, sitemap, robots

## 🚀 Getting Started

```bash
# 1. Clone
git clone https://github.com/imsurajj/devbrew.git
cd devbrew

# 2. Install dependencies
npm install

# 3. Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS v4 |
| Components | shadcn/ui |
| Animations | Motion / Framer Motion |
| Icons | Lucide React |
| Language | TypeScript |

## 🗂 Project Structure

```
devbrew/
├── app/
│   ├── [tool]/        # Dynamic tool pages
│   ├── globals.css    # Global theme & CSS vars
│   ├── layout.tsx     # Root layout + metadata
│   ├── page.tsx       # Homepage (YouTube → MP3)
│   ├── sitemap.ts     # Auto-generated sitemap
│   └── robots.ts      # robots.txt
├── components/
│   ├── navbar.tsx     # Desktop nav with hover dropdowns
│   ├── mobile-nav.tsx # Mobile full-screen drawer
│   ├── converter.tsx  # Main converter UI
│   └── ...
├── lib/
│   └── tools-config.ts # Central tool registry & metadata
└── public/            # Static assets (logo, banner, favicon)
```

## ☕ Support

If you find this project useful, consider buying me a coffee:

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-buymeacoffee.com%2Fdevcrew-orange?style=flat-square&logo=buy-me-a-coffee)](https://buymeacoffee.com/devcrew)

## 📄 License

[MIT](LICENSE) © 2026 [imsurajj](https://github.com/imsurajj)

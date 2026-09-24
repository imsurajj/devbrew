export interface FaqItem {
  category: string
  q: string
  a: string
  toolLink?: {
    text: string
    url: string
  }
}

export const FAQ_CATEGORIES = [
  "All",
  "YouTube MP3 Audio",
  "YouTube Video & 4K",
  "TikTok No Watermark",
  "Instagram Reels",
  "Twitter / X Videos & GIFs",
  "SoundCloud Music",
  "iPhone & Android Mobile",
  "Safety, Privacy & Legal",
]

export const ALL_FAQS: FaqItem[] = [
  // YouTube MP3
  {
    category: "YouTube MP3 Audio",
    q: "How do I convert YouTube videos to MP3 audio?",
    a: "Copy any YouTube video or Shorts URL, paste it into our [YouTube to MP3 Converter](/), select MP3, and click Convert. Your 320kbps audio file downloads directly to your device within 3 seconds.",
    toolLink: { text: "Convert YouTube to MP3 Now", url: "/" },
  },
  {
    category: "YouTube MP3 Audio",
    q: "What is the audio quality of converted YouTube MP3 files?",
    a: "We extract the audio stream up to 320 kbps (studio quality) or standard 128 kbps. You can also export in lossless WAV, FLAC, or AAC M4A using our [YouTube to MP3 Converter](/).",
    toolLink: { text: "Try 320kbps MP3 Converter", url: "/" },
  },
  {
    category: "YouTube MP3 Audio",
    q: "Can I convert YouTube Music and YouTube Shorts to MP3?",
    a: "Yes. Both YouTube Shorts (`youtube.com/shorts/...`) and standard video links work seamlessly on the [YouTube to MP3 Converter](/).",
    toolLink: { text: "Convert YouTube Shorts", url: "/" },
  },
  {
    category: "YouTube MP3 Audio",
    q: "Is there a limit on how long a YouTube video can be for audio extraction?",
    a: "You can convert YouTube videos up to 3 hours long, including podcast episodes, long lofi beats streams, and DJ mixes.",
    toolLink: { text: "Convert Long YouTube Audio", url: "/" },
  },

  // YouTube Video & 4K
  {
    category: "YouTube Video & 4K",
    q: "How can I download YouTube videos in 1080p, 2K, or 4K with audio?",
    a: "YouTube serves video and audio as separate DASH streams above 720p. Our [YouTube to MP4 Downloader](/youtube-to-mp4) automatically fetches and merges the pristine video with high-bitrate audio, giving you a full 1080p or 4K MP4 file with sound.",
    toolLink: { text: "Download 1080p Video with Audio", url: "/youtube-to-mp4" },
  },
  {
    category: "YouTube Video & 4K",
    q: "Does the video downloader support 60 FPS frame rates?",
    a: "Yes! High frame rate videos (1080p60 and 4K60) are preserved in their native smoothness without frame drops on the [YouTube to MP4 Downloader](/youtube-to-mp4).",
    toolLink: { text: "Download 60FPS Video", url: "/youtube-to-mp4" },
  },
  {
    category: "YouTube Video & 4K",
    q: "Can I choose between different file sizes or resolutions?",
    a: "Yes, you can choose between 1080p (Full HD), 720p (HD), 4K (UHD), or audio-only formats on the [YouTube to MP4 Downloader](/youtube-to-mp4).",
    toolLink: { text: "Select Video Quality", url: "/youtube-to-mp4" },
  },

  // TikTok
  {
    category: "TikTok No Watermark",
    q: "How do I download TikTok videos without any watermark?",
    a: "Copy the share link from TikTok (tap Share > Copy link) and paste it into our [TikTok Downloader Without Watermark](/tiktok-downloader). We pull the raw source video before the watermark logo is stamped onto it.",
    toolLink: { text: "Download TikTok Without Watermark", url: "/tiktok-downloader" },
  },
  {
    category: "TikTok No Watermark",
    q: "Can I extract the trending sound or music from a TikTok video?",
    a: "Yes. In the format selector on the [TikTok Downloader](/tiktok-downloader), choose 'MP3 Audio' to extract the background audio or viral remix into a standalone 320kbps MP3.",
    toolLink: { text: "Extract TikTok MP3 Sound", url: "/tiktok-downloader" },
  },
  {
    category: "TikTok No Watermark",
    q: "Does the TikTok downloader work with mobile short links (vt.tiktok.com)?",
    a: "Yes! Both short links (`vt.tiktok.com/...`, `vm.tiktok.com/...`) and full desktop profile links are supported by our [TikTok Downloader](/tiktok-downloader).",
    toolLink: { text: "Paste TikTok Short Link", url: "/tiktok-downloader" },
  },
  {
    category: "TikTok No Watermark",
    q: "Can I save TikTok videos if the creator disabled in-app downloads?",
    a: "Yes. Even if the 'Save Video' button is hidden in the TikTok app, copy the link and download the full video via our [TikTok Downloader](/tiktok-downloader).",
    toolLink: { text: "Download Restricted TikTok", url: "/tiktok-downloader" },
  },

  // Instagram
  {
    category: "Instagram Reels",
    q: "How do I download Instagram Reels and videos in original quality?",
    a: "Copy the Reel or post link from Instagram and paste it into our [Instagram Downloader](/instagram-downloader). You will get an uncompressed H.264 MP4 file ready to play on your phone or laptop.",
    toolLink: { text: "Download Instagram Reels", url: "/instagram-downloader" },
  },
  {
    category: "Instagram Reels",
    q: "Can I download Instagram carousel posts with multiple slides?",
    a: "Yes. Our [Instagram Downloader](/instagram-downloader) parses carousel albums and allows you to download each video or photo slide in full resolution.",
    toolLink: { text: "Save Instagram Carousel", url: "/instagram-downloader" },
  },
  {
    category: "Instagram Reels",
    q: "Can I extract the audio from an Instagram Reel?",
    a: "Yes, select 'MP3 Audio' in the [Instagram Downloader](/instagram-downloader) to save just the voiceover or background music.",
    toolLink: { text: "Extract Reel Audio to MP3", url: "/instagram-downloader" },
  },
  {
    category: "Instagram Reels",
    q: "Does the user know if I downloaded their Reel or video?",
    a: "No. All downloads are 100% anonymous, untracked, and private.",
    toolLink: { text: "Anonymous Instagram Downloader", url: "/instagram-downloader" },
  },

  // Twitter / X
  {
    category: "Twitter / X Videos & GIFs",
    q: "How do I download videos from Twitter / X in 1080p?",
    a: "Copy the link to the tweet and paste it into our [Twitter / X Video Downloader](/twitter-downloader). Choose 1080p or 720p to download the MP4 file instantly.",
    toolLink: { text: "Download Twitter Video", url: "/twitter-downloader" },
  },
  {
    category: "Twitter / X Videos & GIFs",
    q: "How do I save a Twitter GIF to my phone or computer?",
    a: "Twitter GIFs are actually looped MP4 video streams. Our [Twitter / X Video Downloader](/twitter-downloader) saves them as standard MP4 files that play anywhere and can be forwarded to WhatsApp or Discord.",
    toolLink: { text: "Save Twitter GIF to MP4", url: "/twitter-downloader" },
  },
  {
    category: "Twitter / X Videos & GIFs",
    q: "Does the tool support both x.com and twitter.com URLs?",
    a: "Yes, both domains are automatically recognized on the [Twitter / X Video Downloader](/twitter-downloader).",
    toolLink: { text: "Convert X / Twitter Video", url: "/twitter-downloader" },
  },

  // SoundCloud
  {
    category: "SoundCloud Music",
    q: "How do I download SoundCloud songs and tracks in 320kbps MP3?",
    a: "Copy any SoundCloud track or playlist URL and paste it into our [SoundCloud to MP3 Downloader](/soundcloud-downloader). It downloads high-bitrate MP3 audio with embedded ID3 metadata.",
    toolLink: { text: "Download SoundCloud to MP3", url: "/soundcloud-downloader" },
  },
  {
    category: "SoundCloud Music",
    q: "Are album artwork and artist names embedded in the MP3?",
    a: "Yes! All MP3 files downloaded from our [SoundCloud to MP3 Downloader](/soundcloud-downloader) include artist name, song title, and high-resolution album cover art.",
    toolLink: { text: "Save Track with Cover Art", url: "/soundcloud-downloader" },
  },
  {
    category: "SoundCloud Music",
    q: "Can I download long 2-hour or 3-hour DJ sets?",
    a: "Yes! Full festival sets, live mixes, and podcast episodes can be downloaded without truncation on the [SoundCloud to MP3 Downloader](/soundcloud-downloader).",
    toolLink: { text: "Download Long DJ Set", url: "/soundcloud-downloader" },
  },

  // Mobile Tips
  {
    category: "iPhone & Android Mobile",
    q: "How do I save downloaded videos to the iPhone Camera Roll (Photos app)?",
    a: "When you download a video on iOS Safari, it saves to the Files app under 'Downloads'. Open Files, tap the video, tap the iOS Share icon at the bottom left, and tap 'Save Video'. The video instantly appears in your Photos Camera Roll.",
    toolLink: { text: "Try on iPhone Safari", url: "/" },
  },
  {
    category: "iPhone & Android Mobile",
    q: "How does downloading work on Android phones?",
    a: "On Android (Chrome, Brave, or Samsung Internet), simply tap Download. The file automatically saves to your device's Downloads directory and appears in Google Photos and Gallery immediately.",
    toolLink: { text: "Try on Android Chrome", url: "/" },
  },
  {
    category: "iPhone & Android Mobile",
    q: "Do I need to install any apps from the App Store or Google Play Store?",
    a: "No! All our tools work 100% inside your standard mobile web browser. Zero apps or APKs needed.",
    toolLink: { text: "Use Free Web Downloader", url: "/" },
  },

  // Safety, Privacy & Legal
  {
    category: "Safety, Privacy & Legal",
    q: "Is using this media downloader safe from viruses and malware?",
    a: "Yes, 100%. Our platform contains zero pop-ups, zero redirect advertisements, and zero malicious script injections. Conversions take place on cloud servers without touching your device's file system.",
    toolLink: { text: "Learn About Our Privacy Policy", url: "/privacy" },
  },
  {
    category: "Safety, Privacy & Legal",
    q: "Do you store or log downloaded videos on your servers?",
    a: "No. Files are processed on the fly in memory or cached temporarily for cloud multiplexing and purged immediately. We do not maintain any library or archive of user downloads.",
    toolLink: { text: "Read DMCA & Copyright Policy", url: "/dmca" },
  },
  {
    category: "Safety, Privacy & Legal",
    q: "Is it legal to download YouTube, TikTok, and Instagram videos?",
    a: "Downloading public media for personal offline viewing, research, or fair-use commentary is generally permitted. However, users are responsible for respecting copyright laws and creator intellectual property rights.",
    toolLink: { text: "Review Terms of Service", url: "/terms" },
  },
]

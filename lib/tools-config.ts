export interface ToolConfig {
  slug: string
  name: string
  platform: "YouTube" | "TikTok" | "Instagram" | "Twitter" | "SoundCloud"
  headline: string
  subtitle: string
  inputPlaceholder: string
  defaultFormat: string
  availableFormats: string[]
  sampleItems: { title: string; url: string }[]
  badgeText: string
  metaTitle: string
  metaDescription: string
  keywords: string[]
  features: { title: string; desc: string; iconName: string }[]
  article: {
    intro: string
    sections: {
      heading: string
      content: string[]
      isList?: boolean
    }[]
  }
  faq: { q: string; a: string }[]
}

export const TOOLS_CONFIG: Record<string, ToolConfig> = {
  "youtube-to-mp3": {
    slug: "youtube-to-mp3",
    name: "YouTube to MP3",
    platform: "YouTube",
    headline: "YouTube to MP3 Converter",
    subtitle:
      "Convert any YouTube video into high quality MP3 audio in seconds. Free, ad-free, 320kbps sound, and no account or software needed.",
    inputPlaceholder: "Paste a YouTube link (e.g. youtube.com/watch?v=... or youtu.be/...)",
    defaultFormat: "MP3",
    availableFormats: ["MP3", "M4A", "WAV", "FLAC"],
    badgeText: "High Quality 320kbps Available",
    metaTitle: "YouTube to MP3 Converter - Free High Quality 320kbps Audio Downloader",
    metaDescription:
      "Convert YouTube videos to MP3 audio in high quality up to 320kbps for free. Fast, ad-free online converter with no registration or software needed. Paste link & download instantly.",
    keywords: [
      "youtube to mp3",
      "youtube to mp3 converter",
      "youtube video download mp3",
      "free youtube video download to mp3",
      "youtube mp3 downloader 320kbps",
      "youtube to mp3 320kbps free download",
      "youtube audio downloader",
      "free youtube to mp3",
      "convert youtube to mp3",
      "youtube to mp3 no virus",
      "download music from youtube",
      "youtube to mp3 iphone",
      "youtube to mp3 android",
      "ad free youtube converter",
      "y2mate alternative",
      "best youtube to mp3 2026",
      "safe youtube converter online",
    ],
    sampleItems: [
      {
        title: "$100,000/month solo",
        url: "https://www.youtube.com/watch?v=LU_K4CXOkQY",
      },
      {
        title: "Lofi Hip Hop Radio - 24/7 Chill Beats",
        url: "https://www.youtube.com/watch?v=jfKfPfyJRdk",
      },
      {
        title: "Synthwave Sunset Chillout Mix",
        url: "https://www.youtube.com/watch?v=4xDzrJKXOOY",
      },
    ],
    features: [
      {
        title: "Fast Audio Extract",
        desc: "Ready in 3 seconds with zero server queue",
        iconName: "Zap",
      },
      {
        title: "Clean 320 & 128 kbps",
        desc: "Studio grade acoustics for earbuds & speakers",
        iconName: "Music",
      },
      {
        title: "100% Ad-Free",
        desc: "No redirects, intrusive popups, or fake clicks",
        iconName: "ShieldCheck",
      },
      {
        title: "Cross Device",
        desc: "Works on iOS Safari, Android Chrome, Mac & Windows",
        iconName: "Smartphone",
      },
    ],
    article: {
      intro:
        "Extract audio cleanly from any YouTube video and export it as an MP3 file ready to play on any device. Enjoy unlimited conversions without registration, software installations, or annoying popup ads.",
      sections: [
        {
          heading: "Turn YouTube into MP3 in a few clicks",
          content: [
            "MP3 is the universal audio standard supported on smartphones, laptops, car stereos, and portable media players. It remains the top choice when you want the soundtrack without video data.",
            "This online converter extracts the audio stream directly from the source video and delivers a clean MP3 file with zero loss in fidelity.",
          ],
        },
        {
          heading: "How to convert YouTube to MP3",
          content: [
            "Copy the YouTube video link from your browser address bar or the YouTube app (tap Share > Copy link).",
            "Paste the URL into the input field above and choose your preferred audio format (MP3, M4A, or WAV).",
            "Click Convert, wait a few seconds for audio processing, then click Download MP3.",
          ],
          isList: true,
        },
        {
          heading: "Audio Quality: From 128 kbps to 320 kbps",
          content: [
            "Enjoy pristine audio bitrates up to 320 kbps ensuring full acoustic depth, punchy bass, and crisp highs on modern headphones, studio monitors, and car audio systems.",
          ],
        },
      ],
    },
    faq: [
      {
        q: "Is this YouTube to MP3 converter free?",
        a: "Yes. Every conversion is completely free with no daily limits, hidden fees, or subscriptions.",
      },
      {
        q: "Do I need to install any software or browser extension?",
        a: "No. The converter operates 100% inside your web browser on mobile phones, tablets, and desktop computers.",
      },
      {
        q: "What audio bitrate do I receive?",
        a: "You receive clean, full audio up to 320 kbps, mirroring the pristine master audio stream from the source.",
      },
      {
        q: "Does it work on iPhone and iPad?",
        a: "Yes! iOS Safari saves files directly into your Files app / Downloads folder without needing iTunes or third-party apps.",
      },
      {
        q: "Are there any popup ads or malware redirects?",
        a: "No. The platform is strictly ad-free, popup-free, and safe for all users and devices.",
      },
    ],
  },

  "youtube-to-mp4": {
    slug: "youtube-to-mp4",
    name: "YouTube to MP4",
    platform: "YouTube",
    headline: "YouTube to MP4 Downloader",
    subtitle:
      "Download YouTube videos in crisp 1080p Full HD, 2K, and 4K MP4 format. High frame rate, synchronized audio, and zero watermarks.",
    inputPlaceholder: "Paste a YouTube video link (e.g. youtube.com/watch?v=...)",
    defaultFormat: "MP4 (1080p)",
    availableFormats: ["MP4 (1080p)", "MP4 (720p)", "MP4 (4K)", "MP3"],
    badgeText: "Full HD 1080p & 60FPS Supported",
    metaTitle: "YouTube to MP4 Downloader - Free 1080p Full HD Video Converter",
    metaDescription:
      "Download YouTube videos to MP4 in 1080p, 720p, and 4K resolution with audio. Fast, free, ad-free online video downloader with no installation needed.",
    keywords: [
      "youtube to mp4",
      "youtube video download",
      "free youtube video downloader",
      "download youtube video",
      "free youtube video download online",
      "youtube video downloader",
      "download youtube video 1080p",
      "youtube to mp4 4k",
      "convert youtube to mp4 hd",
      "youtube video saver online",
      "download youtube 60fps",
      "youtube to mp4 free",
      "save youtube video to camera roll",
      "youtube mp4 downloader safe",
    ],
    sampleItems: [
      {
        title: "4K 60FPS Nature Documentary Demo",
        url: "https://www.youtube.com/watch?v=LXb3EKWsInQ",
      },
      {
        title: "Cyberpunk Night City Walk 4K HDR",
        url: "https://www.youtube.com/watch?v=qIcTM8WXFjk",
      },
    ],
    features: [
      {
        title: "1080p & 4K Video",
        desc: "Download in the highest available native resolution",
        iconName: "Zap",
      },
      {
        title: "Full 60 FPS",
        desc: "Ultra smooth frame rate with pristine clarity",
        iconName: "Music",
      },
      {
        title: "Zero Watermarks",
        desc: "Clean untouched original video streams",
        iconName: "ShieldCheck",
      },
      {
        title: "Fast Cloud Render",
        desc: "Instant multiplexing of audio and video tracks",
        iconName: "Smartphone",
      },
    ],
    article: {
      intro:
        "Save your favorite YouTube videos in stunning 1080p Full HD and 4K UHD. Enjoy offline viewing on planes, road trips, and smart TVs without buffering or video interruptions.",
      sections: [
        {
          heading: "Download High Definition YouTube MP4 Videos",
          content: [
            "YouTube separates audio and high-resolution video streams. This converter merges the pristine video stream with high-bitrate audio on the fly, delivering a standard MP4 file ready for playback everywhere.",
          ],
        },
        {
          heading: "How to download YouTube videos in MP4",
          content: [
            "Find the video you wish to save on YouTube and copy its link.",
            "Paste the URL into the box above and select MP4 (1080p).",
            "Click Convert, wait for the rendering process, and tap Download MP4.",
          ],
          isList: true,
        },
      ],
    },
    faq: [
      {
        q: "What is the maximum video resolution supported?",
        a: "We support up to 4K (2160p) at 60 frames per second when available on the source video.",
      },
      {
        q: "Does the downloaded MP4 have audio included?",
        a: "Yes! High-definition video and pristine audio are automatically synced into a single universal MP4 file.",
      },
      {
        q: "Is there any duration limit?",
        a: "Videos up to 3 hours long can be processed seamlessly.",
      },
      {
        q: "Can I save videos directly to my phone camera roll?",
        a: "Yes, once downloaded on iOS Safari or Android Chrome, the MP4 file can be opened directly or saved to Photos / Gallery.",
      },
    ],
  },

  "tiktok-downloader": {
    slug: "tiktok-downloader",
    name: "TikTok Downloader",
    platform: "TikTok",
    headline: "TikTok Downloader Without Watermark",
    subtitle:
      "Download TikTok videos without watermark in HD MP4 or extract viral sounds to MP3. Works with both app share links and web URLs.",
    inputPlaceholder: "Paste a TikTok link (e.g. vt.tiktok.com/... or tiktok.com/@...)",
    defaultFormat: "MP4 (No Watermark)",
    availableFormats: ["MP4 (No Watermark)", "MP4 (HD Quality)", "MP3 Audio"],
    badgeText: "100% Watermark Free",
    metaTitle: "TikTok Downloader Without Watermark - Free HD MP4 Video & MP3 Sound",
    metaDescription:
      "Download TikTok videos without watermark in full HD MP4 quality. Save viral TikTok sounds and background music to MP3. 100% free, fast, and unlimited.",
    keywords: [
      "tiktok downloader without watermark",
      "tiktok video download without watermark",
      "tiktok video download",
      "free tiktok video downloader",
      "download tiktok video",
      "tiktok video download no watermark",
      "download tiktok mp4",
      "save tiktok video hd",
      "tiktok sound download mp3",
      "snaptik alternative",
      "ssstik alternative",
      "tiktok to mp3 converter",
      "tiktok downloader online free",
      "save tiktok to camera roll iphone",
    ],
    sampleItems: [
      {
        title: "Trending Cooking Recipe & Kitchen Hacks",
        url: "https://www.tiktok.com/@chef/video/7281928374928172",
      },
      {
        title: "Viral Dance & Choreography Trend 2026",
        url: "https://www.tiktok.com/@dancer/video/7192847291038291",
      },
    ],
    features: [
      {
        title: "No Watermark",
        desc: "Clean video without the bouncing TikTok logo",
        iconName: "ShieldCheck",
      },
      {
        title: "Extract MP3 Sound",
        desc: "Save viral background music and audio tracks",
        iconName: "Music",
      },
      {
        title: "Fast Mobile Save",
        desc: "Saves straight to Camera Roll or Gallery",
        iconName: "Smartphone",
      },
      {
        title: "All Formats",
        desc: "MP4 HD, original sound MP3, and slow-mo supported",
        iconName: "Zap",
      },
    ],
    article: {
      intro:
        "The fastest and cleanest way to save TikTok videos without the bouncing logo watermark. Whether you want to archive favorite recipes, tutorials, or extract trending audio tracks, enjoy instant downloads in high definition.",
      sections: [
        {
          heading: "Why download TikTok videos without watermark?",
          content: [
            "Standard TikTok downloads overlay a prominent watermark that moves across the screen. This downloader retrieves the original master video before the watermark was rendered, giving you clean footage for reposting, editing, or archiving.",
          ],
        },
        {
          heading: "How to save TikTok videos to your phone",
          content: [
            "Open the TikTok app and find the video you want to download.",
            "Tap the 'Share' icon (arrow) and select 'Copy link'.",
            "Paste the link into the box above and press Convert.",
            "Click 'Download MP4' to save the watermark-free video directly to your photo gallery.",
          ],
          isList: true,
        },
      ],
    },
    faq: [
      {
        q: "Does this tool truly remove the TikTok watermark?",
        a: "Yes! We extract the source file directly from the content distribution servers before the watermark overlay is added, resulting in a pristine clean video.",
      },
      {
        q: "Can I download TikTok sounds as MP3?",
        a: "Yes, select 'MP3 Audio' in the dropdown to extract the audio track at maximum fidelity.",
      },
      {
        q: "Do I need to sign in to my TikTok account?",
        a: "No login or personal credentials are ever required. Everything is 100% anonymous and free.",
      },
      {
        q: "Does it work with vt.tiktok.com mobile share links?",
        a: "Yes! Both short links (vt.tiktok.com or vm.tiktok.com) and standard desktop links (tiktok.com/@user/video/...) are supported seamlessly.",
      },
    ],
  },

  "instagram-downloader": {
    slug: "instagram-downloader",
    name: "Instagram Downloader",
    platform: "Instagram",
    headline: "Instagram Reels & Video Downloader",
    subtitle:
      "Save Instagram Reels, video posts, and carousel content in original high resolution. Fast, private, and simple.",
    inputPlaceholder: "Paste an Instagram Reel or Post link (e.g. instagram.com/reel/...)",
    defaultFormat: "MP4 Video",
    availableFormats: ["MP4 Video", "MP3 Audio", "JPG Photo"],
    badgeText: "Reels & Carousel Supported",
    metaTitle: "Instagram Downloader - Download Reels, Videos & Stories in HD",
    metaDescription:
      "Download Instagram Reels, videos, and photos in original high definition MP4 format. 100% free, fast, anonymous, and no login required.",
    keywords: [
      "instagram downloader",
      "instagram reel download",
      "download instagram reel",
      "instagram video download",
      "instagram reels download",
      "download instagram reel with audio",
      "instagram video downloader hd",
      "instagram reel saver",
      "free instagram reel downloader",
      "save instagram story",
      "instagram carousel download",
      "igram alternative",
      "instagram to mp4 converter",
      "save instagram video to iphone camera roll",
    ],
    sampleItems: [
      {
        title: "Cinematic Travel Reel - Switzerland Alps 4K",
        url: "https://www.instagram.com/reel/C8q8Z31sK_k/",
      },
      {
        title: "Aesthetic Urban Photography Reel",
        url: "https://www.instagram.com/p/C9p2X10sL_m/",
      },
    ],
    features: [
      {
        title: "Reels & Stories",
        desc: "Save trending Instagram Reels in original quality",
        iconName: "Zap",
      },
      {
        title: "Highest Bitrate",
        desc: "Original H.264 video encoding with zero recompression",
        iconName: "ShieldCheck",
      },
      {
        title: "Reel Audio MP3",
        desc: "Extract viral trending music and voiceovers",
        iconName: "Music",
      },
      {
        title: "100% Anonymous",
        desc: "No Instagram login or profile tracking required",
        iconName: "Smartphone",
      },
    ],
    article: {
      intro:
        "Easily save Instagram Reels, videos, and photos in original quality. Save inspiring workout routines, travel guides, creative tutorials, and comedy skits directly to your device.",
      sections: [
        {
          heading: "Download Instagram Reels and Videos Effortlessly",
          content: [
            "Instagram does not provide a direct download option for many videos. This tool acts as a bridge, letting you paste any public post link and receive the high-definition MP4 video or MP3 audio file immediately.",
          ],
        },
        {
          heading: "Three Simple Steps to Download Instagram Reels",
          content: [
            "In Instagram, tap the three dots or paper airplane icon on any reel and choose 'Copy link'.",
            "Paste the link into the search bar at the top of this page.",
            "Tap Convert and download your MP4 video in seconds.",
          ],
          isList: true,
        },
      ],
    },
    faq: [
      {
        q: "Can I download private Instagram posts?",
        a: "No, to respect creator privacy, we only process content from public Instagram accounts.",
      },
      {
        q: "Can I extract audio from an Instagram Reel?",
        a: "Yes, choose 'MP3 Audio' in the format selector to save just the sound.",
      },
      {
        q: "Does the creator know I downloaded their Reel?",
        a: "No, downloads are completely anonymous and untracked.",
      },
      {
        q: "Where do downloaded Reels save on iPhone?",
        a: "Downloaded files appear in the Files app under 'Downloads'. You can tap the share button and select 'Save Video' to move it into your Camera Roll.",
      },
    ],
  },

  "twitter-downloader": {
    slug: "twitter-downloader",
    name: "Twitter / X Downloader",
    platform: "Twitter",
    headline: "Twitter / X Video Downloader",
    subtitle:
      "Save videos and animated GIFs from Twitter / X in full HD 1080p MP4. Paste any tweet URL and get instant downloads without watermarks.",
    inputPlaceholder: "Paste an X / Twitter tweet link (e.g. x.com/.../status/...)",
    defaultFormat: "MP4 (1080p)",
    availableFormats: ["MP4 (1080p)", "MP4 (720p)", "MP3 Audio"],
    badgeText: "High Speed X / Twitter Engine",
    metaTitle: "Twitter / X Video Downloader - Download X Videos & GIFs in HD MP4",
    metaDescription:
      "Download Twitter / X videos and animated GIFs online in 1080p HD MP4 format for free. Fast, ad-free, and works on iPhone, Android, and PC.",
    keywords: [
      "twitter video downloader",
      "x video downloader",
      "download twitter gif",
      "save video from twitter x",
      "twitter to mp4 1080p",
      "twdown alternative",
      "download tweet video online free",
    ],
    sampleItems: [
      {
        title: "SpaceX Starship Orbital Test Flight 60fps",
        url: "https://x.com/SpaceX/status/1798729182390192837",
      },
    ],
    features: [
      {
        title: "Multiple Qualities",
        desc: "Choose between 1080p, 720p, or 480p file sizes",
        iconName: "Zap",
      },
      {
        title: "GIF to MP4",
        desc: "Converts looped Twitter GIFs into standard MP4 files",
        iconName: "Music",
      },
      {
        title: "Zero Ads or Popups",
        desc: "Clean interface without deceptive buttons",
        iconName: "ShieldCheck",
      },
      {
        title: "Mobile Friendly",
        desc: "Works seamlessly on Android and iOS browsers",
        iconName: "Smartphone",
      },
    ],
    article: {
      intro:
        "A clean, fast way to download videos and GIFs embedded in posts on X (formerly Twitter). No need to install browser extensions, scripts, or shady mobile apps.",
      sections: [
        {
          heading: "How to Download Videos from X (Twitter)",
          content: [
            "Click the Share button on any tweet containing a video or GIF and select 'Copy link to Tweet'.",
            "Paste the link into the converter box above.",
            "Choose your desired resolution (e.g., 1080p) and click Convert to download.",
          ],
          isList: true,
        },
      ],
    },
    faq: [
      {
        q: "Does this work with x.com links as well as twitter.com?",
        a: "Yes! Both x.com and twitter.com links are automatically recognized.",
      },
      {
        q: "How do I save a Twitter GIF?",
        a: "Twitter GIFs are encoded as looped MP4 videos. We save them as standard MP4 files that play anywhere and can be shared freely.",
      },
      {
        q: "Is there any quality loss when downloading?",
        a: "No, we extract the highest bitrate stream published by Twitter, up to 1080p Full HD.",
      },
    ],
  },

  "soundcloud-downloader": {
    slug: "soundcloud-downloader",
    name: "SoundCloud Downloader",
    platform: "SoundCloud",
    headline: "SoundCloud to MP3 Downloader",
    subtitle:
      "Download SoundCloud songs, tracks, and podcasts in high quality 320 kbps MP3. Fast, free, and unlimited.",
    inputPlaceholder: "Paste a SoundCloud track or set link (e.g. soundcloud.com/...)",
    defaultFormat: "MP3 (320 kbps)",
    availableFormats: ["MP3 (320 kbps)", "MP3 (128 kbps)", "WAV", "FLAC"],
    badgeText: "Lossless & 320kbps Available",
    metaTitle: "SoundCloud to MP3 Downloader - Free 320kbps Music Converter",
    metaDescription:
      "Convert and download SoundCloud tracks, songs, and DJ mixes in high quality 320kbps MP3 format. Free, unlimited, and includes album cover art.",
    keywords: [
      "soundcloud to mp3",
      "soundcloud downloader 320kbps",
      "download soundcloud songs",
      "soundcloud track to mp3",
      "soundcloud music downloader free",
      "download soundcloud playlist to mp3",
    ],
    sampleItems: [
      {
        title: "Midnight Drive - Electronic Chillwave Track",
        url: "https://soundcloud.com/artist/midnight-drive",
      },
    ],
    features: [
      {
        title: "320 kbps Audio",
        desc: "Highest possible audio clarity with full dynamics",
        iconName: "Music",
      },
      {
        title: "Artwork Included",
        desc: "Tags ID3 album cover art and artist metadata",
        iconName: "Zap",
      },
      {
        title: "Fast Buffer",
        desc: "Instant stream grab with direct download links",
        iconName: "ShieldCheck",
      },
      {
        title: "All Platforms",
        desc: "Play anywhere: phones, DJ software, car audio",
        iconName: "Smartphone",
      },
    ],
    article: {
      intro:
        "Download tracks, remixes, and long DJ sets directly from SoundCloud in pristine 320 kbps MP3 quality. Listen offline whenever you want without buffering.",
      sections: [
        {
          heading: "How to download SoundCloud songs to MP3",
          content: [
            "Go to SoundCloud and copy the URL of the track you want.",
            "Paste the track link into the field above.",
            "Select 320 kbps MP3 and click Convert.",
            "Save the MP3 file to your device with full album art metadata.",
          ],
          isList: true,
        },
      ],
    },
    faq: [
      {
        q: "What is the sound quality of downloaded tracks?",
        a: "We pull the highest bitrate available from the SoundCloud master audio stream, up to 320 kbps.",
      },
      {
        q: "Can I download full DJ sets and podcasts?",
        a: "Yes, tracks of any length including 2+ hour mixes and live sets are fully supported.",
      },
      {
        q: "Are artist tags and album cover art included in the MP3?",
        a: "Yes, ID3 tags including the track title, artist name, and original album artwork are automatically embedded into the MP3 file.",
      },
    ],
  },
}

export const ALL_TOOLS_LIST = Object.values(TOOLS_CONFIG)

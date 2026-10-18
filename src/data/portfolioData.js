/**
 * Portfolio Data System for Sukhendra Patel
 *
 * HOW TO UPDATE WITH YOUR OWN WORK:
 * 1. Place your images or video files into the `/public/portfolio/` folder
 * 2. Update the `image` or `videoUrl` property below with the relative path (e.g., "/portfolio/my-project.jpg")
 * 3. Update title, description, tools, and creativeApproach to match your real projects.
 *
 * All items feature graceful fallbacks to ensure nothing breaks if a file is missing.
 */

export const portfolioCategories = [
  { id: "all", label: "ALL" },
  { id: "design", label: "DESIGN" },
  { id: "video", label: "VIDEO" },
  { id: "social", label: "SOCIAL" },
  { id: "marketing", label: "MARKETING" },
  { id: "content", label: "CONTENT" }
];

export const portfolioItems = [
  {
    id: "proj-1",
    title: "Educational Campaign Promotional Reel",
    category: "video",
    type: "video",
    categoryLabel: "Video Editing & Motion",
    year: "2026",
    role: "Video Editing & Sound Design",
    tools: ["Adobe Premiere Pro", "CapCut", "Audio Design"],
    description: "High-retention promotional video crafted for online learning programs, featuring dynamic pacing, sync sound, and crisp on-screen typography.",
    overview: "Conceptualized and edited as a high-impact social promotional video. The project aimed to distill complex academic curriculum highlights into a fast, engaging 45-second video asset tailored for mobile social feeds.",
    creativeApproach: "Constructed with a fast 2-second hook, rhythmic beat-matched cuts, keyframed text callouts for sound-off viewers, and clean sound effects to emphasize pivotal talking points.",
    aspectRatio: "16/9",
    // Replace with actual video file or embed: "/portfolio/promo-reel.mp4" or "https://youtube.com/..."
    image: null,
    videoUrl: null,
    previewTheme: {
      accentText: "ACADEMIC ADMISSIONS REEL",
      palette: { bg: "#F4F5F6", accent: "#0C4A54", border: "#E2E5E8" },
      tag: "45s Promo Cut",
      subtitle: "Pacing · Sound Sync · Kinetic Text"
    }
  },
  {
    id: "proj-2",
    title: "Editorial Brand Collateral & Social Grid",
    category: "design",
    type: "design",
    categoryLabel: "Graphic Design",
    year: "2025",
    role: "Visual Designer",
    tools: ["Canva", "Graphic Design", "Typography Systems"],
    description: "A cohesive multi-asset visual identity system designed for digital social distribution, emphasizing Swiss typography and intentional whitespace.",
    overview: "Designed to elevate brand consistency across institutional announcements, weekly thought-leadership posts, and promotional banner campaigns.",
    creativeApproach: "Established a disciplined 8pt grid, restrained two-tone palette, high-contrast type pairings, and standardized card templates that allow fast turnaround without compromising brand integrity.",
    aspectRatio: "4/5",
    // Replace with actual project image: "/portfolio/brand-grid.webp"
    image: null,
    videoUrl: null,
    previewTheme: {
      accentText: "EDITORIAL IDENTITY SYSTEM",
      palette: { bg: "#F8F8F7", accent: "#1A365D", border: "#E5E7EB" },
      tag: "Visual Architecture",
      subtitle: "Grid System · Typography · Guidelines"
    }
  },
  {
    id: "proj-3",
    title: "Interactive Carousel Content Series",
    category: "social",
    type: "social",
    categoryLabel: "Social Media Marketing",
    year: "2025",
    role: "Social Content Strategist & Designer",
    tools: ["Canva", "Social Strategy", "Copy Architecture"],
    description: "Multi-slide educational carousel series engineered for high save and share rates across Instagram and LinkedIn.",
    overview: "Focused on breaking down challenging study topics into digestible, bite-sized slides that encourage audience bookmarking and organic community distribution.",
    creativeApproach: "Employed micro-learning design principles: high-contrast headline slide, progressive storytelling across slides 2–6, visual cues guiding the swipe gesture, and a clear saved-worthy CTA on the final slide.",
    aspectRatio: "1/1",
    // Replace with actual project image: "/portfolio/carousel-series.jpg"
    image: null,
    videoUrl: null,
    previewTheme: {
      accentText: "7-SLIDE KNOWLEDGE FRAMEWORK",
      palette: { bg: "#F6F7F9", accent: "#0E4C56", border: "#DEE2E6" },
      tag: "High-Retention Carousel",
      subtitle: "Save-Driven Structure · Micro-Typography"
    }
  },
  {
    id: "proj-4",
    title: "Performance Ad Creative Testing Suite",
    category: "marketing",
    type: "marketing",
    categoryLabel: "Digital Marketing",
    year: "2026",
    role: "Marketing Creative Specialist",
    tools: ["Adobe Premiere Pro", "Canva", "A/B Creative Strategy"],
    description: "Modular creative variations created to test visual hooks, headlines, and calls-to-action for paid social campaign delivery.",
    overview: "A deliberate testing matrix developed to uncover the most effective creative combinations. Multiple visual variations were produced to isolate what elements drove genuine user attention.",
    creativeApproach: "Produced 4 distinct hook variants (Question-based, Statistical contrast, Solution preview, Direct benefit) while maintaining uniform brand anchors and friction-free end cards.",
    aspectRatio: "9/16",
    // Replace with actual project image: "/portfolio/ad-testing-suite.jpg"
    image: null,
    videoUrl: null,
    previewTheme: {
      accentText: "CREATIVE TESTING MATRIX",
      palette: { bg: "#F5F6F8", accent: "#1E3A5F", border: "#DFE3E8" },
      tag: "4 Hook Variants",
      subtitle: "Visual A/B Testing · Direct Response"
    }
  },
  {
    id: "proj-5",
    title: "Short-Form Vertical Story Video",
    category: "video",
    type: "video",
    categoryLabel: "Video Editing",
    year: "2025",
    role: "Video Editor & Colorist",
    tools: ["CapCut", "Adobe Premiere Pro", "Audio Design"],
    description: "Fast-paced vertical reel featuring rhythmic audio cuts, bold caption styling, and focused subject framing for mobile platforms.",
    overview: "Designed specifically for Reels and Shorts consumption habits, prioritizing instant visual hooks and seamless looping transitions to maximize retention time.",
    creativeApproach: "Applied punch-in zooms on key vocal inflections, dynamic typography tracking the voiceover, subtle sound effects on graphic reveals, and seamless end-to-beginning audio loops.",
    aspectRatio: "9/16",
    // Replace with actual video file: "/portfolio/short-form-reel.mp4"
    image: null,
    videoUrl: null,
    previewTheme: {
      accentText: "VERTICAL SHORT-FORM REEL",
      palette: { bg: "#F2F4F5", accent: "#0C4A54", border: "#E1E4E7" },
      tag: "9:16 Mobile Native",
      subtitle: "Seamless Loop · Dynamic Subtitles"
    }
  },
  {
    id: "proj-6",
    title: "Editorial Campaign Visual Collateral",
    category: "content",
    type: "content",
    categoryLabel: "Content Creation",
    year: "2025",
    role: "Content Creator & Visual Lead",
    tools: ["Canva", "Video Shoots", "Graphic Design"],
    description: "Omni-channel marketing assets unifying on-location shoot frames with promotional web banners and digital posters.",
    overview: "Built for an educational event rollout, linking live visual captures from classroom environments with modern typography layouts for print and digital announcement cards.",
    creativeApproach: "Curated raw footage and stills into authentic storytelling vignettes, avoiding stock cliches and maintaining a candid, professional look.",
    aspectRatio: "16/9",
    // Replace with actual project image: "/portfolio/event-campaign.jpg"
    image: null,
    videoUrl: null,
    previewTheme: {
      accentText: "EVENT ANNOUNCEMENT SUITE",
      palette: { bg: "#F7F8FA", accent: "#1A365D", border: "#E2E5E9" },
      tag: "Omni-Channel Asset",
      subtitle: "Candid Imagery · Typography · Web Banners"
    }
  },
  {
    id: "proj-7",
    title: "Direct-Response Promotional Banners",
    category: "marketing",
    type: "marketing",
    categoryLabel: "Digital Marketing",
    year: "2026",
    role: "Creative Development Lead",
    tools: ["Canva", "Graphic Design", "Digital Marketing"],
    description: "High-contrast promotional banners designed with clear visual hierarchy, direct messaging, and optimized click targets.",
    overview: "Created for limited-time course promotions, where clarity and immediate comprehension are paramount to driving campaign effectiveness.",
    creativeApproach: "Structured with a singular focal point, high-contrast headline copy, deadline urgency indicators, and an unmistakable CTA block that guides the eye naturally.",
    aspectRatio: "4/5",
    // Replace with actual project image: "/portfolio/promo-banners.jpg"
    image: null,
    videoUrl: null,
    previewTheme: {
      accentText: "PROMOTIONAL BANNER SUITE",
      palette: { bg: "#F4F6F7", accent: "#0C4A54", border: "#DEE2E6" },
      tag: "Direct Response",
      subtitle: "Focal Hierarchy · Clear CTA · Contrast"
    }
  },
  {
    id: "proj-8",
    title: "Subject Interview & Spotlight Video",
    category: "content",
    type: "content",
    categoryLabel: "Video Shoots & Editing",
    year: "2025",
    role: "Videography & Editing",
    tools: ["Adobe Premiere Pro", "Video Shoots", "Audio Leveling"],
    description: "Structured talking-head interview with multi-angle cuts, natural room audio mastering, and clean lower-third titles.",
    overview: "Captured on-site to highlight student journeys and educator insights, designed to foster community trust and organic engagement.",
    creativeApproach: "Set up two-point natural lighting, recorded clean lavalier audio, and edited with subtle J-cuts and L-cuts to produce a conversational, trustworthy rhythm.",
    aspectRatio: "16/9",
    // Replace with actual video file: "/portfolio/interview-spotlight.mp4"
    image: null,
    videoUrl: null,
    previewTheme: {
      accentText: "CANDID INTERVIEW SERIES",
      palette: { bg: "#F5F6F7", accent: "#143D47", border: "#E0E3E7" },
      tag: "On-Set Capture",
      subtitle: "Two-Angle Cut · Sound Mastering · Lower Thirds"
    }
  }
];

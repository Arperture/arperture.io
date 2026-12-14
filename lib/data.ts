// ============================================================
// Arperture Media — site content (ported from the design prototype)
// ============================================================

export const SITE_URL = "https://www.arperture.io";
export const DEFAULT_OG_IMAGE = "/assets/og-arperture-home.jpg";

export const CALENDLY_30MIN = "https://calendly.com/drew-arperture/30min";
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mlgyowya";
export const PHONE = "(571) 200-1186";
export const PHONE_TEL = "+15712001186";
export const EMAIL = "contact@arperture.io";

// ---------- SOCIAL LINKS ----------
export type SocialKey = "instagram" | "youtube" | "tiktok" | "facebook";
export const SOCIAL_LINKS: { key: SocialKey; label: string; url: string }[] = [
  { key: "instagram", label: "Instagram", url: "https://www.instagram.com/arperturemedia/" },
  { key: "youtube", label: "YouTube", url: "https://www.youtube.com/@ArpertureIO" },
  { key: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@arperturemedia" },
  { key: "facebook", label: "Facebook", url: "https://www.facebook.com/arperture" },
];

// ---------- ORGANIZATION / LOCAL BUSINESS SCHEMA (site-wide) ----------
// Entity data for search engines and answer engines (GEO/AEO).
export const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_URL}/#organization`,
      name: "Arperture Media",
      alternateName: ["Arperture", "Arperture Media LLC"],
      legalName: "Arperture Media LLC",
      disambiguatingDescription:
        "Arperture Media is spelled with an R (A-R-P-E-R-T-U-R-E). It is a digital video production studio in Leesburg, Virginia, founded by Andrew Dallons, and is not affiliated with Aperture Media Partners or other companies named Aperture.",
      url: SITE_URL,
      logo: `${SITE_URL}/assets/arperture-mark.webp`,
      image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
      description:
        "Arperture Media is a digital video production studio for small businesses: motion graphics for social media, logo animations, brand films, ads and short-form content, made in Leesburg, Virginia at small-business prices.",
      slogan: "Motion video for Main Street.",
      knowsAbout: [
        "Digital video production", "Motion graphics", "Animated social media posts", "Logo animation",
        "Brand films", "Video advertising", "AI video production", "Photo and video restoration",
      ],
      email: EMAIL,
      telephone: "+1-571-200-1186",
      founder: {
        "@type": "Person",
        "@id": `${SITE_URL}/about/#andrew-dallons`,
        name: "Andrew Dallons",
        alternateName: "Drew Dallons",
        jobTitle: "Founder and Creative Director",
        url: `${SITE_URL}/about/`,
        worksFor: { "@id": `${SITE_URL}/#organization` },
        sameAs: ["https://www.youtube.com/@DrewDoesAI"],
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Leesburg",
        addressRegion: "VA",
        addressCountry: "US",
      },
      areaServed: [
        { "@type": "City", name: "Leesburg, Virginia" },
        { "@type": "AdministrativeArea", name: "Loudoun County, Virginia" },
        { "@type": "Place", name: "Northern Virginia" },
        { "@type": "Place", name: "Washington, DC metropolitan area" },
        { "@type": "Country", name: "United States" },
      ],
      sameAs: [...SOCIAL_LINKS.map((s) => s.url), "https://www.fiverr.com/arperturemedia"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Arperture Media",
      alternateName: "Arperture",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

// ---------- NAV ----------
export const NAV_PRIMARY: { label: string; href: string }[] = [
  { label: "Motion", href: "/motion" },
  { label: "Work", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Brands", href: "/brands" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

// ---------- PROJECTS (v3: video wall + portfolio) ----------
// One entry per piece of work. `clips` are short silent loops cut from the
// film (public/media/wall/<id>.mp4 + .jpg poster); `still` is a poster used
// when no loop exists. Labels must say "Spec" for spec work and "Client work"
// only for clients cleared for public display.
export type ProjectKind = "client" | "original" | "spec" | "music" | "studio";
export type ClipShape = "h" | "v" | "s";
export type Clip = { id: string; shape: ClipShape };
export type Project = {
  key: string;
  title: string;
  label: string;
  kind: ProjectKind;
  youtubeId?: string;
  film?: string; // full film when it isn't on YouTube: Cloudflare R2 (FILMS_BASE) or public/media/films
  filmShape?: ClipShape; // lightbox frame for the full film; defaults to "h"
  caseSlug?: string;
  clips: Clip[];
  still?: string;
  blurb?: string;
  year: string; // year made (confirmed with Drew); ranges for ongoing work
};

export const PROJECT_KINDS: { kind: ProjectKind; label: string }[] = [
  { kind: "client", label: "Client work" },
  { kind: "spec", label: "Spec ads" },
  { kind: "original", label: "Originals" },
  { kind: "music", label: "Music videos" },
  { kind: "studio", label: "Studio" },
];

const c = (id: string, shape: ClipShape = "h"): Clip => ({ id, shape });

// Full-length films too heavy for the repo live in a Cloudflare R2 bucket
// (Portfolio/_website-full on Drew's Mac holds the web encodes). Uploading a
// new film: encode 1080p H.264/AAC with +faststart, upload as <key>.mp4.
// R2 bucket "arperture-films" (public r2.dev URL; swap for a custom domain if
// arperture.io DNS ever moves to Cloudflare).
export const FILMS_BASE = "https://pub-ccf7b424ad954defa07603d1fc0e48ac.r2.dev/_website-full";
const r2 = (key: string) => `${FILMS_BASE}/${key}.mp4`;

// Display order for the portfolio grid.
export const PROJECTS: Project[] = [
  { key: "yield", title: "Yield Bookkeeping Services", label: "Client work · Brand campaign", blurb: "A running AI video campaign for a Brambleton, VA bookkeeping firm: brand films, seasonal spots and short-form social.",
    year: "2024–2026", kind: "client", youtubeId: "B3Xw9yi9rXU", caseSlug: "yield",
    clips: [c("yield-robills"), c("yield-ro", "v"), c("yield-zombie", "v"), c("yield-beach")] },
  { key: "bmx", title: "BMX Screenplay Demo", label: "Client work · Proof-of-concept trailer", year: "2026", kind: "client", film: r2("bmx"),
    clips: [c("bmx-jump"), c("bmx-gate")] },
  { key: "terrac", title: "Terra C Serum", label: "Client work · Product spot", blurb: "A brand spot for Terra C Serum. AI product storytelling for a clean skincare launch.",
    year: "2026", kind: "client", youtubeId: "_DEeKSSlOis",
    clips: [c("terrac", "v")] },
  { key: "bike-nerd", title: "Bike Nerd", label: "Client work · Documentary pitch trailer", blurb: "A pitch trailer for a feature documentary about the first African American woman to race mountain bikes professionally.",
    year: "2024", kind: "client", youtubeId: "p0yhKpYAd4c",
    clips: [], still: "/media/work/bike-nerd.jpg" },
  { key: "judge", title: "Judge Silverback's Court", label: "Client work · Comedy series", blurb: "An AI courtroom comedy series. Judge Silverback presides over absurd cases with AI visuals, voices and sound.",
    year: "2025–2026", kind: "client", youtubeId: "tgkLIjMx2k4", caseSlug: "judge",
    clips: [], still: "/media/work/judge.jpg" },
  { key: "crown", title: "Crown", label: "Client work · Pitch film", year: "2026", kind: "client", film: "/media/films/crown.mp4",
    blurb: "A scene from the client's script, produced as a pitch film to sell the story.",
    clips: [c("crown-bridge"), c("crown-face"), c("crown-bed")] },
  { key: "sizzle", title: "The Arperture Reel", label: "Studio · Sizzle reel", year: "2026", kind: "studio", film: "/media/films/arperture-sizzle.mp4",
    clips: [c("sizzle-rage")] },
  { key: "gremmie", title: "Life of Gremmie", label: "Original series · Official teaser", blurb: "Teaser for our original 10-episode dark comedy. Death is stuck in suburbia, and he still has to work.",
    year: "2026", kind: "original", youtubeId: "lLpsu5rz7DY",
    clips: [], still: "/media/work/gremmie-teaser.jpg" },
  { key: "gerald", title: "Pick Up Gerald", label: "Original · Short film", blurb: "A short film directed entirely with AI video tools, built to test character, story and cinematic language.",
    year: "2024", kind: "original", youtubeId: "jwmfDa8gbXw",
    clips: [c("gerald-walk"), c("gerald-store")] },
  { key: "lastlight", title: "The Last Light", label: "Original · Short film", year: "2026", kind: "original", film: r2("lastlight"), clips: [c("lastlight")] },
  { key: "cartographer", title: "The Cartographer", label: "Original · Short film", year: "2026", kind: "original", film: r2("cartographer"),
    clips: [c("cartographer"), c("cartographer-face", "s")] },
  { key: "catoctin", title: "Catoctin Row", label: "Spec · Architectural launch film", year: "2026", kind: "spec", film: r2("catoctin"),
    clips: [c("catoctin-golden"), c("catoctin-aerial", "v"), c("catoctin-ignite")] },
  { key: "dulles", title: "Dulles Dirty", label: "Spec · Beverage spot", year: "2026", kind: "spec", film: r2("dulles"),
    clips: [c("dulles-ice"), c("dulles-jet"), c("dulles-splash", "s")] },
  { key: "pike", title: "Pike & Patty", label: "Spec · Food spot", year: "2026", kind: "spec", film: r2("pike"), clips: [c("pike-sear"), c("pike-tunnel", "v")] },
  { key: "smokehouse", title: "Smokehouse No. 9", label: "Spec · The Plate Pass", year: "2026", kind: "spec", youtubeId: "ZNOEx9rzwKc", clips: [c("smokehouse")] },
  { key: "romanos", title: "Romano's Italian Pizzeria", label: "Spec · Dark comedy cut", year: "2026", kind: "spec", youtubeId: "Aqz2q8ZDEbg", clips: [c("romanos")] },
  { key: "diner", title: "Golden Hour Diner", label: "Spec · Time Runs Backwards", year: "2026", kind: "spec", youtubeId: "YbXqKgOaBLo", clips: [c("diner")] },
  { key: "jennisjava", title: "Jenni's Java", label: "Spec · Coffee shop", year: "2026", kind: "spec", youtubeId: "vg3Mp--59WM", clips: [c("jennisjava", "v")] },
  { key: "dominion", title: "Dominion Climate Pros", label: "Spec · Home services", year: "2026", kind: "spec", youtubeId: "sF1rdW80HNU", clips: [c("dominion")] },
  { key: "meltdown", title: "Cold Front Heating & Air", label: "Spec · Meltdown", year: "2026", kind: "spec", film: r2("meltdown"), clips: [c("meltdown", "s")] },
  { key: "yard", title: "Greenline Lawn & Landscape", label: "Spec · Yard Reset", year: "2026", kind: "spec", youtubeId: "x2ju5Aga9vU", clips: [c("yard")] },
  { key: "fallinvasion", title: "Ridgeline Pest Defense", label: "Spec · Fall Invasion", year: "2026", kind: "spec", film: r2("fallinvasion"),
    clips: [c("fallinvasion"), c("fallinvasion-family", "s")] },
  { key: "wagwash", title: "WagWash Mobile Grooming", label: "Spec · Pet care", year: "2026", kind: "spec", youtubeId: "EQzAgqh-0F4", clips: [c("wagwash")] },
  { key: "listing", title: "ListingInMotion", label: "Spec · Just listed", year: "2026", kind: "spec", youtubeId: "SR7JD3dIY-k", clips: [c("listing")] },
  { key: "stain", title: "Pressed & Proper Cleaners", label: "Spec · The Stain", year: "2026", kind: "spec", film: r2("stain"), clips: [c("stain")] },
  { key: "pickme", title: "Hickory Hollow Christmas Trees", label: "Spec · Pick Me", year: "2026", kind: "spec", film: r2("pickme"), filmShape: "v", clips: [c("pickme", "v")] },
  { key: "sunset", title: "Gap Run", label: "Spec · Sunset in a Glass", year: "2026", kind: "spec", film: r2("sunset"), filmShape: "v", clips: [c("sunset", "v")] },
  { key: "freeze", title: "Tessa Hale Photography", label: "Spec · The Freeze", year: "2026", kind: "spec", film: r2("freeze"), clips: [c("freeze")] },
  { key: "construction", title: "The Build-Out", label: "Spec · Interior construction", year: "2026", kind: "spec", film: r2("construction"), clips: [c("construction")] },
  { key: "law-office", title: "Law Office Pitch", label: "Spec · Brand video pitch", blurb: "A sample brand video made to pitch a bankruptcy law firm, matched to their visual identity. The presenter is an AI avatar, not a real person.",
    year: "2026", kind: "spec", youtubeId: "3ry1j3oJhvc",
    clips: [], still: "/media/work/law-office.jpg" },
  { key: "iridescence", title: "Iridescence", label: "Music video", blurb: "An AI music video for a dub techno track. Hypnotic, slow and built around the music.",
    year: "2025", kind: "music", youtubeId: "MLvROCITfpY",
    clips: [], still: "/media/work/iridescence.jpg" },
  { key: "rbg", title: "Rubber Bass Groove", label: "Music video", year: "2026", kind: "music", film: r2("rbg-chorus"), clips: [c("rbg")] },
  { key: "deltapines", title: "The Delta Pines", label: "Music video · Late Fee", year: "2026", kind: "music", film: r2("deltapines"), filmShape: "v", clips: [c("deltapines", "v")] },
  { key: "montage", title: "Arperture Montage", label: "Studio · Brand film", year: "2026", kind: "studio", film: r2("montage"), clips: [c("montage-brew")] },
];

export const PROJECT_BY_KEY: Record<string, Project> = Object.fromEntries(PROJECTS.map((p) => [p.key, p]));

// The homepage wall: five columns of clip ids. Each clip's project is the
// prefix before the first "-" (e.g. "yield-ro" -> "yield").
export const WALL_COLUMNS: string[][] = [
  ["yield-ro", "bmx-jump", "catoctin-golden", "meltdown", "wagwash", "terrac", "diner", "stain"],
  ["gerald-walk", "yield-zombie", "dulles-ice", "listing", "cartographer-face", "pike-sear", "sizzle-rage", "freeze", "yard"],
  ["dulles-jet", "pickme", "romanos", "yield-robills", "catoctin-aerial", "construction", "rbg", "bmx-gate"],
  ["lastlight", "jennisjava", "smokehouse", "dulles-splash", "gerald-store", "fallinvasion", "deltapines", "montage-brew"],
  ["catoctin-ignite", "sunset", "yield-beach", "fallinvasion-family", "crown-bridge", "pike-tunnel", "dominion", "cartographer"],
];

// The "Watch the reel" button in the hero.
export const REEL_CLIP = "sizzle-rage";

// ---------- BRAND QUICKIES (sunset Nov 2026) ----------
// The Brand Quickies offer ("From $100 each") was retired in favor of Feed in
// Motion (/motion). It is not sold or linked anywhere. Only the Yield
// Bookkeeping reel remains, as past client work on its case study, which must
// stay client-only. To bring the offer back, restore the price constant, the
// homepage section and the services vertical from git history.
export type BrandQuickie = { youtubeId: string; tag: string; title: string };

export const YIELD_BRAND_QUICKIES: BrandQuickie[] = [
  { youtubeId: "nsHtZsyiu8Q", tag: "Seasonal", title: "4K Particle Hearts" },
  { youtubeId: "Xi4LXdohCbo", tag: "Seasonal", title: "Finding the Pot of Gold" },
  { youtubeId: "Kpp8_2szuZA", tag: "Explainer", title: "Grow Your Business with Better Bookkeeping" },
  { youtubeId: "xBpStub7p70", tag: "Brand Moment", title: "Who's Behind the Flag Performance?" },
  { youtubeId: "sdKz4KxTa3I", tag: "Spectacle", title: "The Bookkeeping Drone Show" },
  { youtubeId: "j9EQAMH9kRo", tag: "Logo Reveal", title: "Sunset Ocean Logo Reveal" },
];


// ---------- FEED IN MOTION (/motion) ----------
// Everything the /motion page says about money, spots and terms lives here so
// it can change without touching components. PROPOSED numbers: the prices and
// the founding offer have not been signed off by Drew yet.
export type MotionPackage = {
  id: string;
  scene: "bakery" | "winery" | "bike" | "taco"; // which sample post tops the card
  badge: string;
  name: string;
  price: number;
  unit: string;
  features: string[];
};

export const MOTION_PACKAGES: MotionPackage[] = [
  {
    id: "makeover", scene: "bakery", badge: "One-off", name: "Post Makeover", price: 295, unit: "",
    features: ["One existing post rebuilt as a 10 to 15 second motion piece", "Vertical and square files", "One round of changes"],
  },
  {
    id: "monthly", scene: "winery", badge: "Our pick", name: "Feed in Motion", price: 695, unit: "/ month",
    features: ["4 motion posts every month", "Vertical and square files", "Three-month minimum"],
  },
  {
    id: "plus", scene: "bike", badge: "3 seats", name: "Feed in Motion Plus", price: 1195, unit: "/ month",
    features: ["8 motion posts every month", "One 30-second promo each quarter", "Three-month minimum"],
  },
  {
    id: "promo", scene: "taco", badge: "One-off", name: "Feature Promo", price: 1250, unit: "",
    features: ["One 30-second promo with music and sound", "Vertical and widescreen files", "One round of changes"],
  },
];

// The easy first yes: a short animated logo, priced low on purpose so it can
// lead into the packages. It sits above the package cards as its own strip
// (it has no canvas sample post, so it is not a MotionPackage).
export const MOTION_BUMPER = {
  badge: "Start here",
  name: "Logo Bumper",
  price: 100,
  unit: "flat",
  body: "A short logo animation with sound. Use it to open a video, close a reel or greet people on your website.",
  short: "Your logo animated in about 8 seconds, with sound design", // one line for the homepage price list
  features: ["About 8 seconds, with sound design", "Horizontal and vertical files", "One round of changes"],
  cta: "Start with a bumper",
};

// Lowest price on the page, for the "From $X" lines here and on the homepage.
export const MOTION_FROM = Math.min(MOTION_BUMPER.price, ...MOTION_PACKAGES.map((p) => p.price));

export const MOTION_ADDON = {
  title: "Want us to post it for you?",
  body: "Posting and scheduling is an add-on at $75 an hour. Most shops need one to two hours a month.",
};

export const MOTION_FOUNDING = {
  total: 10,
  taken: 0, // raise as founding clients sign
  endsAt: "2026-12-31T23:59:59-05:00", // end of the year, Eastern
  endsLabel: "December 31",
  price: 195,       // Post Makeover at the founding price
  was: 295,         // regular Post Makeover price, shown struck through
  monthlyLock: 595, // Feed in Motion, locked for as long as they stay
};

// Calendly records UTM values on the booking, so the call arrives tagged with
// what the visitor was looking at (a style, the founding offer, a package).
export const motionCalendlyUrl = (content: string) =>
  `${CALENDLY_30MIN}?utm_source=arperture.io&utm_medium=motion&utm_content=${encodeURIComponent(content)}`;

export const MOTION_STEPS = [
  { n: "01", title: "Send us a post.", body: "A special, a new product, your hours. Whatever you were going to post anyway, plus your logo." },
  { n: "02", title: "We build the motion.", body: "Type that lands on the beat, your product front and center, music and sound. Back to you in five business days." },
  { n: "03", title: "You post it.", body: "You get finished files sized for Instagram, Facebook and TikTok. One round of changes is included." },
];

export const MOTION_TERMS = [
  { title: "5 business days", body: "From your brief to finished files." },
  { title: "One round of changes", body: "Included with every piece." },
  { title: "Three-month minimum", body: "On monthly plans. One-offs have none." },
  { title: "You bring the offer", body: "We need your logo and what you want to say." },
];

// Questions people ask before booking. They render on /motion and become its
// FAQPage JSON-LD, so each answer has to stand on its own. Prices are read
// from the constants above; the posting rate repeats MOTION_ADDON.
const motionUsd = (n: number) => "$" + n.toLocaleString("en-US");
const motionPrice = (id: string) => motionUsd(MOTION_PACKAGES.find((p) => p.id === id)?.price ?? 0);

export const MOTION_FAQS: { q: string; a: string }[] = [
  {
    q: "What is a motion post?",
    a: "A motion post is one of your social media posts rebuilt as a 10 to 15 second animated video. It is motion graphics: moving type, your product and your logo, with music and sound. You get finished files sized for Instagram, Facebook and TikTok.",
  },
  {
    q: "How much does a motion post cost?",
    a: `A single Post Makeover is ${motionPrice("makeover")}. Feed in Motion is ${motionPrice("monthly")} a month for 4 motion posts, and Feed in Motion Plus is ${motionPrice("plus")} a month for 8 posts plus one 30-second promo each quarter. A one-off 30-second Feature Promo is ${motionPrice("promo")}, and a Logo Bumper is ${motionUsd(MOTION_BUMPER.price)} flat.`,
  },
  {
    q: "What is a logo bumper?",
    a: `A logo bumper is a short logo animation, about 8 seconds long, with sound design. You can use it to open a video, close a reel or greet people on your website. It costs ${motionUsd(MOTION_BUMPER.price)} flat, comes in horizontal and vertical versions and includes one round of changes.`,
  },
  {
    q: "How long does a motion post take?",
    a: "Five business days from your brief to finished files. One round of changes is included with every piece.",
  },
  {
    q: "What do I need to send you?",
    a: "A post you were going to make anyway, such as a special, a new product or your hours, plus your logo and what you want to say. You do not need to film anything new. We build the motion from what you send.",
  },
  {
    q: "Can I choose the style of my motion post?",
    a: "Yes. The gallery on this page has more than 130 motion graphics styles, each shown as a 15-second sample made for a kind of business, from bakeries and coffee shops to dentists and auto repair. Open one, choose Book this style, and we start from that look.",
  },
  {
    q: "Is there a contract or a minimum?",
    a: "Monthly plans have a three-month minimum. One-off pieces, such as a Post Makeover, a Feature Promo or a Logo Bumper, have none.",
  },
  {
    q: "Do you post the videos for me?",
    a: "You get finished files to post yourself. If you would rather we post and schedule them, that is an add-on at $75 an hour, and most shops need one to two hours a month.",
  },
];



// ---------- HOMEPAGE FEATURED ORIGINAL SERIES ----------
export const FEATURED_SERIES = {
  youtubeId: "lLpsu5rz7DY",
  title: "Life of Gremmie",
  premiere: "Series premieres Nov 1, 2026",
  tagline: "Death is stuck in suburbia. And he still has to work.",
  body: "Our original 10-episode dark comedy. Grim, ancient, cursed and eternal, is eleven years into an assignment in contemporary American suburbia, collecting the small, mundane deaths no one else will bother with. The town just sees a guy. And the longer he stays, the more of his humanity comes back.",
  channelUrl: "https://www.youtube.com/@LifeofGremmie",
};

// ---------- SPEC ADS (homepage showcase) ----------
// Fictional-brand spec commercials from the ArpertureIO channel, grouped by
// the kind of local business each one is written for. The showreel leads
// the "All" view; it is not an industry of its own.
export const SPEC_ADS_CHANNEL_URL = "https://www.youtube.com/@ArpertureIO";

export type SpecAdIndustry = "Food & Drink" | "Home Services" | "Real Estate" | "Pet Care" | "Community";
export const SPEC_AD_INDUSTRIES: SpecAdIndustry[] = ["Food & Drink", "Home Services", "Real Estate", "Pet Care", "Community"];

export type SpecAd = {
  youtubeId: string;
  business: string;
  title: string;
  industry: SpecAdIndustry | "Showreel";
  location: string;
  duration: string; // m:ss, shown on the tile and in the stage meta
  orientation: "landscape" | "portrait";
  blurb: string;
};

export const SPEC_ADS: SpecAd[] = [
  {
    youtubeId: "G2T6WDaVohY", business: "Arperture Media", title: "Spec Commercial Showreel", industry: "Showreel",
    location: "Northern VA", duration: "0:31", orientation: "landscape",
    blurb: "Empty home to craft brewery to makers at work — our recent spec work cut into one fast thirty seconds.",
  },
  {
    youtubeId: "ZNOEx9rzwKc", business: "Smokehouse No. 9", title: "BBQ Restaurant Spot", industry: "Food & Drink",
    location: "Reston, VA", duration: "0:33", orientation: "landscape",
    blurb: "Slow-cooked brisket from the slice to the plate — food cinematography built to make you hungry.",
  },
  {
    youtubeId: "1xDrpECyeRw", business: "Romano's Italian Pizzeria", title: "Find Me on the Other Side", industry: "Food & Drink",
    location: "Northern VA", duration: "0:28", orientation: "landscape",
    blurb: "A cinematic bait-and-switch: meteor apocalypse to cozy pizza night, and a fight over the last garlic knot.",
  },
  {
    youtubeId: "Aqz2q8ZDEbg", business: "Romano's Italian Pizzeria", title: "Dark Comedy Cut", industry: "Food & Drink",
    location: "Northern VA", duration: "0:33", orientation: "landscape",
    blurb: "Peaceful sunset, appetizing close-ups, and a fiery punchline — timing is the whole joke.",
  },
  {
    youtubeId: "YbXqKgOaBLo", business: "Golden Hour Diner", title: "Time Runs Backwards", industry: "Food & Drink",
    location: "Northern VA", duration: "0:31", orientation: "landscape",
    blurb: "Plates fly in reverse onto a stunned waitress's tray while one calm customer keeps sipping her milkshake.",
  },
  {
    youtubeId: "vg3Mp--59WM", business: "Jenni's Java", title: "Local Coffee Shop Spot", industry: "Food & Drink",
    location: "Northern VA", duration: "0:16", orientation: "portrait",
    blurb: "Espresso to latte art to first sip in a sun-lit café — a cozy fifteen seconds built for social and in-store screens.",
  },
  {
    youtubeId: "x2ju5Aga9vU", business: "Greenline Lawn & Landscape", title: "Yard Reset", industry: "Home Services",
    location: "Northern VA", duration: "0:18", orientation: "landscape",
    blurb: "Overgrown to clean-cut in one day — before-and-after storytelling with time-lapse pacing.",
  },
  {
    youtubeId: "sF1rdW80HNU", business: "Dominion Climate Pros", title: "AC Not Cooling?", industry: "Home Services",
    location: "Northern VA", duration: "0:14", orientation: "landscape",
    blurb: "A technician, a service van, and a family cool and comfortable at home — trust built in fourteen seconds.",
  },
  {
    youtubeId: "SR7JD3dIY-k", business: "ListingInMotion", title: "Just Listed in Loudoun County", industry: "Real Estate",
    location: "Loudoun County, VA", duration: "0:17", orientation: "landscape",
    blurb: "Light-filled living, a kitchen built for company, a porch made for evenings — a clean listing spot for agents and brokerages.",
  },
  {
    youtubeId: "EQzAgqh-0F4", business: "WagWash Mobile Grooming", title: "Straight to the Van", industry: "Pet Care",
    location: "Northern VA", duration: "0:31", orientation: "landscape",
    blurb: "A dog's-eye-view chase through the park, past the ball game, right to the grooming van that comes to you.",
  },
  {
    youtubeId: "A9zRhAS4OV0", business: "A Taste of Loudoun County", title: "Small Business Community Spot", industry: "Community",
    location: "Loudoun County, VA", duration: "0:31", orientation: "landscape",
    blurb: "Bakery, winery, golf lounge, boutique, dinner with friends — a thirty-second love letter to Main Street.",
  },
];

export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const ytEmbed = (id: string, autoplay = false) =>
  `https://www.youtube-nocookie.com/embed/${id}?${autoplay ? "autoplay=1&" : ""}rel=0&modestbranding=1`;

// ---------- CASE STUDIES ----------
export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  client: string;
  year: string;
  badgeBg: string;
  badgeColor: string;
  youtubeId: string;
  detail: string;
  // Short search snippet (<=160 chars). Falls back to detail.
  metaDescription?: string;
  linkLabel: string;
  linkUrl: string;
  stats: { n: string; l: string }[];
  projectsLabel: string;
  // youtubeId on a card links it to YouTube and shows the video's thumbnail.
  projects: { tag: string; title: string; body: string; youtubeId?: string }[];
  shortFormLabel: string;
  shortForm: { tag: string; title: string; youtubeId?: string }[];
  // Optional reel of short brand spots for clients who have one.
  brandQuickies?: BrandQuickie[];
};

export const CASES: Record<string, CaseStudy> = {
  yield: {
    slug: "yield", title: "Yield Bookkeeping Services",
    category: "Client Work · Brand Videos · Ongoing Collaboration",
    client: "Yield Bookkeeping Services", year: "2024–2026",
    badgeBg: "rgba(233,162,59,.12)", badgeColor: "var(--coral-300)", youtubeId: "B3Xw9yi9rXU",
    metaDescription: "AI video campaign for Yield Bookkeeping, a Brambleton, VA firm: brand films, seasonal spots, and social cuts produced by Arperture Media since 2024.",
    detail: "A full AI-powered video content campaign for a Brambleton, VA bookkeeping firm — built to make financial services feel human. Brand films, seasonal spots, and social-first short-form content, crafted with Midjourney, Kling AI, Runway, Eleven Labs, Suno, Google Gemini, and Claude. The featured spot above — “Why You Need Professional Bookkeeping Before It’s Too Late” — was conceived, rendered, and edited in under a week in Google Gemini and Claude.",
    linkLabel: "Visit yieldbookkeeping.com", linkUrl: "https://www.yieldbookkeeping.com",
    stats: [{ n: "4", l: "Brand films" }, { n: "6", l: "Short brand spots" }, { n: "4", l: "Social cuts" }, { n: "7", l: "AI tools in pipeline" }],
    projectsLabel: "Widescreen content",
    projects: [
      { tag: "Brand Film · 2026", title: "Why You Need Professional Bookkeeping Before It’s Too Late", body: "The campaign's newest spot — a sharp look at what putting off professional bookkeeping really costs a small business. Conceived, rendered, and edited in under a week in Google Gemini and Claude." },
      { tag: "Brand Film · 2024", title: "A Moment of Zen", body: "A calming brand film positioning Yield as the antidote to financial stress. Created entirely with AI — Midjourney for visuals, Kling AI and Runway for motion, Eleven Labs for voice, and Suno for the original score." },
      { tag: "Brand Film · 2024", title: "Say No to Excel!", body: "A punchy, humor-driven spot making the case for professional bookkeeping over DIY spreadsheets. Fast-paced editing, AI-generated visuals, and a direct message that resonates with small business owners everywhere." },
      { tag: "Seasonal Brand Film · 2024", title: "The North Pole's Secret", body: "A holiday brand film that reimagines Santa's operation as a perfectly-organized business — because great bookkeeping is the real magic behind every success. Yield's most creative campaign to date." },
    ],
    shortFormLabel: "Vertical & social content",
    shortForm: [
      { tag: "Brand · 2024", title: "A Moment of Zen" },
      { tag: "Seasonal · 2024", title: "The Gift of Bookkeeping" },
      { tag: "Informational · 2025", title: "You Filed a Tax Extension" },
      { tag: "Brand · 2025", title: "Free Time" },
    ],
    brandQuickies: YIELD_BRAND_QUICKIES,
  },
  judge: {
    slug: "judge", title: "Judge Silverback's Court",
    category: "Client Work · AI Courtroom Comedy Series",
    client: "“It's A Jungle In There.”", year: "2025–2026",
    badgeBg: "rgba(241,236,227,.15)", badgeColor: "var(--purple-300)", youtubeId: "pLnM2fFE2ns",
    metaDescription: "Judge Silverback's Court: a nine-episode AI-produced courtroom comedy series where AI-generated animal characters rule on real unemployment disputes.",
    detail: "A complete nine-episode AI-produced courtroom comedy web series, developed in long-term collaboration with a writing partner. Real unemployment disputes — dramatized through AI-generated animal characters. The Honorable Judge Silverback presides with primal authority. Excuses are crushed. Fairness is absolute. Final verdicts.",
    linkLabel: "Watch on YouTube", linkUrl: "https://www.youtube.com/@judgesilverback",
    stats: [{ n: "9", l: "Episodes" }, { n: "30+", l: "Courtroom shorts" }, { n: "Complete", l: "Series status" }],
    projectsLabel: "The full series",
    projects: [
      { tag: "Hype Reel", title: "Case Dismissed", youtubeId: "tgkLIjMx2k4", body: "The official hype reel for Judge Silverback's Court — the wildest unemployment claims from the series in two minutes. AI-generated characters, real stakes, unforgettable drama." },
      { tag: "Episode 1", title: "Hoofprints on the Lawn", youtubeId: "yRkL7ebDN9o", body: "Hoofprints on a customer's lawn cost a delivery driver her job. Honest mistake, or a firing offense?" },
      { tag: "Episode 2", title: "The Accidental Pic", youtubeId: "K9FJcR2x0Tw", body: "A personal pic accidentally sent to a new employee. A slip of the thumb, or grounds for firing?" },
      { tag: "Episode 3", title: "The Salon Scandal", youtubeId: "fAhPmP6Zw1c", body: "Turned down a proposition, then fired? A salon owner faces a sexual harassment claim." },
      { tag: "Episode 4", title: "Vacation vs. Attendance Policy", youtubeId: "1RNvPtVJejA", body: "An employee is fired after missing work for a vacation. The time-off request versus the attendance policy." },
      { tag: "Episode 5 · Featured", title: "The Rocking Van", youtubeId: "pLnM2fFE2ns", body: "A plumber is fired for a “rocking” company van. His defense: a broken phone charger." },
      { tag: "Episode 6", title: "The Motor Mouth Incident", youtubeId: "qyYFHLvVlNE", body: "Fired for talking too much? The “Motor Mouth” incident goes before the judge." },
      { tag: "Episode 7", title: "The Announcer's Teeth", youtubeId: "mWVlZRHH2d8", body: "An announcer is fired — and blames his teeth." },
      { tag: "Episode 8", title: "Lady Marmalade at the Blood Drive", youtubeId: "zl_SVmKf4xY", body: "Fired for singing “Lady Marmalade” at a blood drive? Judge Silverback delivers the verdict." },
      { tag: "Episode 9", title: "The Case of the Buzzing Distraction", youtubeId: "h7eIm6D-a8A", body: "A normal hearing spirals into chaos when a mysterious buzzing fills the courtroom. The claimant brought a vibrator to work for “stress relief”, was warned, and did it again. Was the employer too harsh, or did the employee cross the line?" },
    ],
    shortFormLabel: "Courtroom shorts — the best of the bench",
    shortForm: [
      { tag: "Short · Episode 1", title: "Executive Decision or Call First?", youtubeId: "uOcoPTkos0A" },
      { tag: "Short · Episode 2", title: "The Work Schedule Incident", youtubeId: "VDQnrfiv-wI" },
      { tag: "Short · Episode 8", title: "Fired for Singing at a Blood Drive", youtubeId: "VhAA-YRuJ4w" },
      { tag: "Short · Episode 9", title: "Can You Hear the Buzzing?", youtubeId: "XgxpLCbFfWU" },
      { tag: "Behind the Scenes", title: "Studio Tour", youtubeId: "qBSaV0CUvqg" },
    ],
  },
};

// ---------- BLOG ----------
// For img blocks, `text` is the image's alt text and `src` the asset path.
export type BlogBlock = { h2?: boolean; p?: boolean; img?: boolean; src?: string; text: string };
export type BlogPost = {
  id: string;
  slug: string;
  date: string;
  datePublished: string; // ISO 8601, for structured data
  readTime: string;
  category: string;
  title: string;
  excerpt: string;
  metaDescription: string;
  coverSrc: string;
  faqs: { q: string; a: string }[];
  body: BlogBlock[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-12", slug: "ai-video-news-alibaba-happywan-nano-banana-3-chatgpt-ad-agents-hbo-max-ai-films",
    date: "Dec 2026", datePublished: "2026-12-15", readTime: "7 min read", category: "AI News",
    title: "AI Video This Week: A 45-Second Video Model, ChatGPT Ads That Talk Back, and HBO Max Buys AI Films",
    excerpt: "Alibaba's HappyWan took first place on every major video leaderboard with 45-second clips, ChatGPT ads got a built-in chatbot, and Google Analytics started showing clicks from AI answers. What it means for your business.",
    metaDescription: "AI news this week: Alibaba's HappyWan makes 45-second video, Nano Banana 3 edits in layers, ChatGPT ads add chat agents, and HBO Max buys AI-made films.",
    coverSrc: "/assets/blog-12.jpg",
    faqs: [
      { q: "What is Alibaba's HappyWan video model?", a: "HappyWan is an AI video model Alibaba released on December 7, 2026 through its Model Studio API, alongside a faster version called HappyWan Prime. According to Alibaba's documentation, it makes clips from 2 to 45 seconds long at up to 1080p with native audio, accepts up to 70 reference images, videos, and audio clips, and can edit or extend existing footage. Alibaba's U.S. list price for 1080p is about $0.165 per second. Independent firm Artificial Analysis ranked it first on all six of its video leaderboards as of December 14, 2026." },
      { q: "How do Start chat ads in ChatGPT work?", a: "OpenAI's Sponsored Business Agents add a Start chat button to ChatGPT ads, next to the usual Visit site link. Tapping it opens a conversation with an AI agent the advertiser builds in ChatGPT Ads Manager from its own business details and guidelines. The agent only runs on campaigns using the Conversion optimization objective with agent chats turned on. OpenAI charges nothing extra per conversation, and advertisers see aggregate patterns in an Insights tab rather than individual chats. Access is rolling out to eligible advertisers over several weeks starting in December 2026." },
      { q: "How can I see AI Overviews and AI Mode traffic in Google Analytics?", a: "Google announced on December 10, 2026 that Search Console's generative AI data now appears in Google Analytics as a Generative AI report. It shows impressions, clicks, and click-through rate from AI Overviews and AI Mode for each page, broken down by country and device, with data starting May 18, 2026. To see it, link your Search Console property to Google Analytics and look under the Search Console reports. The same data became available in the Search Console API on December 9, 2026." },
    ],
    body: [
      { p: true, text: "Alibaba released a video model that makes 45-second clips with sound, and an independent testing firm ranks it first across the board. Google gave its image model real layers and started showing site owners the clicks its AI answers send. ChatGPT ads now come with a chatbot attached, Google started testing ads for people who are only browsing, and HBO Max bought three films made almost entirely with AI. Here's what happened, and what it means if your business makes or buys video." },
      { h2: true, text: "Alibaba's HappyWan Makes 45-Second Clips and Tops the Rankings" },
      { p: true, text: "Alibaba launched HappyWan on December 7 through its Model Studio API, along with a faster version called Prime. Based on Alibaba's documentation, as summarized by DataCamp, it makes clips from 2 to 45 seconds at up to 1080p with sound. It can take up to 70 reference images, videos, and audio clips in one request, and it can edit or extend footage you already have. Alibaba's U.S. list price for 1080p works out to about $7.43 for a full 45-second clip." },
      { p: true, text: "Some of the hype held up. Artificial Analysis ranks video models by blind viewer votes, and as of December 14 it had HappyWan in first place on all six of its boards, covering text-to-video, image-to-video, and editing, each with and without audio. Early testers on social media still posted glitches, including an extra person wandering into a shot." },
      { p: true, text: "Two weeks ago we said 30 seconds with sound was becoming the baseline, and the bar already moved. A leaderboard win comes from short test prompts, though, not your product holding its shape for 45 seconds. As each clip gets cheaper, the real cost is the takes you throw away. When you hire for AI video, ask how many generations a finished shot took and who checked them." },
      { h2: true, text: "Google's Nano Banana 3 Edits Images in Layers, With Labels Built In" },
      { p: true, text: "Google released Nano Banana 3 on December 8. You can select one object in a picture and change it while the rest stays put, or split a flat image into separate layers for the background, objects, and text. It sets colors by hex code and exports transparent backgrounds. Google lists it in the Gemini app, Search, Flow, Google Ads, and outside tools including Adobe and Figma. Every image it makes or edits carries Google's invisible SynthID watermark plus C2PA Content Credentials, a tag that records how a file was made." },
      { p: true, text: "Small fixes get cheap with this, like recoloring a product in a lifestyle shot or updating the price on a promo graphic. Just remember the image now carries a record that AI touched it, and more platforms read those tags. Pennsylvania's AI ad disclosure law, which we covered in November, takes effect December 21. An edit that changes what a customer thinks they're buying is a disclosure question as much as a design one." },
      { h2: true, text: "ChatGPT Ads Now Come With a Chatbot Attached" },
      { p: true, text: "OpenAI is rolling out what it calls Sponsored Business Agents. An ad in ChatGPT can now show a “Start chat” button next to “Visit site.” Tapping it opens a conversation with an AI agent the advertiser built in Ads Manager from its own business details and rules. The agent only runs on campaigns using the Conversion optimization objective. OpenAI doesn't charge extra per conversation, and advertisers see patterns in an Insights tab rather than individual chats. Access reaches eligible advertisers over the coming weeks." },
      { p: true, text: "OpenAI is also paying to fill the space. Digiday reported this week on year-end ad credits through December 31, from up to $300,000 for handpicked big spenders down to $500 for new advertisers who spend $500." },
      { p: true, text: "Go slowly here. The agent talks to customers in your name, and you never read the conversation. One outside study cited by PPC Land found paid ChatGPT visits converting at 0.37%, against 1.17% for Google search. If you test it, write the agent's rules tightly and keep its prices and policies current. Treat the credits as a cheap experiment." },
      { h2: true, text: "Google Tests Ads for People Who Are Just Browsing" },
      { p: true, text: "Speaking at Fortune's Brainstorm AI conference on December 7, Google search chief Nick Fox said the company has started piloting ads aimed at early, exploratory questions, when people are researching a category and aren't ready to buy. Google hasn't published a format, markets, or advertisers, and Fox called the work early. He also said search query growth last quarter was the strongest in five years." },
      { p: true, text: "Last week Google opened ads inside AI answers to exact and phrase match keywords, and now it wants the browsing stage too. That stage is where explainer and brand video earns its keep, because someone comparing options wants to see how a thing works before they want a coupon. If Google starts selling that moment, the ads that win will probably look more like answers than offers." },
      { h2: true, text: "Most Small Businesses Don't Know if AI Mentions Them, and Google Just Added a Way to Check" },
      { p: true, text: "WSI, a network of digital marketing agencies, released its 2026 AI Business Insights Report on December 9, based on an online survey of more than 1,000 business leaders, mostly in the U.S. and Canada. Fewer than 1 in 5 small and midsize businesses said they consistently show up in AI answers. More than half hadn't checked, and 64% of those who did found they appear only sometimes or never. Six in 10 AI users couldn't point to clear results. WSI sells AI search help, so weigh the framing accordingly." },
      { p: true, text: "Google handed site owners a way to measure part of this the same week. On December 9 it added AI Overviews and AI Mode data to the Search Console API. A day later it announced a Generative AI report in Google Analytics with impressions, clicks, and click-through rate for each page, going back to May 18. You need Search Console linked to Analytics, and the report may still be rolling out." },
      { p: true, text: "That's a free job for this week. Link the two accounts and see which pages AI answers actually send people to. If your service pages never appear, fix that before you spend on anything else in this post." },
      { h2: true, text: "HBO Max Buys Three Films Made Almost Entirely With AI" },
      { p: true, text: "Variety reported on December 14 that HBO Max bought exclusive streaming rights in Turkey to three English-language films from Istanbul studio Spongeworthy. The package includes the feature A Woman Asleep, which Variety calls the first fully AI-generated feature to compete at an established film festival, plus a documentary and a short. AI made the visuals, sound, and music, and the feature's narration is an AI clone of director Vikki Bardot's own voice." },
      { p: true, text: "It's a small deal in one country. Still, a big streamer is paying for AI films a week after the Academy ruled an AI feature out of the animation race. The founders say they want their films judged by the same standards as any other film, which is the right test for brand video too. Customers don't grade your ad on how it was made. They grade it on whether it was worth their time, and they turn on you fast when they feel tricked." },
      { h2: true, text: "The Takeaway" },
      { p: true, text: "This week brought longer video, cleaner image edits, and chat built into ads, while the platforms got busier selling space inside AI answers. For a small brand, the smart moves are cheap and a little boring. Check where AI sends your customers, keep your product details accurate anywhere an agent might read them, and test new ad formats with small budgets and tight rules." },
      { p: true, text: "Sorting out which of these tools belong in your 2027 video plans? That's the conversation we have with small businesses and brands at Arperture. Book a free discovery call and we'll talk it through." },
      { p: true, text: "Sources: DataCamp, Artificial Analysis, and AlphaSignal (HappyWan); Google (Nano Banana 3); PPC Land, Pivot News, and The Keyword, citing Digiday (ChatGPT ads); Search Engine Land and PPC Land, citing Fortune (Google's ad pilot); WSI and Search Engine Roundtable (AI visibility and the Google Analytics report); Variety (HBO Max and Spongeworthy)." },
    ],
  },
  {
    id: "blog-11", slug: "ai-video-news-small-business-ai-revenue-google-flow-veo-ai-feature-film",
    date: "Dec 2026", datePublished: "2026-12-08", readTime: "7 min read", category: "AI News",
    title: "AI Video This Week: The $47,000 AI Payoff, Google Pulls Veo From Flow, and an AI Feature Hits Theaters",
    excerpt: "Small businesses that stuck with AI brought in about $47,000 more in a year, Google retired its best Veo models from Flow, and a fully AI-made feature opened in L.A. What it means for your business.",
    metaDescription: "AI news this week: small businesses using AI regularly earned $47K more, Google pulls Veo 3.1 from Flow, AI ads reach exact match, and an AI film hits theaters.",
    coverSrc: "/assets/blog-11.jpg",
    faqs: [
      { q: "Do small businesses make more money when they use AI?", a: "A JPMorganChase Institute study of about 124,000 small businesses, reported by Fortune on December 6, 2026, found that firms using paid AI tools regularly brought in about $47,000 more revenue in their first year than firms that tried AI only occasionally, roughly 4% of average annual revenue. Expenses also rose about $31,000, so margins barely changed. Businesses eight or more years old saw no statistically significant revenue gain. The study shows a link, not proof that AI caused the growth." },
      { q: "Can exact match keywords show Google ads in AI Overviews and AI Mode?", a: "Yes. Google confirmed on December 4, 2026 that exact and phrase match keywords are eligible to show ads in AI Overviews and AI Mode when a search expresses direct commercial intent, such as a product search. They are not eligible on longer, exploratory questions. Advertisers cannot target or exclude these AI placements separately, results appear in standard reports, and billing follows the normal Search auction." },
      { q: "Which Veo models were removed from Google Flow?", a: "On December 5, 2026, Google retired Veo 3.1 Fast, Veo 3.1 Quality, and Omni Flash 1.1 from Flow, its AI filmmaking app. Veo 3.1 Lite and Omni Flash 1.2 remain. Veo 3.1 Lite makes 4, 6, or 8 second clips at 720p without extending, and Omni Flash 1.2 can make clips up to 15 seconds on paid plans. Google's help page lists the date but gives no reason for the change." },
    ],
    body: [
      { p: true, text: "Sunday brought the best data yet on whether AI actually pays off for small businesses, and the answer depends a lot on how old your business is. A global survey released Monday says companies are getting less from AI than they hoped. Google changed which ads can appear inside its AI answers and pulled its top Veo models from Flow. A fully AI-made feature film opened in Los Angeles, and YouTube stopped paying subscription royalties on fully AI songs. Here's what happened, and what it means if your business makes or buys video." },
      { h2: true, text: "Small Businesses That Stuck With AI Brought In About $47,000 More" },
      { p: true, text: "The JPMorganChase Institute studied anonymized bank data from about 124,000 small businesses that had paid for AI tools at least once. It compared regular users, meaning firms that paid for AI four months in a row or ranked among the top spenders, with firms that tried it but never kept at it. Fortune reported the findings on December 6." },
      { p: true, text: "In their first year, regular users brought in about $47,000 more revenue than the comparison group. That's around 4% for a business doing $1.2 million a year, the study's average. Expenses rose about $31,000 too, so margins barely moved. The gains came from younger firms. Businesses eight years or older saw no statistically significant revenue bump over 18 months. The researchers are careful here: this shows a link, not proof AI caused the growth, and nobody in the study is a true non-user." },
      { p: true, text: "Watch where the money went. Among regular users, digital marketing's share of card spending rose about 2.2 points. The firms that grew were also spending more to reach customers. The researchers' guess, which they flag as untested, is that older firms are stuck in old ways of working. If you've paid for an AI tool for a year and nothing changed, pick one job, like making your social video or answering new leads, and rebuild how it gets done." },
      { h2: true, text: "Businesses Worldwide Say AI Is Paying Off Less Than They Hoped" },
      { p: true, text: "S&P Global released its third yearly survey on business AI on December 7, covering more than 6,500 manufacturing and services companies. Some 28% invested in AI this year, up from 23% in 2025. Results moved the other way. The survey reports net balances, meaning the share seeing a gain minus the share seeing a drop. A net 45% reported productivity gains, down from 57% last year. A year ago a net 40% expected AI to lift revenue, and only a net 22% say it did. Hopes for 2027 are the lowest in the survey's three years." },
      { p: true, text: "Put this next to the JPMorgan numbers and the lesson is consistent: in both studies, revenue followed changes to how the work got done. When a vendor tells you AI will grow your sales, ask what specifically changes in your week, and budget for that, not for the promise." },
      { h2: true, text: "Google Opens Ads in AI Answers to Exact and Phrase Match" },
      { p: true, text: "Google confirmed to Search Engine Roundtable on December 4 that exact and phrase match keywords can now trigger ads inside AI Overviews and AI Mode when a search shows direct commercial intent. Until now, those spots mostly went to broad match and Google's automated campaigns like Performance Max and AI Max. Google's example of a qualifying search is “pool vacuum cleaners.” Longer, exploratory questions still won't trigger these ads on exact or phrase match." },
      { p: true, text: "There's no separate switch. You can't target or exclude the AI placements on their own, the results are folded into your normal reports, and billing follows the regular auction. For now it's English only, in the U.S. and 11 other markets." },
      { p: true, text: "If you run a tight Google Ads account built on exact match, you may start appearing inside AI answers without touching anything. Check your search terms report this month and tidy up your negative keywords, which still apply. Make sure the landing page matches the ad. The person clicking just read an AI summary and wants the answer fast." },
      { h2: true, text: "Google Pulls Its Best Veo Models From Flow" },
      { p: true, text: "On December 5, Google retired Veo 3.1 Fast, Veo 3.1 Quality, and Omni Flash 1.1 from Flow, its AI filmmaking app. What's left is Veo 3.1 Lite, listed at 720p with 4, 6, or 8 second clips and no extending, plus Omni Flash 1.2, which can run up to 15 seconds on paid plans. Google's help page gives the date but no reason." },
      { p: true, text: "Costs shift too. Based on Google's credit pricing as tracked by Flow guides, a 10-second 720p clip on Omni Flash 1.2 costs 30 credits. A Veo 3.1 Fast clip used to cost 20." },
      { p: true, text: "AI video tools change under your feet. A model you built a look around can disappear in a month, and its replacement won't match it shot for shot. If you're paying for AI video, ask your producer what happens when a model is retired halfway through a project. Keep your finished files downloaded, not just sitting in someone's app." },
      { h2: true, text: "A Fully AI-Made Feature Opens in L.A., and the Academy Says It Isn't Animation" },
      { p: true, text: "Gods Don't Give Gifts, directed by Zack London (known online as Gossip Goblin) and produced by Fable Studios, premiered in Los Angeles on December 4. The images are AI-generated, while the voices and music are human. Its L.A. run continues through December 10, with screenings planned in San Francisco and New York and a wider release set for January 22. Reports put the crew at about 31 people." },
      { p: true, text: "The Academy's animation branch ruled the film ineligible for Best Animated Feature, citing rules that treat animation as a human craft. The filmmakers say they'll appeal, and producer Edward Saatchi says they also submitted it in other categories, including director and sound." },
      { p: true, text: "Notice the crew size. The most AI-heavy feature yet still needed dozens of people and, by the reporting, thousands of prompts and a lot of human judgment. The bigger story for brands is labeling. “Made with AI” is becoming a category that people and institutions sort by, and the Academy just drew its line. Your customers and platforms will draw theirs, so be ready to say plainly which parts of your work people made." },
      { h2: true, text: "YouTube Stops Paying Subscription Royalties on Fully AI Songs" },
      { p: true, text: "YouTube announced on December 4 that fully AI-generated music no longer shares in the royalty pool paid from YouTube Premium and YouTube Music subscriptions. Those tracks can still earn from ads. YouTube is also recommending fewer low-quality AI songs, labeling tracks where AI played a significant role, and adding a tool that spots AI copies of a participating artist's singing voice. It isn't banning AI music. The move follows Tidal's plan, which we covered last week, to start removing fully AI-made songs on December 9." },
      { p: true, text: "That's two major platforms in two weeks putting fully AI music in a lower tier. If the track under your brand video came out of a music generator, you can still use it where your license allows. Just don't assume every platform will treat it like human-made music, and keep a record of where each track came from." },
      { h2: true, text: "The Takeaway" },
      { p: true, text: "The two big studies this week agree that AI pays when a business changes how it works and stalls when it only adds a subscription. Meanwhile Google, YouTube, and the Academy all spent the week sorting AI work into its own bins, and Google showed how fast a favorite tool can vanish. For a small brand, that means building a process you control instead of leaning on one model, and being straight with customers about what people made." },
      { p: true, text: "Trying to figure out where AI video belongs in your 2027 marketing, and where it doesn't? That's the work we do with small businesses and brands at Arperture. Book a free discovery call and we'll talk it through." },
      { p: true, text: "Sources: Fortune, reporting on the JPMorganChase Institute (small business AI revenue); S&P Global, via TNGlobal (AI investment survey); Search Engine Roundtable and PPC Land (Google ads in AI answers); Google's Flow help pages, via Flowith and Nereo (Veo retirements); TLDR Daily News, VP Land, and AI Weekly (Gods Don't Give Gifts); Axios and Dexerto (YouTube AI music)." },
    ],
  },
  {
    id: "blog-10", slug: "ai-video-news-black-friday-ai-shoppers-meta-muse-walmart-tidal-ai-music",
    date: "Dec 2026", datePublished: "2026-12-01", readTime: "6 min read", category: "AI News",
    title: "AI Video This Week: Chatbot Shoppers Convert Better, Muse Shops Walmart, and Tidal Purges AI Songs",
    excerpt: "Shoppers who came from AI chatbots converted 68% better on Black Friday, Meta’s Muse started shopping Walmart, and Tidal began deleting fully AI-made songs. What it means for your business.",
    metaDescription: "AI news this week: chatbot shoppers converted 68% better on Black Friday, Meta’s Muse shops Walmart, and Tidal deletes AI songs. What it means for brands.",
    coverSrc: "/assets/blog-10.jpg",
    faqs: [
      { q: "How much better did AI-referred shoppers convert on Black Friday 2026?", a: "According to Adobe Analytics data released November 28, 2026, visits to U.S. retail sites from AI sources, meaning chatbots and AI browsers, converted 68% better than other traffic on Black Friday (November 27), up from 38% in 2025. AI-referred traffic doubled year over year, and those visits brought in 126% more revenue per visit. Total U.S. online spending on Black Friday was $13.1 billion, up 11.1%." },
      { q: "Can Meta’s Muse AI agent shop at Walmart?", a: "Yes. Since November 24, 2026, shoppers can ask Muse, Meta’s AI shopping agent, to find Walmart products and Black Friday deals, build a cart, and check out inside the chat at Walmart.com prices. Buyers sign in to their Walmart account, set up an Agent Profile with a spending limit, and pay with a card saved to that account. The connection runs through Walmart’s Agent Gateway." },
      { q: "Is Tidal removing AI-generated music?", a: "Yes. Tidal announced on November 24, 2026 that starting December 9 it will remove songs generated entirely with AI and reject new fully AI-made uploads from distributors. Songs made with AI assistance are still allowed. Tidal says about 27 million fully AI-generated tracks, 6.3% of its catalog, are on the service, and 96% of them have never been streamed." },
    ],
    body: [
      { p: true, text: "Black Friday gave us the first hard numbers on shoppers who arrive from AI chatbots, and they turned out to be very good customers. Meta's Muse agent picked up its biggest retail partner yet, small businesses had a solid Saturday, Google warned of another search shake-up, a new video model joined the 30-second club, and a music streamer started deleting AI songs by the million. Here's what happened, and what it means if your business makes or buys video." },
      { h2: true, text: "Shoppers Who Came From AI Chatbots Bought More on Black Friday" },
      { p: true, text: "Adobe released its Black Friday numbers on November 28. U.S. shoppers spent $13.1 billion online, up 11.1% from last year and a little above Adobe's own forecast. Traffic to retail sites from AI sources, meaning clicks from chatbots and AI browsers, doubled compared with Black Friday 2025." },
      { p: true, text: "The more useful number is what those visitors did once they landed. Adobe says AI-referred visits converted 68% better than other traffic, up from 38% a year ago, and brought in 126% more revenue per visit. Two caveats. Adobe doesn't say what share of total visits came from AI, so the channel is still small. And this is Adobe's data from the retail sites it tracks, not a census of every store." },
      { p: true, text: "It makes sense when you think about how people use these tools. Someone who asks a chatbot “what's the best gift for a home cook under $50” has already done the research by the time they click. If an assistant can't tell what you sell, what it costs, and who it's for, you're invisible to the warmest shoppers online. Give your product pages a fresh look this month, with clear names, prices, and plain descriptions." },
      { h2: true, text: "Meta's Muse Can Now Shop Walmart, and Amazon Is Talking" },
      { p: true, text: "On November 24, Walmart opened its Black Friday deals to Muse, Meta's AI shopping agent. A shopper asks Muse for something, like a TV under $500, and Muse passes the request to Walmart, which sends back matching products. The buyer links a Walmart account, sets a spending limit, and checks out inside the chat at Walmart.com prices. The same day, Meta put Muse inside Instagram direct messages in the U.S., Canada, Mexico, Japan, and Singapore." },
      { p: true, text: "A day later, The Decoder, citing Fortune, reported that Amazon and Meta are discussing an end to the block Amazon put on Muse in September. The reported sticking points are ad revenue and who controls the search results. Nothing has been announced." },
      { p: true, text: "We wrote about getting ready for Muse back in October, and this week shows where it's heading. Big retailers are wiring their stores straight into AI agents, and the real fight is over who keeps the ad money. None of these announcements explain how independent brands get listed. The piece you control today is Instagram, where Muse now works from the posts people send it. Posts that clearly show the product, the price, and where to buy it give the agent something to work with." },
      { h2: true, text: "Small Business Saturday Sales Grew 11%" },
      { p: true, text: "Klaviyo, the email and text marketing platform, said on November 29 that Small Business Saturday sales for brands on its platform rose 11% from last year. Repeat buyers grew faster than new ones, 14.5% against 9%. Season to date, from November 1 through 28, sales were up 12.7%." },
      { p: true, text: "Klaviyo also said more than 50,000 brands, about a quarter of its active ones, used its AI campaign builder early in the holiday stretch, and roughly 70% of those campaigns went out within a day of being created. That's a company reporting on its own product, so read the adoption numbers as part sales pitch." },
      { p: true, text: "Pay attention to the repeat-buyer figure. This season leaned on people who already knew the brand. AI can draft the email in an hour, but the relationship is what gets it opened. If you're planning January, start with the customers you already have and give them something worth watching along with the offer." },
      { h2: true, text: "Google Warns of a December Search Update as AI Overview Links Slide" },
      { p: true, text: "On November 24, Google said a core update is coming in December, aimed at complex searches and personalization. It gave no start date. Google tied the early warning to a fair-ranking requirement from the UK's competition regulator, which it has to meet by December 17." },
      { p: true, text: "PPC Land's report on the news also included tracking from David Konitzny of Peec AI. He found the share of Google's AI Overviews with a link in the opening third of the answer fell from 76.8% in late September to 51.8% by November 20. That's one analyst's tracking, not Google's own numbers." },
      { p: true, text: "If search brings you leads, expect bumpy numbers in December, and don't rewrite your site over one bad week. With links sliding further down AI answers, being the source the summary actually names matters more than ranking for a blue link. Specific service pages, real prices, and clear answers to common questions are still your best bet." },
      { h2: true, text: "Another Video Model Hits 30 Seconds With Sound" },
      { p: true, text: "Sand AI launched MAGI-2 on November 24. The company says it makes up to 30 seconds of 1080p video with synced audio, including dialogue with lip-sync, sound effects, and music. It accepts up to 20 reference images, clips, and audio files per request, and it can edit existing footage. Sand AI says it will release the model openly with a technical report, but it gave no date and no pricing. All of those specs come from the company's own announcement." },
      { p: true, text: "Thirty seconds with sound is quickly becoming the baseline. ByteDance's Seedance 2.5 got there in August, and now a smaller lab is promising the same thing with open weights. That's the length of a full ad spot in a single generation." },
      { p: true, text: "A spec sheet tells you how long the clip runs. It won't tell you whether your product looks the same at second 28 as it did at second 2, and that's still where most AI video falls apart. Before you pay anyone for AI video, ask to see a test with your actual product, logo, and colors." },
      { h2: true, text: "Tidal Starts Deleting Fully AI-Generated Songs" },
      { p: true, text: "Tidal announced on November 24 that starting December 9 it will remove songs made entirely with AI and reject new uploads flagged as fully AI-made. Songs made with AI help can stay. Tidal says more than 43% of tracks uploaded in the past 90 days were AI-generated. It counts about 27 million fully AI tracks on the service, 6.3% of its catalog, and 96% of them have never been streamed." },
      { p: true, text: "Other services are splitting on this. Bandcamp banned AI music outright, Deezer plans a toggle to filter it out, and Spotify and YouTube Music label it instead." },
      { p: true, text: "This matters for brands because music sits under almost every video ad. If your videos use AI-generated tracks, know where each one came from and what license covers it. Platforms are starting to draw a line between fully machine-made work and AI-assisted work, and which side you land on may decide where your content gets to live." },
      { h2: true, text: "The Takeaway" },
      { p: true, text: "This week's numbers point the same way. AI is turning into a real path between customers and stores, from chatbots that send ready-to-buy shoppers to agents that check out for them. Meanwhile, platforms are getting tougher on content that's fully machine-made. For a small brand, that suggests a simple split: make it easy for AI to find and understand your business, and keep the work your customers actually see recognizably yours." },
      { p: true, text: "Planning what your brand's video should look like in 2027? That's exactly what we help with at Arperture. Book a free discovery call and we'll talk through where AI fits and where it doesn't." },
      { p: true, text: "Sources: Adobe, via CMSWire and The Boston Report (Black Friday data); Walmart and TechCrunch (Muse at Walmart and on Instagram); The Decoder, citing Fortune (Amazon and Meta talks); Klaviyo (Small Business Saturday); PPC Land (Google's December update and AI Overview links); Sand AI (MAGI-2); TechCrunch (Tidal)." },
    ],
  },
  {
    id: "blog-8", slug: "ai-video-news-adobe-firefly-assistant-google-ai-mode-ads-ai-ad-labels",
    date: "Nov 2026", datePublished: "2026-11-17", readTime: "7 min read", category: "AI News",
    title: "AI Video This Week: Adobe's Firefly Assistant, Google's AI Mode Ads, and AI Ad Labels Spread",
    excerpt: "Adobe put an AI assistant in charge of Firefly, Google pushed ads deeper into AI chat answers, TikTok widened its AI ad maker, and AI ad labels spread. What it means for your business.",
    metaDescription: "AI video and ad news this week: Adobe's Firefly AI Assistant, Google ads in AI Mode, new AI ad labels, and Pennsylvania's AI ad law. What it means for brands.",
    coverSrc: "/assets/blog-ai-news.jpg",
    faqs: [
      { q: "What did Adobe announce at Adobe MAX 2026?", a: "On November 10, 2026, Adobe repositioned Firefly as an all-in-one AI creative studio and introduced the Firefly AI Assistant in beta. Powered by the Adobe Creative Agent, it drafts a plan that users can review and approve before it runs, and it can reuse saved brand guidelines, colors, characters, and products. Firefly Video added story-to-shot planning, a simplified timeline, captions, and AI-generated transitions and b-roll, and Firefly offers third-party video models including Dreamina Seedance 2.5 and Kling 4.0. Adobe also released a local MCP that lets chatbots such as ChatGPT, Claude, and Gemini use features in Photoshop, Illustrator, After Effects, and Premiere. Most new features launched in beta." },
      { q: "When does Pennsylvania's AI advertising disclosure law take effect?", a: "Pennsylvania's Artificial Intelligence Deceptive Advertising Act (SB 806), signed by Governor Josh Shapiro on October 22, 2026, takes effect December 21, 2026. It requires a clear and conspicuous disclosure, shown the first time the content appears, when an ad uses AI-generated or significantly AI-modified content that creates a false consumer perception about the nature, origin, or authenticity of the goods or services. Evidently fictional content, parody and satire, and text-only content are exempt. The Attorney General or district attorneys can seek civil fines of up to $3,000." },
      { q: "Where do Google ads show visible AI labels?", a: "Google says ads bought through Google Ads and Display & Video 360 can show a visible AI label on publisher sites and apps in California, South Korea, and Vietnam starting in November 2026. That brings Google's list of labeled locations to six: the European Union, India, New York, California, South Korea, and Vietnam. Google does not add the label to third-party programmatic ads or to ads that publishers sell and traffic directly." },
    ],
    body: [
      { p: true, text: "Last week we said Adobe MAX would bring a pile of Firefly updates. It did, and the bigger story is that Adobe now wants an AI assistant running its apps for you. Google also put ads inside AI chat answers in more countries, TikTok opened its AI ad maker to more tools, and the rules for labeling AI ads got more concrete. Here's what happened, and what it means if your business buys or makes video." },
      { h2: true, text: "Adobe Turns Firefly Into an AI Studio With an Assistant at the Controls" },
      { p: true, text: "At Adobe MAX in Miami Beach on November 10, Adobe recast Firefly as an all-in-one AI creative studio. The headline feature is the Firefly AI Assistant, now in beta. You describe the job, it drafts a plan, and you can approve or edit that plan before it touches anything. You can also load your brand guidelines, colors, characters, and products once so it reuses them. Firefly Video now goes from a story outline to scenes and shots, then assembles clips on a simple timeline with captions and AI-generated transitions and b-roll." },
      { p: true, text: "The studio also runs outside models, including ByteDance's Seedance 2.5 and Kling 4.0 for video, plus models from Google, OpenAI, and ElevenLabs. Adobe released a local MCP connector that lets chatbots like ChatGPT, Claude, and Gemini use features in Photoshop, Illustrator, After Effects, and Premiere. Most of this is beta. Adobe says only a few image tools, like Relight and Retouch, are generally available today, and its announcement didn't include new pricing." },
      { p: true, text: "For a business owner, the practical change is that one subscription now reaches most of the top video models, with a brand kit the assistant can follow. That lowers the cost of a decent draft, but it doesn't make the draft good. Approving a plan still means someone has to know what a good ad looks like, and beta software is a risky bet for a hard deadline like a holiday launch." },
      { h2: true, text: "Google Puts Ads Inside AI Mode Conversations" },
      { p: true, text: "On November 9, Google said ads in AI Mode, its chat-style search, now run in 10 more English-language markets, including Canada, Australia, India, and the Philippines. Brazil, Mexico, and the UK are planned before year end. In the U.S., Google is launching multi-turn ads that can show up on follow-up questions, not just the first search. Search Engine Journal pointed out that AI Mode results are blended into normal campaign reports, so advertisers can't see what an AI Mode customer actually costs." },
      { p: true, text: "Some Google Ads accounts are testing an “Asset activity” page in beta. It serves weekly AI-written cards with advice about your headlines and images, like which ones earn more clicks or which industry searches are rising. Google hadn't announced it when the trade press spotted it. The page warns that its AI may be inaccurate." },
      { p: true, text: "If you advertise on Google, your ads are already competing inside chat answers, whether you planned for it or not. You can't isolate AI Mode results, so watch your overall cost per lead closely for the next few months. Test the AI creative tips before you act on them, since Google itself calls asset-level numbers directional." },
      { h2: true, text: "AI Ad Labels Are Spreading, One Market at a Time" },
      { p: true, text: "On November 12, Google told publishers that ads bought through Google Ads and Display & Video 360 can carry a visible AI label when they run on sites and apps in California, South Korea, and Vietnam, starting this month. That brings Google's list of labeled locations to six, alongside the EU, India, and New York. California's new law on synthetic performers, which requires disclosure when an ad prominently features an AI-made person, takes effect January 1, 2027." },
      { p: true, text: "Pennsylvania's AI advertising law takes effect sooner, on December 21. Governor Shapiro signed it in October, and law firms spent this week picking it apart. It requires a clear, conspicuous AI disclosure, shown the first time the content appears, when AI-made or AI-altered content creates a false impression about what a product is, where it came from, or whether it's real. Parody, obvious fiction, and text-only content are exempt, and fines run up to $3,000. The bill's sponsor offered a handy example: an AI burger that looks bigger than the real one likely needs a label, while an AI skyline in the background likely doesn't. Nobody is sure yet whether “advertiser” means the business running the ad or the company that made it." },
      { p: true, text: "A good working rule is to use AI to set the scene and leave the product alone. If an AI shot makes your food, room, or results look better than what a customer will actually get, fix the shot or label it. And since the law may treat you as the advertiser, ask whoever makes your video to flag any shot that alters the product itself." },
      { h2: true, text: "TikTok Opens Its AI Video Ad Maker to More Tools" },
      { p: true, text: "TikTok's Symphony ad tools got ByteDance's Seedance 2.5 model back in August, which doubled AI clip length to 30 seconds and raised the reference limit to 50 images, videos, or audio files. This week's news, reported November 9 by Social Media Today, is about reach. An updated Symphony API lets advertisers generate Symphony content inside their own creative software, and advertisers outside North America can now buy BytePlus tokens to use Seedance models through Symphony, which leaves out U.S. and Canadian advertisers. TikTok says it blocks uploads of real faces, labels AI content for viewers, and adds invisible watermarks and Content Credentials." },
      { p: true, text: "The fine print still says select advertisers in select markets, and TikTok hasn't published pricing or performance data for these tools. If TikTok is one of your channels, those labels and watermarks mean viewers will often know a clip is AI. So plan creative that still works when people know, built on a real product and a clear offer." },
      { h2: true, text: "Most Small Businesses Use AI. Few Use It Deeply" },
      { p: true, text: "Gusto's 2026 State of Small Business report, covered November 12, surveyed 1,731 owners of businesses with 24 or fewer employees. Two-thirds use AI tools, but only 15% use them regularly across several functions, and just 5% have built AI into every part of the business they can. About 60% of AI users said they're comfortable letting AI draft marketing content with limited oversight. Gusto sells payroll software, so this is a vendor survey, though a large one." },
      { p: true, text: "A PYMNTS Intelligence study of 533 small and mid-size businesses, covered November 13, found that 60% of AI users get more work done without adding staff. It also found that 23% gained customers who specifically wanted a person doing the work, and 14% picked up work fixing AI-generated output." },
      { p: true, text: "Those two surveys point at the same risk. Letting AI draft your marketing with little review is how a brand ends up with an off-model product, strange hands, or a claim nobody approved, right as platforms and states start asking who's responsible. Use AI for speed, then put a person with taste between the draft and the customer." },
      { h2: true, text: "The Takeaway" },
      { p: true, text: "The tools took another real step this week. Adobe now offers most of the leading video models in one place, with an assistant to run them, and Google and TikTok keep automating more of the ad itself. The rules moved too, with labels spreading and Pennsylvania's law arriving next month. For a small business, the upside is cheaper, faster video. What's left for you is judgment about what's worth making, keeping the product honest, and checking what actually ships." },
      { p: true, text: "Planning a new-year campaign and not sure how much of it AI should make? That's exactly what we help with at Arperture. Book a free discovery call and we'll talk it through." },
      { p: true, text: "Sources: Adobe, TechCrunch, and No Film School (Adobe MAX); Search Engine Journal (Google AI Mode ads and Asset activity); PPC Land (Google AI labels and California's synthetic performer law); WESA/WHYY, Morgan Lewis, and Ballard Spahr's Consumer Finance Monitor (Pennsylvania AI advertising law); TikTok for Business, Social Media Today, and PPC Land (TikTok Symphony); CPA Practice Advisor (Gusto survey); PYMNTS (PYMNTS Intelligence study)." },
    ],
  },
  {
    id: "blog-7", slug: "ai-video-news-disney-adobe-meta-ai-ad-terms",
    date: "Nov 2026", datePublished: "2026-11-10", readTime: "7 min read", category: "AI News",
    title: "AI Video This Week: Disney Picks Adobe, Video Prices Fall, and Meta Hands You the Risk",
    excerpt: "Disney signed an AI partner, Paramount's CEO promised cheaper production, video models fought on price, and Meta rewrote who pays for its AI ad mistakes. What it means for your business.",
    metaDescription: "This week in AI video and ads: Disney picks Adobe, AI video gets cheaper, and Meta makes advertisers liable for its AI ad edits. What it means for small brands.",
    coverSrc: "/assets/blog-ai-news.jpg",
    faqs: [
      { q: "What is the Adobe and Disney AI deal?", a: "Announced on November 9, 2026, it is a multi-year deal that makes Adobe the Walt Disney Company's “Official AI Innovation Partner.” Adobe will build custom Firefly Foundry AI models trained on Disney's own characters, settings, and styles, and provide engineering and research support for Walt Disney Studios' StudioLAB, ESPN, and Disney's parks and cruise line." },
      { q: "Are advertisers responsible for changes Meta's AI makes to their ads?", a: "Under Meta's updated Commercial Terms, scheduled to take effect November 20, 2026, businesses are solely responsible for content created or changed by Meta's AI features, including Advantage+ creative enhancements that Meta turns on itself. Earlier terms tied that responsibility to the advertiser choosing to use the tools. Meta says advertisers can turn off individual Advantage+ features in Ads Manager at any time." },
      { q: "How many small businesses use AI in 2026?", a: "It depends on the source. U.S. Census Bureau survey data put AI use among employer businesses at roughly 17% to 20% between December 2025 and May 2026, while private surveys often report two-thirds or more. In Bluehost's 2026 survey of 350 U.S. owners, 78% said AI saves them time every week, but 43% of AI users reported no change in revenue." },
    ],
    body: [
      { p: true, text: "Most weeks, AI video news is a stream of model launches and demo reels. This week the money and the paperwork showed up. Disney picked an AI partner, Paramount's new CEO told investors AI will make movies cheaper, two video startups fought on price, and Meta rewrote who's on the hook when its AI edits your ads. Here's what happened, and what it means if your business buys or makes video." },
      { h2: true, text: "Disney Names Adobe Its Official AI Partner" },
      { p: true, text: "On Monday, Adobe and Disney announced a multi-year deal that makes Adobe Disney's “Official AI Innovation Partner.” Adobe will build custom Firefly Foundry models trained on Disney's characters, settings, and styles, and put engineers on Disney's studio prototyping group and ESPN. The news landed the day before Adobe MAX opens in Miami Beach, which runs November 10 to 12, so expect a pile of Firefly and Premiere updates this week." },
      { p: true, text: "This is Disney's second try. It licensed more than 200 characters to OpenAI's Sora app last December, then had to unwind the deal when OpenAI shut Sora down in March. This time it went with a company that sells its models on being trained on licensed material." },
      { p: true, text: "For a small brand, the lesson is about due diligence. Big companies now pick AI tools based on training data and legal cover as much as on how good the output looks. If you're running AI video in an ad, ask whoever makes it which models they use and what the commercial terms say. It takes two minutes and can save you a takedown notice later." },
      { h2: true, text: "Paramount's CEO Compares AI to the Arrival of CGI" },
      { p: true, text: "David Ellison used his first earnings call as head of the combined Paramount and Warner Bros. on November 9 to pitch the studios as technology companies. He said he expects AI to help them make content faster and for less money, compared it to what CGI did for film, and argued that owning big franchises protects the studio from the flood of AI content." },
      { p: true, text: "Filmmakers outside the studio system are already testing the idea. Fable's AI feature Gods Don't Give Gifts is set to open in theaters December 4, and French director Bruno Dumont has finished The End, a feature made entirely with generative AI. The pushback is organized, too. On November 3, more than 250,000 entertainment workers, including SAG-AFTRA and both Writers Guilds, filed briefs backing The New York Times in its copyright case against OpenAI and Microsoft." },
      { p: true, text: "When a studio boss talks about cheaper production, those savings roll downhill. A polished 30-second spot costs a fraction of what it did two years ago, so a local business can now afford video that used to be agency-only. Your competitors can afford it too. That shifts the edge from budget to the quality of the idea." },
      { h2: true, text: "The AI Video Price War Heats Up" },
      { p: true, text: "Chinese video startup Sand.ai raised $200 million on November 5, which made it a unicorn and brought its 2026 total to $300 million. It says the full version of its MAGI-2 model is coming soon. A day later, creator platform Wizstar launched Wizshot 1.0, its first in-house model, and claimed it costs 72% less to generate with than ByteDance's Seedance 2.0. That number comes from Wizstar's own press release, so treat it as a pitch until someone tests it independently. Both follow Kling 4.0, which rolled out globally in October with 30-second clips and editing built into one model." },
      { p: true, text: "More competition means cheaper clips and faster upgrades. It also means the best model today may be third-best by spring. If someone makes video for you, they should be comparing tools shot by shot instead of riding one subscription, and you shouldn't sign anything that locks you into a single platform." },
      { h2: true, text: "Meta Says Its AI Ad Edits Are Your Responsibility" },
      { p: true, text: "Meta's updated Commercial Terms, now scheduled to take effect November 20, add a new section on AI features. It says those features may make mistakes and puts all the risk for what they produce on the business running the ad, including Advantage+ creative enhancements Meta can switch on for you. Under the old wording, advertisers carried that risk only when they chose to use the tools. Meta already pushed the date back once, from October 30, and a UK competition review could move it again." },
      { p: true, text: "Advertisers have already been burned. Adweek reported that Bookshop.org found an AI-generated illustration added to one of its human-made ads after an automatic account update opted it into a feature. An agency told the outlet it had pulled live ads to strip out translations and AI-made images nobody asked for." },
      { p: true, text: "If you run Facebook or Instagram ads, open Ads Manager before November 20 and check which Advantage+ creative enhancements are on for each ad. Meta says you can turn them off one at a time. Then pull a few live ads and compare them with what you approved. Black Friday is a week after the deadline, which is a bad week to discover your ad has a surprise in it." },
      { h2: true, text: "AI Political Ads Set a Spending Record, Mostly Unlabeled" },
      { p: true, text: "Last Tuesday's midterms followed record spending on AI-made political ads. The Wesleyan Media Project counted more than $187 million spent on nearly 300 ads generated or enhanced with AI, and CNBC found several running online with no disclosure. There's still no federal law requiring labels on AI political ads, though a bipartisan Senate bill would ban knowingly spreading deceptive AI video or audio of federal candidates. Wesleyan's co-director said campaigns held back partly because of reputational risk." },
      { p: true, text: "Your business isn't running for office, but the trust math works the same way. Google already lets advertisers flag AI-made creative and shows that in its ad transparency panel, and on-ad labels are required in places like New York State and the EU. A simple house rule helps: use AI to make your real product look its best, and never to show something that didn't happen, like a customer who doesn't exist." },
      { h2: true, text: "Small Businesses Save Time With AI. Revenue Is a Different Story" },
      { p: true, text: "Several new data points this week landed in the same place. In Bluehost's 2026 survey of 350 U.S. owners, 78% said AI saves them time every week, yet 43% of the owners using AI have seen no change in revenue. Census Bureau data puts AI use among employer firms at roughly 17% to 20%, far below the two-thirds that private surveys tend to report, and a Forbes analysis described small business adoption as wide but shallow. Meanwhile, Constant Contact found 68.2% of small businesses plan to use AI this holiday season." },
      { p: true, text: "Hours saved only pay off when they go toward work that brings in customers. Answering email faster is nice. Spending those hours on a sharp video ad in front of the right audience is how saved time turns into revenue." },
      { h2: true, text: "The Takeaway" },
      { p: true, text: "Put the week together and the pattern is clear enough. AI video keeps getting cheaper and better on a monthly clock, and the big players are now working out the unglamorous parts — licenses, contracts, labels, and who pays when something goes wrong. For a small business that's mostly good news, because the tools are affordable and the rules are getting clearer. What's left is the work AI can't do for you: a clear idea, honest creative, and a person checking what actually goes out the door." },
      { p: true, text: "Planning video for the holidays or the new year and not sure where AI fits? That's what we do at Arperture. Book a free discovery call below and we'll talk it through." },
      { p: true, text: "Sources: The Next Web and Creative Bloq (Adobe and Disney); Mezha and Soapland TV (Paramount earnings call); Further & Better (Fable, Bruno Dumont); TrueRealTV (entertainment worker amicus briefs); TechNode (Sand.ai); Wizstar via PR Newswire (Wizshot 1.0); Adweek, The Keyword, and PPC Land (Meta Commercial Terms); CNBC and the Wesleyan Media Project via AP affiliates (AI political ads); Fortune, TokenPost, and Forbes (small business AI data)." },
    ],
  },
  {
    id: "blog-6", slug: "meta-muse-ai-agent-small-business",
    date: "Oct 2026", datePublished: "2026-10-13", readTime: "9 min read", category: "AI for Business",
    title: "Meta's Muse Is Shopping for Your Customers. Here's How to Get Ready (and Put It to Work for You)",
    excerpt: "Meta's Muse is a new kind of customer and a new kind of assistant. How to get your business ready, and five setups to put it to work.",
    metaDescription: "Meta's Muse AI agent shops, books, and buys for your customers. How to get your small business ready, plus five practical ways to put Muse to work for you.",
    coverSrc: "/assets/blog-6.jpg",
    faqs: [
      { q: "What is Meta Muse?", a: "Muse is a personal AI assistant from Meta, launched in September 2026 for adults in the U.S. and Canada. It connects to your email, calendar, and payment details and carries out tasks like booking appointments, filling out forms, and making purchases. There's a free version, which covers most everyday tasks, plus paid plans at about $20 and $100 a month, and Meta says it asks for approval before sending, posting, or spending anything." },
      { q: "Can Meta Muse buy from my Shopify store?", a: "Yes, by default for eligible stores. Shopify partnered with Meta so Muse can check out through Shop Pay, and those orders appear in your store like normal sales. You can change this in your Shopify admin under Sales channels, then Agentic, where you can turn off Meta's catalog access or direct checkout. Amazon, by contrast, has blocked Muse." },
      { q: "How can a small business use Meta Muse?", a: "Muse can connect to about 15 business tools, including Shopify, QuickBooks, Stripe, Canva, and Meta ad accounts. Practical first uses include a weekly calendar and inbox briefing, a list of bills and unpaid invoices, a weekly sales summary, and draft social posts. Start with read-only access and tell Muse clearly what it is not allowed to do." },
    ],
    body: [
      { p: true, text: "Last month, Meta released an app called Muse, and millions of regular people downloaded it. Muse isn't a chatbot you ask questions. It's an assistant that does things for you. It can send emails, book a table, fill out forms, compare prices, and buy things. Within a few weeks it was one of the most downloaded free apps in the country." },
      { p: true, text: "That means two things for a small business owner. First, some of your customers are about to show up at your website, your booking page, or even your phone line with an AI doing the work for them. Second, the same tool can take a pile of boring office work off your plate. Here's the thirty-second version, then the detail." },
      { h2: true, text: "The Thirty-Second Version" },
      { p: true, text: "Muse is Meta's personal AI assistant. It connects to a person's email, calendar, and payment info, then carries out tasks for them. Meta says it always asks for approval before it sends, posts, or spends anything. For your business, that cuts both ways. On the customer side, AI assistants are becoming a new kind of shopper, and the businesses that are easy for them to understand will get the sale. On the owner side, Muse can now plug into tools like Shopify, QuickBooks, Stripe, and Canva, so you can hand it routine jobs like weekly sales summaries and invoice reminders. The rule of thumb: make your business easy for AI to read, and start your own use of Muse with “look, don't touch” tasks." },
      { h2: true, text: "What Muse Actually Is" },
      { p: true, text: "Think of Muse as a personal assistant that lives in an app, on the web, and inside WhatsApp. You tell it what you want in plain English — like “find me a dentist near my office who's open Saturday and book a cleaning” — and it works through the steps on its own. It can keep working after you close the app, and it can run the same task on a schedule, like every Monday morning." },
      { p: true, text: "There's a free version, plus paid plans at about $20 and $100 a month that let it do more. When it buys something, it pays with a one-time card number through Stripe's Link service, so your real card number isn't handed to the store. It's available to adults in the U.S. and Canada." },
      { p: true, text: "My take after using it: the free version of Muse can handle most of the everyday tasks you'd want an AI assistant to do. I'd only recommend the paid plans for power users, or for people working on big automation or coding projects. Even in those cases, I'd still point you to OpenAI's Codex or Claude Code, which are built for that kind of heavy lifting." },
      { p: true, text: "Worth knowing: Muse wants a lot of access. To be useful, it needs to read your email and calendar, and that's a real privacy trade-off. Meta makes most of its money from advertising, and plenty of people are cautious about giving it a view into their inbox. That caution is reasonable. We'll come back to ground rules at the end." },
      { h2: true, text: "Your Next Customer Might Be An AI" },
      { p: true, text: "Here's the part most owners haven't heard yet. A security company called Cequence looked at traffic on its clients' websites and found Muse visiting more than half of them within two weeks of launch. In most cases, Muse didn't announce itself as an AI. To the website, it looked like a normal person using a web browser." },
      { p: true, text: "Muse can also place phone calls to U.S. businesses, which means the next “customer” asking about your Saturday hours could be software calling on someone's behalf." },
      { p: true, text: "This isn't a reason to panic. Most of the time, that AI is working for a real customer who wants to buy something from you. The question is whether your business is easy for it to work with. An AI assistant can't guess at prices that aren't listed, and it can't book an appointment through a “call us to schedule” message. If it can't find what it needs on your site, it moves on to a competitor whose site makes it easy." },
      { h2: true, text: "Amazon Said No. Shopify Said Yes." },
      { p: true, text: "The two biggest names in online shopping went in opposite directions on Muse, and the split shows the choice every business now has to make." },
      { p: true, text: "Amazon blocked Muse from its store. Its reasons: it never gave Muse permission to log into customer accounts or make purchases, and Muse wasn't identifying itself as an AI. Shoppers who send Muse to Amazon now hit a pop-up instead." },
      { p: true, text: "Shopify did the opposite. It partnered with Meta so Muse can browse Shopify stores and check out through Shop Pay. The order shows up in the store's system like any other sale. If you sell on Shopify, this is likely already turned on for your store by default. You can find the settings in your Shopify admin under Sales channels, then Agentic. There you can choose whether Meta can see your product catalog and whether shoppers can check out directly through Meta. Turn off direct checkout and your products can still show up, but buyers get sent to your own site to pay." },
      { p: true, text: "Worth knowing: when an AI buys from you, you still own the customer experience. Shipping, returns, and customer service are still your job. If an AI orders the wrong size because your product page was vague, you'll be the one handling the return." },
      { img: true, src: "/assets/blog-6-ai-shopper.jpg", text: "Infographic: two ways to answer an AI shopper. Amazon blocked Muse because it had no permission to log in or buy and didn't identify itself as AI. Shopify is open, with checkout through Shop Pay on by default, changeable in Sales channels > Agentic. Either can be right — decide on purpose." },
      { h2: true, text: "Five Ways To Get Your Business Ready This Month" },
      { p: true, text: "None of this needs a big budget. It's mostly about making your information clear and complete, which also happens to help your Google search results." },
      { p: true, text: "Put your real information on your website. Prices (or at least starting prices), hours, service area, what's included and what isn't. An AI can only work with what it can read." },
      { p: true, text: "Let people book and buy online. If your only option is “call to schedule,” AI assistants, and a lot of younger customers, will skip you. A simple online booking link fixes this." },
      { p: true, text: "Check your Shopify settings. If you sell on Shopify, go to Sales channels, then Agentic, and decide on purpose whether you want Muse checking out in your store. Either answer can be right. Just don't leave it to a default you never looked at." },
      { p: true, text: "Brief whoever answers your phone. Some calls will come from an AI. Have a simple rule: give out public info like hours and prices freely, but never share account details, take payments, or make changes without confirming the real customer." },
      { p: true, text: "Watch your logins. Cequence found that Muse could complete the security codes that banks text to their customers. If customers have accounts on your site, a successful login no longer proves a human is at the keyboard. Ask your web person whether your site flags unusual activity." },
      { h2: true, text: "Putting Muse To Work For You" },
      { p: true, text: "Now for the other side. In late September, Meta added business features to Muse. It can now connect to about 15 business tools, including Shopify, QuickBooks, Stripe, Klaviyo, Canva, and Slack, plus your Facebook Page, Instagram business account, and Meta ad account. Meta says nothing gets published, sent, or spent without your approval." },
      { p: true, text: "The way you “build” something in Muse is by describing it, step by step, the way you'd brief a new assistant. A good request covers four things: what to look at, what to produce, when to do it, and what it's not allowed to do. Here are five setups worth trying, starting with the safest." },
      { p: true, text: "The Monday morning briefing. Connect your calendar and email (read-only is fine to start). Then tell Muse: “Every Monday at 7 a.m., send me a short summary of this week's appointments, any emails from customers I haven't answered, and anything with a deadline this week. Don't reply to or move anything.” This is a great first task because Muse only reads and reports." },
      { p: true, text: "The bills and invoices check. With email connected: “On the 1st and 15th of each month, go through my inbox and list any bills due in the next two weeks with the amount and due date. Also list any invoices I sent that haven't been paid. Don't pay anything or send any reminders.” Once you trust the list, you can let it draft polite reminder emails for you to approve one by one." },
      { p: true, text: "The weekly sales snapshot. Connect Shopify, Stripe, or QuickBooks. “Every Friday at 4 p.m., tell me this week's total sales, how they compare to last week, my top five products, and any expense that looks unusual compared to the past three months.” In five minutes you get the kind of summary a bookkeeper might send." },
      { p: true, text: "The ad check-up. Connect your Meta ad account. “Every Wednesday, tell me which of my ads got the most clicks per dollar and which ones are wasting money. Suggest changes, but don't change budgets or pause anything.” Meta hasn't said exactly how much control Muse has over ad accounts, so keep it in “suggest only” mode." },
      { p: true, text: "The social post drafter. Connect Canva and your Instagram or Facebook Page. “Each Monday, draft three posts for this week based on our newest products and any upcoming holidays. Use our brand colors in Canva. Save them as drafts for my approval and don't publish anything.” You still choose what goes live, but the blank-page problem is gone." },
      { p: true, text: "Notice the pattern. Every setup says what Muse can't do. That one sentence is the most important part of the request." },
      { img: true, src: "/assets/blog-6-brief-muse.jpg", text: "Infographic: how to brief Muse in four parts — what to look at (calendar, inbox, Shopify), what to produce (a short summary), when (every Monday, 7 a.m.), and what it must never do (reply, pay, post, or change anything). Start read-only and approve everything that leaves the building." },
      { h2: true, text: "Ground Rules Before You Connect Anything" },
      { p: true, text: "Start read-only. Most connections let you choose between “can read” and “can make changes.” Give Muse read access first and only upgrade once it's earned your trust." },
      { p: true, text: "Keep business and personal separate. If you can, connect a business email and business accounts instead of mixing in your personal life." },
      { p: true, text: "Keep a human on anything that leaves the building. Customer emails, social posts, payments, and ad spending should always wait for your OK. Muse is built to ask for approval on those. Leave that setting alone." },
      { p: true, text: "Check the activity log weekly. Muse keeps a record of what it did and what it plans to do. Five minutes of skimming tells you whether it's doing what you asked." },
      { p: true, text: "And be honest with yourself about privacy. If the idea of Meta reading your business inbox makes you uneasy, you don't have to use Muse to benefit from this shift. The “get ready” steps above help no matter which AI your customers use, and Muse isn't the only assistant heading in this direction." },
      { h2: true, text: "The Bottom Line" },
      { p: true, text: "Muse is the first AI assistant that regular consumers have adopted in big numbers, and it won't be the last. The businesses that do well with it won't be the ones with the fanciest tech. They'll be the ones that are easy to understand: clear prices, simple booking, honest product pages. Get those right and you're ready for whatever assistant your customers use next. Then, if it fits, let Muse take the Monday paperwork off your desk." },
      { p: true, text: "Not sure whether your website is ready for AI shoppers, or which of these Muse setups makes sense for your business? That's what we do at Arperture. Book a free 30-minute call below and we'll walk through it with you." },
    ],
  },
  {
    id: "blog-5", slug: "claude-vs-chatgpt-vs-gemini-for-small-business",
    date: "Jul 2026", datePublished: "2026-07-09", readTime: "7 min read", category: "AI for Business",
    title: "Claude vs. ChatGPT vs. Gemini: A Plain-English Guide for Small Business Owners",
    excerpt: "All three cost the same $20 a month, so price can't decide for you. How to pick by what each tool is actually good at.",
    metaDescription: "Claude vs. ChatGPT vs. Gemini for small businesses in 2026: what each AI assistant does best, how they differ, and a simple four-step way to pick one.",
    coverSrc: "/assets/blog-5.jpg",
    faqs: [
      { q: "Which AI tool is best for a small business in 2026?", a: "There's no single winner — Claude, ChatGPT, and Gemini all cost about $20/month and all handle everyday writing, summarizing, and research well. Pick by your highest-volume task: ChatGPT for one broad all-rounder across a mixed team, Claude for writing quality and long-document analysis, and Gemini if your business runs on Google Workspace or needs images and video." },
      { q: "Can ChatGPT still generate video?", a: "No. OpenAI retired its video generator, Sora, in April 2026, so ChatGPT no longer creates video on its own — it still generates strong images. For AI video, Google's Gemini is now the mainstream option, with its Veo model producing short clips with synchronized audio, plugged directly into YouTube Shorts." },
      { q: "Should a small business pay for more than one AI assistant?", a: "Usually not at first. Too many tools create confusion and unused subscriptions. Test the free tiers on real work for two weeks, pay for the one that wins, and only add a second tool if it has a clearly different job — for example, one subscription for writing plus a free tier covering visuals." },
    ],
    body: [
      { p: true, text: "If you run a small business and you've been putting off the “which AI should I actually use” decision, here's the good news: in 2026 there's no wrong answer. Claude, ChatGPT, and Gemini are all genuinely useful, and all three cost the same $20/month for their standard paid plans (each also has a free tier worth trying first). The price is identical, so you get to choose based on what the tool is good at — not what it costs." },
      { p: true, text: "The bad news is that “they're all good” is exactly why the choice feels confusing. So let's cut through it. Here's the thirty-second version, then the detail." },
      { h2: true, text: "The Thirty-Second Version" },
      { p: true, text: "ChatGPT is the breadth play — the flexible all-rounder that does a little of everything competently, and the safest first tool if you want one assistant for the whole team. Claude is the depth play — the best at writing that doesn't sound like a robot wrote it, at reading long documents, and at anything that needs careful, precise output. Gemini is the ecosystem play — if your business already lives in Gmail, Google Docs, Sheets, and Drive, Gemini is baked right into the apps you use all day, and it's also the clear leader for images and video." },
      { p: true, text: "If you take nothing else away: pick the tool that touches your highest-volume task. Whatever you do most, choose the AI that's best at that." },
      { img: true, src: "/assets/blog-5-comparison.jpg", text: "Infographic: ChatGPT is breadth (a little of everything for the whole team), Claude is depth (the best writing and long-document analysis), Gemini is ecosystem (built into Gmail, Docs & Sheets and the leader in images and video). Pick the tool that touches your highest-volume task." },
      { h2: true, text: "First, What They All Have In Common" },
      { p: true, text: "Before the differences, it's worth saying how similar these tools really are. All three can write emails, summarize a report, brainstorm ideas, answer research questions, draft social posts, clean up a spreadsheet, and explain something complicated in plain language. For the everyday “help me write this / help me understand that” work that makes up most of a business owner's AI use, any of the three will serve you well." },
      { p: true, text: "They're also structurally the same: a chat window you can use in a browser, mobile apps, a free tier with limits, a ~$20 paid tier that removes most of those limits, and business/team plans for when you're rolling it out to staff. So the question isn't really whether AI will help — it's which flavor fits your work best." },
      { h2: true, text: "ChatGPT — The Versatile All-Rounder" },
      { p: true, text: "ChatGPT is the most widely used AI tool in business, and its biggest advantage is simply that it's good at almost everything. It's not necessarily the best at any one thing, but it's genuinely capable across writing, brainstorming, data analysis, image generation, and voice — all in one interface. You can write a marketing email, generate a product image, analyze a spreadsheet, and talk to it out loud with voice mode, without switching tools." },
      { p: true, text: "It also has the biggest ecosystem: more third-party apps, chatbot platforms, and automation tools plug into ChatGPT than any competitor, so if you ever want to build a customer-facing chatbot or wire AI into other software, ChatGPT usually gets supported first. Custom GPTs let you build a reusable mini-assistant — say, one that always writes in your brand voice — and share it with your team, with agent mode carrying out multi-step tasks on higher tiers." },
      { p: true, text: "Worth knowing: OpenAI retired its video generator, Sora, in April 2026 — so ChatGPT no longer creates video on its own. It still generates strong images, but if video matters to you, that's now Gemini's territory (more below). Best for: businesses that want one broad, familiar assistant for a whole team, plus anyone building AI into other software." },
      { h2: true, text: "Claude — The Writing And Analysis Specialist" },
      { p: true, text: "Claude's reputation is for quality and care. It produces the most natural-sounding writing of the three — the least “generic AI filler” — and it follows detailed instructions the most precisely. It's also the strongest of the three at reading and reasoning through long, dense documents: paste in a full contract, an RFP, a policy, or a stack of reports and ask questions across all of it. This is where Claude quietly shines for service businesses, consultants, and anyone drowning in paperwork." },
      { p: true, text: "Claude's Projects feature lets you set up a workspace with persistent instructions and reference files, so it keeps your context across many conversations instead of starting fresh each time. Anthropic also launched a small-business offering in 2026, with connectors and ready-to-run workflows aimed specifically at smaller teams. And if you (or a developer you hire) build websites, scripts, or automations, Claude is the strongest coding tool of the three." },
      { p: true, text: "Worth knowing: Claude leans into text. It handles images you give it well, but it isn't built around generating images and video the way Gemini is, and its library of native app integrations is smaller than ChatGPT's or Gemini's. Best for: document-heavy and writing-heavy work — proposals, contracts, long-form content, and anything where the quality of the words on the page matters." },
      { h2: true, text: "Gemini — The Creative And Google-Native Powerhouse" },
      { p: true, text: "Gemini's superpower is that it lives inside Google. If your business already runs on Google Workspace — Gmail, Docs, Sheets, Slides, Drive, Calendar, Meet — Gemini shows up right where you're already working. It'll draft a reply inside Gmail, summarize a doc inside Docs, build a formula inside Sheets, and recap a meeting inside Meet, with no copying and pasting between tabs. For a lot of small teams, the value isn't in the chat window at all — it's in the AI features baked into the apps you already pay for. And in 2026, Gemini is bundled into the paid Google Workspace plans, so you may already have it." },
      { p: true, text: "For images and video, Gemini is the clear leader — and that matters a lot for marketing. Nano Banana (and the higher-quality Nano Banana Pro) is Google's fast, sharp image generator — great for social graphics, mockups, storyboard frames, and infographics, and unusually good at rendering readable text inside an image. Veo is Google's cinematic video generator, producing short clips with synchronized audio, plugged directly into YouTube Shorts. With ChatGPT's Sora gone, Gemini is effectively the mainstream AI video option now. The two are designed to work together: design the perfect opening frame as an image, then hand it to the video model to animate. That image-first, then-animate workflow is the single most useful trick in AI content creation right now." },
      { p: true, text: "Because Gemini is grounded in Google Search, it's also the most reliable of the three for up-to-the-minute information — competitor research, current trends, local market context. Paired with its native reach into Google's tools, it's a natural fit for the local-marketing and analytics work small businesses actually care about. Best for: teams already on Google Workspace, and anyone whose work is heavy on visuals, video, or current-information research." },
      { h2: true, text: "So Which One Should You Actually Buy?" },
      { p: true, text: "Here's the honest answer most comparison articles won't give you: most small businesses shouldn't pay for all three. Too many tools create confusion, unused subscriptions, and staff who never fully learn any of them." },
      { p: true, text: "A practical way to decide: start with your biggest recurring task — writing customer emails and content all day means try Claude; living in Gmail and Sheets means try Gemini; wanting one general-purpose helper for a mixed team means try ChatGPT. Then test on real work for two weeks, on the free tiers, which are genuinely useful in 2026 — run your most annoying weekly task through each and see which one feels right. Pay for the winner. Then, if a second tool has a clearly different job (say, Claude for writing and Gemini for visuals), add it — a common two-tool setup is one paid subscription plus one free tier covering the gaps. Finally, set a few ground rules: use business plans (not personal accounts) for company work, decide what kind of information can go into each tool, and always have a human review anything customer-facing, financial, or legal before it goes out." },
      { img: true, src: "/assets/blog-5-decision.jpg", text: "Infographic: how to pick an AI tool in four steps — start with your biggest recurring task, test the free tiers on real work for two weeks, pay for the winner, and set ground rules for the team." },
      { p: true, text: "One last thing that's easy to forget: the best AI tool for your business is the one your team will actually use. A technically superior tool that sits unused because nobody learned it delivers less value than a “good enough” one that's genuinely woven into daily work. Adoption is the strategy — not an afterthought." },
      { p: true, text: "Not sure which of these fits your business — or how to actually build AI into your day-to-day without the overwhelm? That's what we do at Arperture. Reach out through the contact page and we'll help you pick the right tool and set it up around your real workflow." },
    ],
  },
  {
    id: "blog-4", slug: "why-small-ai-projects-are-beating-the-giants",
    date: "Jul 2026", datePublished: "2026-07-09", readTime: "7 min read", category: "AI for Business",
    title: "The 159.8% ROI Number: Why Small AI Projects Are Beating the Giants in 2026",
    excerpt: "The data says small, human-governed AI projects out-earn six-figure rollouts. Here's where the returns actually come from.",
    metaDescription: "Why small-budget AI projects deliver 2.1× higher ROI than six-figure rollouts, and what training budgets and human-in-the-loop systems have to do with it.",
    coverSrc: "/assets/blog-4.jpg",
    faqs: [
      { q: "Do small businesses get better ROI from AI than large enterprises?", a: "The data says yes. A study of 200 B2B AI deployments found that projects with budgets under €15K delivered 2.1× higher ROI than deployments over €100K — a +428% median return against +198% — with a median breakeven of eight months. Small budgets force the discipline of picking one use case that pays off and shipping it." },
      { q: "How much of an AI budget should go to training?", a: "At least 25%. Teams that put a quarter or more of their AI budget into training saw a 2.4× ROI multiplier. Skip the training and adoption stalls around 31% of employees; invest in it and autonomous use climbs to 87%." },
      { q: "What is human-in-the-loop AI and why does it matter for small businesses?", a: "Human-in-the-loop means a person reviews and approves AI output before it ships. These setups cut critical incidents by 4.3× compared to fully autonomous systems and still delivered better returns — +372% ROI against +268%. The human sign-off is the quality check that stops one bad output from becoming a reputation and capital problem." },
    ],
    body: [
      { p: true, text: "You can still run a company without AI in 2026. It's just more expensive than it needs to be, and the cost shows up in three places: time, capital, and attention. That gap has stopped being a talking point you can wave away and turned into something you can put a number on." },
      { p: true, text: "At Arperture, we treat AI as infrastructure, not a stand-in for human judgment. It handles the machine work so people can spend their hours on the parts that actually need a person. What follows isn't hype. It's what the data says about where the returns are really coming from." },
      { h2: true, text: "Smaller Budgets Are Winning" },
      { p: true, text: "Denis Atlan studied 200 B2B deployments and found something most vendors would rather you didn't know: spending more does not buy you a better return. Projects with budgets under €15K delivered 2.1× higher ROI than deployments over €100K." },
      { p: true, text: "The reason is discipline. Big projects tend to sprawl. Scope creeps, more stakeholders weigh in, and the internal politics get heavier than the problem being solved. A small budget forces one decision: pick the single use case that pays off and ship it. The median breakeven on those small projects was eight months." },
      { p: true, text: "The headline from the study: small-budget projects under €15K hit +428% median ROI, against +198% for the ones over €100K." },
      { img: true, src: "/assets/blog-4-budget-roi.jpg", text: "Infographic: AI projects under €15K delivered +428% median ROI versus +198% for projects over €100K — 2.1× higher ROI on small budgets, with an 8-month median breakeven." },
      { h2: true, text: "Put 25% Of The Budget Into Training" },
      { p: true, text: "There's a useful frame for this from strategy research — the Resource-Based View (Barney, 1991). The software itself is just a resource, something anyone with a credit card can buy. The advantage comes from turning that resource into a capability, and that only happens through people who know how to use it." },
      { p: true, text: "The numbers back it up. Teams that put at least 25% of their AI budget into training saw a 2.4× ROI multiplier. The National Science Foundation frames “AI-Ready” as a continuum — literacy, then proficiency, then fluency — and it starts with two plain questions: why AI, and when AI. Skip the training and adoption stalls around 31%. Invest in it and autonomous use among employees climbs to 87%." },
      { img: true, src: "/assets/blog-4-training.jpg", text: "Infographic: a 2.4× ROI multiplier when at least 25% of the AI budget goes to team training, and employee adoption rising from 31% without training to 87% autonomous use with it." },
      { h2: true, text: "Human-In-The-Loop Is Where The Profit Is" },
      { p: true, text: "A lot of people assume full autonomy is the goal. The most profitable deployments say otherwise. Human-in-the-loop setups cut critical incidents by 4.3× and still came out ahead on return — +372% against +268% for fully autonomous systems." },
      { p: true, text: "The downside of going fully hands-off is real, not hypothetical. Atlan's research points to a fintech startup whose autonomous chatbot hallucinated financial advice. That mistake cost them a customer worth €10,000, plus an €8,000 legal settlement on top of it. Keeping a person in the loop is the quality check that stops one bad output from becoming a reputation and capital problem." },
      { p: true, text: "One rule worth taping to the monitor: if you wouldn't post it publicly, don't type it into a public GenAI tool." },
      { h2: true, text: "Your AI Choice Is Mostly A Spreadsheet Question" },
      { p: true, text: "When teams weigh Google Gemini against Microsoft Copilot, the deciding factor usually isn't the model. It's the ecosystem you already live in. For a 10-person team, adding Copilot Business runs about $2,160 more per year than Google Workspace, which folded Gemini into its plans back in January 2025." },
      { p: true, text: "Then there's the switching cost. File permissions, retraining people, support tickets. That bill usually dwarfs whatever edge one assistant has over the other. For most owners, the smart move is to get more out of the suite you're already paying for, not to run a messy migration for a single feature." },
      { h2: true, text: "AI Is Trading Your “Laundry” For “Poetry”" },
      { p: true, text: "Research out of MIT Sloan used accounting as a stand-in for knowledge work and found a clear shift in how time gets spent. AI is moving roughly 8.5% of work hours off the laundry — the data entry and clerical grind — and onto the poetry: the client conversations and strategic calls that are worth an expert's attention." },
      { p: true, text: "That shift rewards experience. Seasoned professionals read the AI's confidence scores, notice when it's unsure, and step in before a shaky answer ships. Beginners tend to take the suggestion at face value, and the output shows it." },
      { h2: true, text: "Treat Automation As A Nervous System, Not A Brain" },
      { p: true, text: "The operators getting the most out of this stop thinking of AI as a single tool and start treating it as connective tissue. A common 2026 setup: Google Sheets as the command center, an LLM as the brain, and something like Zapier as the nervous system moving information between them." },
      { p: true, text: "That's what lets you automate the connective work, like PDF and invoice processing. Drop a document in a folder, let the system pull the data out and file it, and the hours add up fast — north of 150 a year for a lot of small businesses. That's the line between doing data entry and running the operation." },
      { p: true, text: "Here's what that looks like in practice. Yield Bookkeeping had the problem every small firm runs into: nobody had time to post consistently, so the brand stayed invisible. I built a system on Claude that runs the whole content operation. It takes raw media, writes the captions, and queues everything as drafts in Buffer, our scheduler. It turns articles into blog posts written in Yield's own voice, publishes them, then reformats the same piece into a newsletter for the mailing list. A connected image tool generates the blog art and the newsletter infographics along the way. Everything lands as a draft first. Once a week I review the batch, approve it, and it ships. Start to finish, about 30 minutes. The machine handles the assembly. A person still signs off on every piece." },
      { h2: true, text: "The Workflow Matters More Than The Hype" },
      { p: true, text: "The direction of travel is clear enough, with State and Territory Coordination Hubs and national “AI-Ready” standards taking shape, and 60 to 70% of repetitive tasks already automatable. But the 159.8% median ROI isn't coming from giant enterprise rollouts. It's coming from small, human-governed systems built by teams that trained for the work and integrated it on purpose." },
      { p: true, text: "So here's the question worth sitting with: if you got 100 hours of laundry back this year, what would you actually do with them?" },
    ],
  },
  {
    id: "blog-1", slug: "directing-when-the-camera-is-a-prompt",
    date: "Jun 2026", datePublished: "2026-06-15", readTime: "7 min read", category: "Craft & Process",
    title: "What ‘Directing’ Means When the Camera Is a Prompt",
    excerpt: "Why prompt grammar is the new coverage, and how to think in shots instead of images.",
    metaDescription: "How AI film directors turn shot lists into prompts, why prompt grammar is the new coverage, and where human judgment still decides the final cut.",
    coverSrc: "/assets/blog-1.jpg",
    faqs: [
      { q: "Do you still need a director for AI-generated video?", a: "Yes. The director's job — deciding what a scene needs to say and how to say it visually — hasn't changed. Only the tool that executes the shot has changed, from a physical camera to a written prompt." },
      { q: "What is ‘prompt grammar’ in AI filmmaking?", a: "Prompt grammar is the structured way a director describes a shot to a generative model: subject, action, camera movement, lens language, lighting, and pacing, in an order and vocabulary the model reads consistently." },
      { q: "Can AI video tools replace a shot list?", a: "No. A shot list still comes first. Prompts are how that shot list gets executed once the creative decisions are already made." },
    ],
    body: [
      { p: true, text: "Ask ten people what a film director does and you'll get ten answers about cameras, actors, and “action!” None of those things exist on an AI production. There's no crew, no blocking rehearsal, no cinematographer adjusting a lens. And yet, if you've watched an AI-generated short and felt something — tension building, a joke landing, a character's loneliness in a wide shot — someone directed that. It just didn't look like directing used to look." },
      { h2: true, text: "The Director's Job Hasn't Changed. The Toolkit Has." },
      { p: true, text: "Directing has always been the act of translating a feeling into a sequence of images. Coverage, blocking, lens choice, cutting rhythm — these are all just vocabulary for one question: what does the audience need to see, and when, to feel the thing you want them to feel? Generative video hasn't touched that question. It's changed the answer's delivery mechanism from a camera department to a well-structured sentence." },
      { p: true, text: "That reframing matters because a lot of people assume AI filmmaking is about typing a vague idea and hoping for magic. It isn't. Every shot in a competent AI-directed project still starts as a directing decision — wide or close, static or moving, warm or cold — before it ever becomes a prompt. The prompt is the execution layer, not the creative one." },
      { h2: true, text: "Prompt Grammar Is The New Coverage" },
      { p: true, text: "In traditional production, “coverage” means shooting a scene from enough angles that an editor has real choices later. In AI production, coverage means writing prompts with a consistent internal grammar so the model produces shots that actually cut together. That grammar tends to follow a reliable order: subject and wardrobe, action, camera behavior (push in, static wide, handheld drift), lens character (35mm, anamorphic flare, shallow depth of field), lighting quality, and finally mood or reference tone." },
      { p: true, text: "Directors who skip steps in that grammar — who describe mood but never camera behavior, for instance — tend to get beautiful but directionless footage: gorgeous frames that don't know what job they're doing in the sequence. Directors who front-load the camera language get shots that behave like shots, not like static paintings." },
      { h2: true, text: "Shot-First Thinking, Not Frame-First" },
      { p: true, text: "The biggest mental shift for anyone moving from traditional production into generative video is learning to think in shots again, not in single frames. It's tempting to fall in love with one perfect generated image and build a prompt around reproducing it. But a single gorgeous frame isn't a film. A director's real leverage is in sequencing: the wide that establishes space, the medium that holds a decision, the close-up that lands the emotional beat. That structure has to be decided before a single prompt is written, exactly as it would on a traditional set." },
      { p: true, text: "On every Arperture project, the prompt library comes after the shot list, never before. We block the sequence on paper — what each shot needs to accomplish narratively — and only then translate each entry into the camera and lighting language the model responds to." },
      { h2: true, text: "Where Human Judgment Still Wins" },
      { p: true, text: "Generative tools are extraordinary at execution and still unreliable at judgment. They don't know that a scene is dragging, that a joke needs one more beat of silence, or that an audience won't buy a character's motivation without an extra establishing shot. That's still entirely a director's call, made in the edit as much as in the prompt. The craft that's disappeared is manual operation — the craft that hasn't disappeared, and arguably matters more now, is narrative judgment: knowing what to ask for, and knowing when what you got isn't right yet." },
      { p: true, text: "That's the honest version of what “directing” means on an AI production: fewer people on set, no set at all in most cases, but the same relentless, specific decision-making about what the audience sees and feels, shot by shot. The camera changed. The job didn't." },
    ],
  },
  {
    id: "blog-2", slug: "keeping-a-character-consistent",
    date: "May 2026", datePublished: "2026-05-15", readTime: "8 min read", category: "Technique",
    title: "Keeping a Character Consistent Across Every Shot",
    excerpt: "Notes from producing Pick Up Gerald on reference frames and locked seeds.",
    metaDescription: "AI character consistency techniques (reference frames, locked seeds, style anchors) drawn from producing the AI short film Pick Up Gerald.",
    coverSrc: "/assets/blog-2.jpg",
    faqs: [
      { q: "Why do AI-generated characters change between shots?", a: "Most generative video models sample new visual details on every generation unless they're anchored. Without a locked reference, small variations in a prompt — or even random seed changes — can shift a character's face, wardrobe, or proportions from shot to shot." },
      { q: "What is a reference frame in AI video production?", a: "A reference frame is a single, approved image of a character — face, outfit, and proportions locked — that gets fed back into the model for every subsequent shot, so new generations are anchored to the same visual identity instead of drifting." },
      { q: "Does locking a seed guarantee character consistency?", a: "It helps, but it isn't sufficient alone. A locked seed keeps a model's random starting point stable, but reference frames and consistent style tokens in the prompt do most of the actual work of holding a character's identity together." },
    ],
    body: [
      { p: true, text: "The single hardest unsolved problem in AI filmmaking isn't image quality — today's models render skin, light, and motion convincingly. It's continuity. Ask a generative model for the same character in eight different shots and, left unmanaged, you'll get eight subtly different people: a nose that shifts, a jacket that changes color, eyes that drift half a shade. An audience won't consciously catalog every discrepancy, but they will feel that something is off, and that feeling breaks trust in the story faster than almost any other flaw." },
      { h2: true, text: "The Consistency Problem In AI Video" },
      { p: true, text: "Generative video models don't have a persistent memory of a character the way a costume department or a casting choice does. Every generation is, in a real sense, starting over — reconstructing a face and a body from a text description and whatever reference material you give it. That means consistency isn't something the model does for you by default. It's something a director has to engineer, shot by shot, the same way a traditional production engineers continuity through wardrobe notes and script supervisors." },
      { h2: true, text: "Reference Frames As The Anchor" },
      { p: true, text: "The most reliable tool in the kit is the reference frame: one carefully generated and approved image that becomes the character's visual ground truth. Once that frame exists — face, proportions, wardrobe, palette all locked — it gets fed back into the model alongside every new prompt, so each subsequent shot is generated in reference to that identity instead of guessing at one from scratch. Treat the reference frame the way a traditional production treats a lookbook: nothing ships until it matches." },
      { p: true, text: "This is also where a lot of productions go wrong by rushing. Spending extra time perfecting the reference frame before generating a single sequence shot always pays for itself later — it's far cheaper to fix a face once than to fix it across twenty shots." },
      { h2: true, text: "Locking Seeds and Style Tokens" },
      { p: true, text: "Beyond reference frames, locking the model's seed value — the random starting point for generation — reduces unwanted variation between takes of the same shot. It's not a silver bullet on its own; a locked seed with a sloppy prompt still drifts. But paired with a consistent set of style tokens — the same lighting descriptors, the same lens language, the same color-grade vocabulary — in every prompt for a given character or scene, it meaningfully tightens the visual thread running through a sequence." },
      { h2: true, text: "What We Learned Producing Pick Up Gerald" },
      { p: true, text: "Pick Up Gerald, our fully AI-directed short film built on Google Veo, was as much an exercise in continuity discipline as it was in storytelling. With a single recurring lead character carrying the film across multiple locations and emotional beats, any drift in his face or wardrobe would have been immediately visible. The production leaned hard on locked reference frames for every costume and lighting state the character appears in, then cross-checked each new generated shot against that library before it was allowed into the edit." },
      { p: true, text: "The lesson that traveled forward into every project since: consistency isn't a generation-time problem you solve once. It's a pipeline discipline you maintain on every single shot, with a reference library that grows more authoritative as the production goes on. Treat your character's first approved frame as canon, and everything after it as a shot that has to earn its place next to that canon — not the other way around." },
    ],
  },
  {
    id: "blog-3", slug: "sound-sells-the-shot",
    date: "Apr 2026", datePublished: "2026-04-15", readTime: "6 min read", category: "Craft & Process",
    title: "Sound Sells the Shot",
    excerpt: "Why score and mix matter more than resolution when the picture is generated.",
    metaDescription: "Why voice, score, and mix matter more than resolution in AI-generated video, plus a practical sound checklist for believable generative film.",
    coverSrc: "/assets/blog-3.jpg",
    faqs: [
      { q: "Is sound design more important than visuals in AI video?", a: "Not more important, but far more underrated. Once picture quality clears a believability bar, additional visual polish has diminishing returns, while sound — voice, score, and mix — keeps adding emotional impact well past that point." },
      { q: "What tools are used for AI-generated voice and music?", a: "On Arperture productions, Eleven Labs typically handles voice performance and Suno handles original score and music beds, layered with traditional sound design and mixing techniques." },
      { q: "Why does a generated video feel fake even when the picture looks real?", a: "Usually because the audio doesn't match the space, action, or emotional register of the picture — a mismatched or absent sound layer is one of the fastest ways an otherwise convincing shot reads as artificial." },
    ],
    body: [
      { p: true, text: "Show a generative video clip to a room of people and ask what feels off, and most will point at the picture — a hand that moves strangely, a texture that looks too smooth. They're usually wrong about the real problem. In our experience producing AI video for brands, series, and short films, the picture clears the believability bar faster than people expect. What actually sells or breaks a shot, almost every time, is the sound." },
      { h2: true, text: "Why Picture Quality Isn't The Bottleneck Anymore" },
      { p: true, text: "Generative video models have crossed a threshold where a well-directed, well-lit shot can hold up against real footage on a first watch. Once a picture clears that bar, spending more effort chasing marginal visual fidelity has diminishing returns. The bigger lever left on the table, for most productions, is what's happening on the audio track — and it's the layer most new AI productions under-invest in." },
      { h2: true, text: "The Sound Stack: Voice, Score, and SFX" },
      { p: true, text: "A believable AI production needs the same three sound layers a traditional production needs: voice performance, score, and sound effects, each doing a distinct job. Voice carries character and intention — on our productions this typically runs through Eleven Labs, tuned for pacing and emotional register rather than just clarity. Score sets emotional temperature scene to scene; we build most original scores in Suno, treating them as a directing tool rather than a background layer. Sound effects — footsteps, room tone, the small mechanical noises a space makes — are what convince an audience a generated environment is a real place with weight and texture, not a rendered backdrop." },
      { p: true, text: "Skip any one of these three and the gap is obvious, even to a viewer who couldn't articulate why. A gorgeous generated room with no room tone feels like a stage set. A character with a strong voice performance but no score under their big moment feels emotionally flat." },
      { h2: true, text: "Mixing for Emotion, Not Just Clarity" },
      { p: true, text: "A common mistake is mixing an AI production the way you'd mix a corporate explainer — optimizing purely for intelligibility, voice up front, everything else turned down to stay out of the way. That approach protects clarity and kills feeling. Score and ambient sound need room to breathe under dialogue, and silence needs to be used deliberately, the same way a director uses a held wide shot. The mix is a directing decision, not a technical afterthought handled at the end." },
      { h2: true, text: "A Practical Sound Checklist for AI Video" },
      { p: true, text: "Before any AI-generated sequence goes out the door, we run it against a short list: does every space have appropriate room tone, even if it's subtle? Does the score change with the emotional beat, not just play underneath the whole scene at one volume? Does the voice performance's pacing match the edit's pacing, rather than being generated in isolation and dropped in? And critically — does the mix let quiet moments stay quiet, instead of filling every second with sound out of habit?" },
      { p: true, text: "Picture gets a project's attention. Sound is what makes people believe it, and remember it. On every production, we treat the sound pass as a second directing pass — not a finishing touch." },
    ],
  },
];

// ---------- SERVICES (Video) ----------
export const CORE_OFFERINGS = [
  { title: "AI Video Services: Film Direction", body: "Concept-to-completion AI video production using industry-leading generative video models. Cinematic storytelling reimagined for the AI era." },
  { title: "AI Video Services: Creative Direction", body: "Visual strategy, brand narrative, and art direction for AI-generated campaigns, short films, and immersive content experiences." },
  { title: "Sound & Score", body: "Original score, sound design, voice, and mix — the half of cinema that sells the picture, treated as a directing pass rather than a finishing touch." },
];

export const VERTICALS = [
  { title: "Feed in Motion", body: "The social posts you already make, rebuilt as short motion pieces people stop scrolling for. One-off makeovers or a monthly plan, back in five business days.", href: "/motion" },
  { title: "Ads for Brands / E-Commerce", body: "15–60 second scroll-stopping ads for Meta, TikTok, Reels, and YouTube Shorts, with multiple hook variations and A/B-ready cuts.", href: "" },
  { title: "AI UGC Video Creator", body: "AI avatar-driven 'authentic-looking' testimonial and demo videos that mimic organic UGC — usable as paid social ads without real human creators.", href: "" },
  { title: "AI Video Localization & Multilingual Ad Scaling", body: "Translate, dub, and adapt existing English-language video assets for international distribution at scale.", href: "" },
  { title: "Faceless YouTube Channel Incubation", body: "Launch and grow a fully AI-produced faceless YouTube channel — concept, scripting, voiceover, editing, and upload strategy.", href: "" },
  { title: "Image & Video Enhancement, Restoration & Colorization", body: "Studio-grade upscaling, damage repair, and black-and-white colorization for photos and video — priced by tier, quoted before we start.", href: "/enhancement" },
];

export const PROCESS_STEPS = [
  { num: "01", title: "Discovery", items: ["Client brief", "1:1 consultation", "Contract & roadmap"] },
  { num: "02", title: "Pre-Production", items: ["AI scriptwriting", "Character design", "Shotlist & storyboard"] },
  { num: "03", title: "Asset Generation", items: ["Background gen", "Video generation", "Upscaling"] },
  { num: "04", title: "Post-Production", items: ["Rough edit & review", "AI voiceover", "Post-mix & score"] },
  { num: "05", title: "Delivery", items: ["Color grading", "Export & ship"] },
];

// The three video pillars, as featured on the home page.
export const VIDEO_PILLARS = [
  {
    tag: "Brand Films", title: "Brand Films & Commercials", href: "/services",
    body: "A cinematic film about your business — scripted, directed, scored, and delivered as a master. The polish of a full production crew, without the five-figure invoice.",
  },
  {
    tag: "Social Ads", title: "Ads & Short-Form Social", href: "/services",
    body: "15–60 second scroll-stopping spots for Meta, TikTok, Reels, and YouTube Shorts — with multiple hook variations and A/B-ready cuts.",
  },
  {
    tag: "Ongoing Content", title: "Monthly Content Partnership", href: "/portfolio/yield",
    body: "A recurring slate of brand films, seasonal spots, and social cuts — like our 2024–present campaign for Yield Bookkeeping in Brambleton, VA.",
  },
];

// ---------- ENHANCEMENT ----------
export const IMAGE_TIERS = [
  { name: "Refresh", tag: "Photos that are basically intact — just soft, faded, or too small", price: "$15", unit: "/ image", highlight: false, borderColor: "var(--border)", features: ["Upscale to print resolution", "Sharpen", "Color correction", "Brightness & contrast recovery"] },
  { name: "Restore", tag: "Visible damage getting in the way of the image", price: "$45", unit: "/ image", highlight: true, borderColor: "var(--cyan-400)", features: ["Everything in Refresh", "Scratch / tear / water-spot repair", "Denoise", "Face recovery"] },
  { name: "Remaster", tag: "Heavily damaged, or black-and-white you want in full color", price: "$95", unit: "/ image", highlight: false, borderColor: "var(--border)", features: ["Everything in Restore", "Reconstruction of missing areas", "Max-detail upscale", "Full B&W → color colorization"] },
];

export const VIDEO_TIERS = [
  { name: "Refresh", tag: "Decent footage that needs a lift", price: "$60", unit: "package", sub: "Up to 2 min", highlight: false, borderColor: "var(--border)", features: ["1080p enhance + upscale", "Sharpen", "Color correction"], extra: "$15 / additional min" },
  { name: "Restore", tag: "Low-res or noisy footage worth saving", price: "$175", unit: "package", sub: "Up to 5 min", highlight: true, borderColor: "var(--cyan-400)", features: ["4K upscale", "Denoise", "Stabilization"], extra: "$25 / additional min" },
  { name: "Remaster", tag: "Archival, degraded, or black-and-white footage", price: "$425", unit: "package", sub: "Up to 10 min", highlight: false, borderColor: "var(--border)", features: ["4K restoration", "Colorization", "Motion smoothing (frame interpolation)"], extra: "$40 / additional min" },
];

export const ENHANCE_ADDONS = [
  { label: "Black-and-white colorization (photo)", price: "+$30 / image" },
  { label: "Black-and-white colorization (video)", price: "+$20 / min" },
  { label: "Slow-motion / frame interpolation", price: "+$15 / min" },
  { label: "Heavy-restoration surcharge (severely degraded source)", price: "+50–100% (quoted up front)" },
  { label: "Rush delivery (24–48 hr)", price: "+35%" },
];

export const ENHANCE_STEPS = [
  { num: "01", title: "Send it over.", body: "Upload your photo or video, or just tell us what you've got. Higher-resolution source means better results, but we work with what you have." },
  { num: "02", title: "Get a quote, fast.", body: "We look at the actual condition and confirm the tier and price before any work begins. No surprises." },
  { num: "03", title: "Get it back.", body: "Delivered in your format of choice, ready to print, post, or play — with a revision pass included." },
];

export const ENHANCE_WHY = [
  { title: "Studio-grade tools, human eyes.", body: "We run professional-tier enhancement and upscaling models — then actually review the output instead of shipping whatever the AI guessed." },
  { title: "Quoted before we start.", body: "You'll never get a mystery invoice. Condition-based quotes, up front." },
  { title: "Fast turnaround.", body: "Days, not weeks. Rush available when you need it yesterday." },
  { title: "Your files stay yours.", body: "We don't resell, repost, or train on your memories. Delivered and deleted on request." },
];

export const ENHANCE_FAQS = [
  { q: "Can you really colorize black-and-white photos and video?", a: "Yes — and it's one of the things we do best. We research period-accurate tones so the result looks natural and historically plausible, not like a filter slapped on top." },
  { q: "How much resolution can you add?", a: "We can upscale images up to 6× and video up to 4K (8K on request), rebuilding real detail rather than just stretching pixels." },
  { q: "What if my source file is really bad?", a: "Send it anyway. We'll tell you honestly whether it's worth doing and what tier it needs. Some things AI can't invent — but we'll be straight with you before you spend anything." },
  { q: "Do you offer bulk or ongoing rates?", a: "Yes. Whole-archive projects, event batches, and recurring content work all get custom pricing — just ask." },
  { q: "How fast can I get it back?", a: "Standard turnaround is a few business days depending on volume. Need it in 24–48 hours? Add rush delivery." },
];

// ---------- FAQ (dedicated /faq page) ----------
// Answers drive both the visible page and the FAQPage JSON-LD, so they must
// stay identical. The video-cost answer deliberately avoids specific dollar
// figures until the rate card is finalized (see the "cost" item).
export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: "What does Arperture do for small businesses?",
    a: `Digital video production. First and foremost that means motion graphics for social media: we turn the posts you already make into short animated videos, and logo animations start at $${MOTION_FROM}. We also make brand films, ads and short-form social content at small-business prices, always-on ad creative for DTC brands, product demo videos for SaaS companies, and studio-grade photo and video restoration.`,
  },
  {
    q: "How much does an AI-produced video cost?",
    a: "Every project is scoped to the story, not a stock package. Cost depends on length, number of scenes, and how much custom character or voice work is involved — from a single branded short to a multi-cut brand film, music video, or ongoing monthly content. You'll get a fully itemized quote before anything's booked — no surprise line items, no “AI credits” you didn't agree to.",
  },
  {
    q: "How long does a project take?",
    a: "A single short-form spot typically takes 1–2 weeks from brief to final export. A full brand campaign or multi-scene project runs 3–6 weeks, depending on revision rounds and how much original score or voiceover work is involved. Episodic or ongoing content (like a recurring social series) runs on a monthly cadence instead of a one-off timeline.",
  },
  {
    q: "What's the difference between hiring Arperture and using an AI video tool myself?",
    a: "Tools like Runway, Veo, or Synthesia generate clips. Arperture directs a film — meaning someone is making the hundred small decisions a generation tool can't: which shots cut together, whether the score matches the mood, whether a character stays visually consistent scene to scene, and whether the final export actually looks like one coherent piece instead of a reel of disconnected clips. If you just need a quick clip, a DIY tool might be enough. If you need something that has to hold up in front of your audience or your board, that's the gap Arperture fills.",
  },
  {
    q: "Do I own the final video and all the assets?",
    a: "Yes. Once a project is paid in full, you own the final deliverable outright. Raw generation files and intermediate assets can be included on request — just flag it when we scope the project.",
  },
  {
    q: "What AI tools do you actually use?",
    a: "Depends on the shot. Current stack includes Google Veo, Kling AI, Runway, Midjourney, Eleven Labs, and Suno for generation, finished in a traditional edit and color pipeline — not just raw AI output. The full 14-step pipeline (discovery → pre-production → asset generation → post-production → delivery) is outlined on the Services page.",
  },
  {
    q: "Can you match an existing brand style or a previous video we made?",
    a: "Yes — send reference footage, brand guidelines, or past videos during the discovery call and we'll build character/style consistency into the pre-production stage before any generation starts.",
  },
  {
    q: "How many revisions are included?",
    a: "Most quotes include one full revision round. Additional rounds can be added — this gets scoped up front in your quote, not billed as a surprise afterward.",
  },
];

// ---------- FOOTER ----------
export const FOOTER_LINKS_A: { label: string; href: string }[] = [
  { label: "Video Production", href: "/services" },
  { label: "Feed in Motion", href: "/motion" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Work With Us", href: "/work-with-us" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

export const FOOTER_LINKS_B: { label: string; href: string }[] = [
  { label: "Enhancement & Restoration", href: "/enhancement" },
  { label: "Blog", href: "/blog" },
  { label: "Brands", href: "/brands" },
  { label: "Judge Silverback's Court", href: "/portfolio/judge" },
  { label: "Yield Bookkeeping Services", href: "/portfolio/yield" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "SMS Terms", href: "/sms-terms" },
];

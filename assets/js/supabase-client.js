/* ============ KnownLabs — data layer (Supabase optional) ============ */
window.KL = window.KL || {};

/* Paste your Supabase project URL + anon key here (see SETUP.md).
   Leave empty to run the site fully static — forms fall back to WhatsApp. */
KL.config = {
  supabaseUrl: "https://tksddoqiaglwadxlyvae.supabase.co",
  supabaseKey: "sb_publishable_jPJJ_IRCreI-zsd8jhVkSw_wGUs8iih"
};

KL.WA_NUMBER = "919835059241";
KL.waLink = (msg) => "https://wa.me/" + KL.WA_NUMBER + "?text=" + encodeURIComponent(msg);

/* ---------- static fallback content (used when Supabase is not configured) ---------- */
KL.fallback = {
  projects: [
    {
      title: "Madhukar Clinic & Lung Hospital",
      slug: "madhukar-lung-hospital",
      categories: ["Website Development", "UI/UX", "Healthcare"],
      description: "A clear, trustworthy web presence for a lung hospital and clinic — designed so patients can find the right information and reach out with zero friction.",
      image: "assets/img/proj-madhukar.webp",
      live_url: "https://www.madhukarlunghospital.com",
      deliverables: ["Responsive website — designed and built end to end", "Patient-first UI/UX with clear navigation and calls to action", "SEO-friendly structure and on-page basics", "Fast, mobile-first performance"]
    },
    {
      title: "Airvana Foundation",
      slug: "airvana-foundation",
      categories: ["Website Development", "UI/UX", "Non-profit"],
      description: "A warm, credible website for a foundation — communicating its mission and impact while making it effortless for visitors to connect and contribute.",
      image: "assets/img/proj-airvana.webp",
      live_url: "https://www.airvanafoundation.com",
      deliverables: ["Responsive website — designed and built end to end", "Mission-led UI/UX with storytelling-first layouts", "SEO-friendly structure and on-page basics", "Fast, mobile-first performance"]
    }
  ],
  services: [
    { title: "Website Development", slug: "web-development", description: "Fast, responsive, SEO-ready websites — designed and built end to end.", deliverables: ["Custom design, no bloated templates", "Mobile-first responsive build", "SEO-friendly structure", "Launch + handover support"] },
    { title: "UI/UX Design", slug: "ui-ux", description: "Interfaces that look sharp and feel effortless — researched, wireframed, and polished.", deliverables: ["User research & flows", "Wireframes to hi-fi UI", "Design systems", "Clickable prototypes"] },
    { title: "App Development", slug: "app-development", description: "Mobile apps that launch clean and scale — from idea to app store.", deliverables: ["iOS & Android builds", "Clean, maintainable code", "Backend & database setup", "Store submission support"] },
    { title: "SEO", slug: "seo", description: "Get found on Google — technical fixes, content structure, and ongoing growth.", deliverables: ["Technical SEO audit", "On-page optimisation", "Local SEO setup", "Monthly reporting"] },
    { title: "Social Media Management", slug: "social-media", description: "Content that keeps your brand active and growing — planned, designed, posted.", deliverables: ["Content calendar", "Designs & creatives", "Posting & scheduling", "Growth reporting"] },
    { title: "Video Editing", slug: "video-editing", description: "Scroll-stopping edits for reels, ads, and brand films.", deliverables: ["Reels & shorts", "Brand films", "Ad creatives", "Subtitles & sound design"] }
  ],
  faqs: [
    { question: "What services does KnownLabs offer?", answer: "We're a full-stack digital agency: website development, UI/UX design, app development, SEO, social media management, and video editing — all under one roof, so you never juggle multiple vendors." },
    { question: "How much does a website cost?", answer: "Every project is scoped on what you need — pages, features, and timeline. Tell us about your project on WhatsApp or through the contact form and we'll send a clear, itemised quote before anything starts." },
    { question: "How long does a typical project take?", answer: "Timelines depend on scope — a simple site moves faster than a custom app. We'll give you an honest estimate before we start, and keep you updated throughout." },
    { question: "Do you work with clients outside Bengaluru?", answer: "Yes. We're based in Bengaluru, India, and work with clients across India — the whole process (discovery, design reviews, launch) runs smoothly over calls and WhatsApp." },
    { question: "Will my website rank on Google?", answer: "Every website we build is SEO-ready: fast loading, mobile-first, and structured so search engines can read it. For ongoing growth we offer SEO as a dedicated service." },
    { question: "Do you provide support after launch?", answer: "Yes — we help with launch and handover, and we offer ongoing maintenance plans for updates and improvements after go-live." },
    { question: "Who will work on my project?", answer: "You work directly with our founder — no layers of account managers. You always know who's building your brand." }
  ],
  testimonials: [], // add via admin panel once client reviews come in; section hides itself when empty
  blogs: [
    {
      title: "How Much Does a Custom Business Website Cost in India?",
      slug: "custom-website-cost-india",
      category: "Website Development",
      author: "Jatin Singh",
      read_time: "4 min read",
      published_at: "2026-11-12T10:00:00Z",
      excerpt: "A transparent breakdown of what drives website pricing in India — from single-page launches to custom-designed multi-page builds with SEO.",
      content: "If you ask three agencies for a website quote, you will often get three wildly different numbers. That happens because most quotes mix up template installs with custom engineering.\n\n## What actually drives the cost\n- **Scope & page count**: A focused 1-page launch site takes days, while a 6–10 page brand site with custom layouts and service playbooks takes weeks.\n- **Custom UI/UX vs templates**: Copy-pasted themes save time upfront but hurt speed, mobile usability, and brand trust.\n- **Integrations & CMS**: Contact forms, WhatsApp routing, booking links, and an admin panel for editing content add real engineering value.\n- **Technical SEO & performance**: Clean semantic HTML, compressed WebP imagery, fast Core Web Vitals, and structured metadata.\n\n## How to avoid overpaying\nStart with the pages that directly win customers: a clear homepage, service breakdown, real proof of work, and frictionless contact. At KnownLabs, we scope every project with an itemised quote before a single line of code is written."
    },
    {
      title: "5 UI/UX Mistakes That Quietly Kill Conversions on Small Business Sites",
      slug: "ui-ux-mistakes-killing-conversions",
      category: "UI/UX Design",
      author: "Jatin Singh",
      read_time: "4 min read",
      published_at: "2026-11-18T10:00:00Z",
      excerpt: "Your website can look modern and still lose leads every day. Here are the five friction points we fix most often for growing brands.",
      content: "Most business websites do not fail because they look ugly — they fail because visitors cannot figure out what you do or what to click in the first five seconds.\n\n## 1. Vague headlines instead of clear value\nVisitors should immediately know **who you help, what you offer, and where you operate** without scrolling.\n\n## 2. Hidden or weak calls to action\nIf a prospect has to hunt for your WhatsApp button or contact form, they bounce. Every key section needs a natural next step.\n\n## 3. Slow, uncompressed images\nHeavy multi-megabyte PNGs stall mobile connections. Converting assets to WebP and lazy-loading below-the-fold media keeps pages snappy.\n\n## 4. Designing for desktop, ignoring mobile\nOver 70% of local service searches happen on phones. Tap targets, readable font sizes, and clean mobile menus are non-negotiable.\n\n## 5. Zero proof of real work\nReal screenshots, deliverables, and straightforward answers to pricing/timeline questions build trust faster than generic stock photos."
    },
    {
      title: "Local SEO Checklist for Bengaluru Businesses: Rank Higher on Google",
      slug: "local-seo-checklist-bengaluru",
      category: "SEO",
      author: "Jatin Singh",
      read_time: "5 min read",
      published_at: "2026-11-23T10:00:00Z",
      excerpt: "A practical, no-jargon SEO checklist to help clinics, startups, and local businesses across Bengaluru show up when customers search.",
      content: "A great website is only half the equation. If local customers searching on Google cannot find you on page one, your competitors win the call.\n\n## Start with clean on-page structure\n- **Unique title & meta description** on every page targeting what customers actually search.\n- **One clear H1 per page** supported by descriptive H2 subheadings.\n- **Fast mobile load speed** and valid `robots.txt` + `sitemap.xml` so search engines index every route.\n\n## Strengthen your local signals\n- **Google Business Profile**: Keep your Bengaluru address, categories, hours, photos, and WhatsApp/phone number 100% consistent with your website.\n- **Dedicated service pages**: Instead of cramming every offering onto one page, give each core service clear copy and FAQs.\n- **Real project & client proof**: Case studies tailored to local industries (healthcare, non-profits, retail) attract high-intent organic traffic."
    },
    {
      title: "Website vs Mobile App: Which Should Your Startup Build First?",
      slug: "website-vs-mobile-app-startup",
      category: "App Development",
      author: "Jatin Singh",
      read_time: "4 min read",
      published_at: "2026-11-28T10:00:00Z",
      excerpt: "Before spending months building an iOS and Android app, use this practical framework to decide whether a fast web app or native mobile build comes first.",
      content: "Founders often come to us asking for an iOS and Android app on day one. Sometimes a mobile app is the right call — and sometimes a fast, mobile-first website gets you to revenue in a quarter of the time.\n\n## Build a website or web app first when:\n- **Discovery happens via Google or links**: Nobody downloads an app just to learn what your business does or book an intro call.\n- **You are validating demand**: Shipping a responsive web product lets you test pricing and messaging immediately without app store review delays.\n\n## Build a mobile app first when:\n- **Daily habit & push notifications matter**: Delivery tracking, fitness, loyalty, or field-team workflows benefit from living on the home screen.\n- **Device hardware is core**: Offline sync, camera workflows, GPS background tracking, or biometric access.\n\n## The hybrid path\nMany successful brands launch with a conversion-focused website + backend API first, then reuse that same backend when rolling out their mobile app."
    },
    {
      title: "Why Short-Form Reels Outperform Static Posts for Brand Growth",
      slug: "short-form-reels-brand-hook-guide",
      category: "Social Media & Video",
      author: "Jatin Singh",
      read_time: "3 min read",
      published_at: "2026-12-01T10:00:00Z",
      excerpt: "How to structure a 30-second reel with a sharp visual hook, clean subtitles, and pacing that turns casual scrollers into inquiries.",
      content: "Static graphics still keep your grid looking tidy, but **short-form video is where organic reach happens** on Instagram and YouTube Shorts.\n\n## The 3-part 30-second reel formula\n- **0–3 seconds (The Hook)**: Open with the exact problem your customer cares about — bold on-screen text and immediate motion, never a slow logo intro.\n- **3–22 seconds (The Value)**: Show one concrete insight, behind-the-scenes build, or transformation using tight jump cuts and readable captions.\n- **22–30 seconds (The Action)**: End with one clear prompt — comment a keyword, visit the link in bio, or message on WhatsApp.\n\n## Production details that separate pros from amateurs\nClean audio levels, consistent brand typography for subtitles, and rhythm-matched cuts keep retention high even when viewers watch on mute."
    }
  ]
};

/* ---------- supabase (optional) ---------- */
KL.sb = null;
KL.initSupabase = function () {
  if (!KL.config.supabaseUrl || !KL.config.supabaseKey) return false;
  if (typeof supabase === "undefined") return false;
  try {
    KL.sb = supabase.createClient(KL.config.supabaseUrl, KL.config.supabaseKey);
    return true;
  } catch (e) { console.warn("Supabase init failed:", e); return false; }
};

KL.getProjects = async function () {
  if (KL.sb) {
    const { data, error } = await KL.sb.from("projects").select("*").eq("is_published", true).order("sort_order");
    if (!error && data) return data;
  }
  return KL.fallback.projects;
};
KL.getServices = async function () {
  if (KL.sb) {
    const { data, error } = await KL.sb.from("services").select("*").eq("is_published", true).order("sort_order");
    if (!error && data) return data;
  }
  return KL.fallback.services;
};
KL.getTestimonials = async function () {
  if (KL.sb) {
    const { data, error } = await KL.sb.from("testimonials").select("*").eq("is_published", true).order("sort_order");
    if (!error && data) return data;
  }
  return KL.fallback.testimonials;
};
KL.getFaqs = async function () {
  if (KL.sb) {
    const { data, error } = await KL.sb.from("faqs").select("*").eq("is_published", true).order("sort_order");
    if (!error && data) return data;
  }
  return KL.fallback.faqs;
};
KL.getBlogs = async function () {
  if (KL.sb) {
    try {
      const { data, error } = await KL.sb.from("blogs").select("*").eq("is_published", true).order("sort_order").order("published_at", { ascending: false });
      if (!error && data && data.length) return data;
    } catch (e) {}
  }
  return KL.fallback.blogs;
};
KL.getBlogBySlug = async function (slug) {
  if (KL.sb && slug) {
    try {
      const { data, error } = await KL.sb.from("blogs").select("*").eq("slug", slug).eq("is_published", true).limit(1);
      if (!error && data && data[0]) return data[0];
    } catch (e) {}
  }
  return KL.fallback.blogs.find((b) => b.slug === slug) || null;
};
KL.submitInquiry = async function (payload) {
  if (KL.sb) {
    const { error } = await KL.sb.from("inquiries").insert([{ ...payload, status: "new" }]);
    if (error) throw error;
    return true;
  }
  return false; // caller falls back to WhatsApp
};

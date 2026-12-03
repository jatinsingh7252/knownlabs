-- ============ KnownLabs — seed data ============
-- Run AFTER schema.sql in the SQL Editor.

-- ---------- projects ----------
insert into public.projects (title, slug, description, categories, image_url, live_url, deliverables, sort_order, is_published)
values
  ('Madhukar Clinic & Lung Hospital', 'madhukar-lung-hospital',
   'A clear, trustworthy web presence for a lung hospital and clinic — designed so patients can find the right information and reach out with zero friction.',
   array['Website Development','UI/UX','Healthcare'],
   'assets/img/proj-madhukar.webp', 'https://www.madhukarlunghospital.com',
   array['Responsive website — designed and built end to end',
         'Patient-first UI/UX with clear navigation and calls to action',
         'SEO-friendly structure and on-page basics',
         'Fast, mobile-first performance'],
   1, true),
  ('Airvana Foundation', 'airvana-foundation',
   'A warm, credible website for a foundation — communicating its mission and impact while making it effortless for visitors to connect and contribute.',
   array['Website Development','UI/UX','Non-profit'],
   'assets/img/proj-airvana.webp', 'https://www.airvanafoundation.com',
   array['Responsive website — designed and built end to end',
         'Mission-led UI/UX with storytelling-first layouts',
         'SEO-friendly structure and on-page basics',
         'Fast, mobile-first performance'],
   2, true)
on conflict (slug) do nothing;

-- ---------- services ----------
insert into public.services (title, slug, description, deliverables, sort_order, is_published)
values
  ('Website Development', 'web-development',
   'Fast, responsive, SEO-ready websites — designed and built end to end.',
   array['Custom design, no bloated templates','Mobile-first responsive build','SEO-friendly structure','Launch + handover support'], 1, true),
  ('UI/UX Design', 'ui-ux',
   'Interfaces that look sharp and feel effortless — researched, wireframed, and polished.',
   array['User research & flows','Wireframes to hi-fi UI','Design systems','Clickable prototypes'], 2, true),
  ('App Development', 'app-development',
   'Mobile apps that launch clean and scale — from idea to app store.',
   array['iOS & Android builds','Clean, maintainable code','Backend & database setup','Store submission support'], 3, true),
  ('SEO', 'seo',
   'Get found on Google — technical fixes, content structure, and ongoing growth.',
   array['Technical SEO audit','On-page optimisation','Local SEO setup','Monthly reporting'], 4, true),
  ('Social Media Management', 'social-media',
   'Content that keeps your brand active and growing — planned, designed, posted.',
   array['Content calendar','Designs & creatives','Posting & scheduling','Growth reporting'], 5, true),
  ('Video Editing', 'video-editing',
   'Scroll-stopping edits for reels, ads, and brand films.',
   array['Reels & shorts','Brand films','Ad creatives','Subtitles & sound design'], 6, true)
on conflict (slug) do nothing;

-- ---------- faqs ----------
insert into public.faqs (question, answer, sort_order, is_published)
values
  ('What services does KnownLabs offer?',
   'We''re a full-stack digital agency: website development, UI/UX design, app development, SEO, social media management, and video editing — all under one roof, so you never juggle multiple vendors.', 1, true),
  ('How much does a website cost?',
   'Every project is scoped on what you need — pages, features, and timeline. Tell us about your project on WhatsApp or through the contact form and we''ll send a clear, itemised quote before anything starts.', 2, true),
  ('How long does a typical project take?',
   'Timelines depend on scope — a simple site moves faster than a custom app. We''ll give you an honest estimate before we start, and keep you updated throughout.', 3, true),
  ('Do you work with clients outside Bengaluru?',
   'Yes. We''re based in Bengaluru, India, and work with clients anywhere — the whole process (discovery, design reviews, launch) runs smoothly over calls and WhatsApp.', 4, true),
  ('Will my website rank on Google?',
   'Every website we build is SEO-ready: fast loading, mobile-first, and structured so search engines can read it. For ongoing growth we offer SEO as a dedicated service.', 5, true),
  ('Do you provide support after launch?',
   'Yes — we help with launch and handover, and we offer ongoing maintenance plans for updates and improvements after go-live.', 6, true),
  ('Who will work on my project?',
   'You work directly with our founder — no layers of account managers. You always know who''s building your brand.', 7, true);

-- testimonials: intentionally left empty — add real client reviews via the admin panel.

-- ---------- blogs ----------
insert into public.blogs (title, slug, excerpt, content, category, author, read_time, sort_order, is_published, published_at)
values
  (
    'How Much Does a Custom Business Website Cost in India?',
    'custom-website-cost-india',
    'A transparent breakdown of what drives website pricing in India — from single-page launches to custom-designed multi-page builds with SEO.',
    E'If you ask three agencies for a website quote, you will often get three wildly different numbers. That happens because most quotes mix up template installs with custom engineering.\n\n## What actually drives the cost\n- **Scope & page count**: A focused 1-page launch site takes days, while a 6–10 page brand site with custom layouts and service playbooks takes weeks.\n- **Custom UI/UX vs templates**: Copy-pasted themes save time upfront but hurt speed, mobile usability, and brand trust.\n- **Integrations & CMS**: Contact forms, WhatsApp routing, booking links, and an admin panel for editing content add real engineering value.\n- **Technical SEO & performance**: Clean semantic HTML, compressed WebP imagery, fast Core Web Vitals, and structured metadata.\n\n## How to avoid overpaying\nStart with the pages that directly win customers: a clear homepage, service breakdown, real proof of work, and frictionless contact. At KnownLabs, we scope every project with an itemised quote before a single line of code is written.',
    'Website Development',
    'Jatin Singh',
    '4 min read',
    1,
    true,
    now() - interval '20 days'
  ),
  (
    '5 UI/UX Mistakes That Quietly Kill Conversions on Small Business Sites',
    'ui-ux-mistakes-killing-conversions',
    'Your website can look modern and still lose leads every day. Here are the five friction points we fix most often for growing brands.',
    E'Most business websites do not fail because they look ugly — they fail because visitors cannot figure out what you do or what to click in the first five seconds.\n\n## 1. Vague headlines instead of clear value\nVisitors should immediately know **who you help, what you offer, and where you operate** without scrolling.\n\n## 2. Hidden or weak calls to action\nIf a prospect has to hunt for your WhatsApp button or contact form, they bounce. Every key section needs a natural next step.\n\n## 3. Slow, uncompressed images\nHeavy multi-megabyte PNGs stall mobile connections. Converting assets to WebP and lazy-loading below-the-fold media keeps pages snappy.\n\n## 4. Designing for desktop, ignoring mobile\nOver 70% of local service searches happen on phones. Tap targets, readable font sizes, and clean mobile menus are non-negotiable.\n\n## 5. Zero proof of real work\nReal screenshots, deliverables, and straightforward answers to pricing/timeline questions build trust faster than generic stock photos.',
    'UI/UX Design',
    'Jatin Singh',
    '4 min read',
    2,
    true,
    now() - interval '15 days'
  ),
  (
    'Local SEO Checklist for Bengaluru Businesses: Rank Higher on Google',
    'local-seo-checklist-bengaluru',
    'A practical, no-jargon SEO checklist to help clinics, startups, and local businesses across Bengaluru show up when customers search.',
    E'A great website is only half the equation. If local customers searching on Google cannot find you on page one, your competitors win the call.\n\n## Start with clean on-page structure\n- **Unique title & meta description** on every page targeting what customers actually search.\n- **One clear H1 per page** supported by descriptive H2 subheadings.\n- **Fast mobile load speed** and valid `robots.txt` + `sitemap.xml` so search engines index every route.\n\n## Strengthen your local signals\n- **Google Business Profile**: Keep your Bengaluru address, categories, hours, photos, and WhatsApp/phone number 100% consistent with your website.\n- **Dedicated service pages**: Instead of cramming every offering onto one page, give each core service clear copy and FAQs.\n- **Real project & client proof**: Case studies tailored to local industries (healthcare, non-profits, retail) attract high-intent organic traffic.',
    'SEO',
    'Jatin Singh',
    '5 min read',
    3,
    true,
    now() - interval '10 days'
  ),
  (
    'Website vs Mobile App: Which Should Your Startup Build First?',
    'website-vs-mobile-app-startup',
    'Before spending months building an iOS and Android app, use this practical framework to decide whether a fast web app or native mobile build comes first.',
    E'Founders often come to us asking for an iOS and Android app on day one. Sometimes a mobile app is the right call — and sometimes a fast, mobile-first website gets you to revenue in a quarter of the time.\n\n## Build a website or web app first when:\n- **Discovery happens via Google or links**: Nobody downloads an app just to learn what your business does or book an intro call.\n- **You are validating demand**: Shipping a responsive web product lets you test pricing and messaging immediately without app store review delays.\n\n## Build a mobile app first when:\n- **Daily habit & push notifications matter**: Delivery tracking, fitness, loyalty, or field-team workflows benefit from living on the home screen.\n- **Device hardware is core**: Offline sync, camera workflows, GPS background tracking, or biometric access.\n\n## The hybrid path\nMany successful brands launch with a conversion-focused website + backend API first, then reuse that same backend when rolling out their mobile app.',
    'App Development',
    'Jatin Singh',
    '4 min read',
    4,
    true,
    now() - interval '5 days'
  ),
  (
    'Why Short-Form Reels Outperform Static Posts for Brand Growth',
    'short-form-reels-brand-hook-guide',
    'How to structure a 30-second reel with a sharp visual hook, clean subtitles, and pacing that turns casual scrollers into inquiries.',
    E'Static graphics still keep your grid looking tidy, but **short-form video is where organic reach happens** on Instagram and YouTube Shorts.\n\n## The 3-part 30-second reel formula\n- **0–3 seconds (The Hook)**: Open with the exact problem your customer cares about — bold on-screen text and immediate motion, never a slow logo intro.\n- **3–22 seconds (The Value)**: Show one concrete insight, behind-the-scenes build, or transformation using tight jump cuts and readable captions.\n- **22–30 seconds (The Action)**: End with one clear prompt — comment a keyword, visit the link in bio, or message on WhatsApp.\n\n## Production details that separate pros from amateurs\nClean audio levels, consistent brand typography for subtitles, and rhythm-matched cuts keep retention high even when viewers watch on mute.',
    'Social Media & Video',
    'Jatin Singh',
    '3 min read',
    5,
    true,
    now() - interval '2 days'
  )
on conflict (slug) do nothing;

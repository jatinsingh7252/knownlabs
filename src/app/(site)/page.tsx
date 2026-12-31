import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  getFaqs,
  getProjects,
  getServices,
  getTestimonials,
  SITE_URL,
  waLink,
} from "@/lib/supabase";
import {
  CountUp,
  HeroSpotlight,
  HeroWordRotator,
  MaskReveal,
  Reveal,
} from "@/components/MotionPrimitives";
import { HeroBauhausMural } from "@/components/HeroBauhausMural";
import { CraftStudioShowcase } from "@/components/CraftStudioShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ContactForm } from "@/components/ContactForm";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "KnownLabs — Web Development, UI/UX & SEO Agency Bengaluru",
  description:
    "KnownLabs is a full-stack digital agency in Bengaluru building custom websites, mobile apps, UI/UX design, SEO, social media, and video editing.",
  alternates: { canonical: "/" },
  openGraph: {
    url: `${SITE_URL}/`,
    title: "KnownLabs — Web Development, UI/UX & SEO Agency Bengaluru",
    description:
      "KnownLabs is a full-stack digital agency in Bengaluru building custom websites, mobile apps, UI/UX design, SEO, social media, and video editing.",
    images: [
      {
        url: "/assets/img/og-image.png",
        width: 1200,
        height: 630,
        alt: "KnownLabs — Full-Stack Digital Agency, Bengaluru",
      },
    ],
  },
  twitter: {
    title: "KnownLabs — Web Development, UI/UX & SEO Agency Bengaluru",
    description:
      "KnownLabs is a full-stack digital agency in Bengaluru building custom websites, mobile apps, UI/UX design, SEO, social media, and video editing.",
    images: ["/assets/img/og-image.png"],
  },
};

const COMPARE_ROWS: [string, string, string][] = [
  [
    "Who builds it",
    "Handed off to junior freelancers",
    "Founder-led senior team",
  ],
  [
    "Design + tech + growth",
    "Three separate vendors who blame each other",
    "All six crafts under one roof",
  ],
  [
    "Communication",
    "Account managers & slow ticket queues",
    "Direct on WhatsApp — reply within 24 hrs",
  ],
  [
    "Code & speed",
    "Bloated templates that crawl on mobile",
    "Custom-built, fast, SEO-ready",
  ],
  [
    "Pricing & scope",
    "Vague retainers & surprise add-ons",
    "Clear, itemised quote before we start",
  ],
];

const CHECK_ICON = (
  <span className="ic">
    <svg viewBox="0 0 24 24">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  </span>
);

const ARROW_ICON = (
  <span className="ic">
    <svg viewBox="0 0 24 24">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  </span>
);

export default async function HomePage() {
  const [services, projects, testimonials, faqs] = await Promise.all([
    getServices(),
    getProjects(),
    getTestimonials(),
    getFaqs(),
  ]);

  const topProjects = projects.slice(0, 2);
  const topFaqs = faqs.slice(0, 5);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#organization`,
        name: "KnownLabs",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/assets/img/logo-k.png`,
        image: `${SITE_URL}/assets/img/og-image.png`,
        description:
          "KnownLabs is a full-stack digital agency in Bengaluru, India — websites, UI/UX design, mobile apps, SEO, social media management, and video editing under one roof.",
        telephone: "+919835059241",
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "10:00",
          closes: "19:00",
        },
        serviceType: [
          "Website Development",
          "UI/UX Design",
          "App Development",
          "SEO Optimization",
          "Social Media Management",
          "Video Editing",
        ],
        founder: {
          "@type": "Person",
          name: "Jatin Singh",
          url: `${SITE_URL}/founder`,
        },
        sameAs: [
          "https://www.instagram.com/knownlabs.in",
          "https://www.linkedin.com/in/dev-jatinsingh/",
        ],
        areaServed: "IN",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "KnownLabs",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ============ HERO ============ */}
      <HeroSpotlight className="hlite" id="home">
        <div className="wrap hlite-inner">
          <div className="hlite-top">
            <span>KNOWNLABS — BENGALURU, INDIA</span>
            <span className="hlite-status">
              <i /> Accepting New Projects · 2027
            </span>
          </div>

          <div className="hlite-head">
            <div className="hlite-hero-copy">
              <div className="hero-rotator-bar">
                <span>One studio for</span>
                <HeroWordRotator />
              </div>
              <h1>
                <MaskReveal>We craft digital</MaskReveal>{" "}
                <MaskReveal delay={0.07}>brands built to get</MaskReveal>{" "}
                <MaskReveal delay={0.14}>
                  <span className="it">Known.</span>
                </MaskReveal>
              </h1>
            </div>

            <div className="hlite-hero-side">
              <Reveal immediate delay={0.16}>
                <p className="lede">
                  One senior founder-led team for{" "}
                  <strong>
                    websites, apps, UI/UX, SEO, social media &amp; video
                    editing
                  </strong>
                  . Planned, engineered, and shipped under one roof — zero
                  freelancer handoffs.
                </p>
              </Reveal>
              <Reveal immediate delay={0.22} className="hlite-cta-row">
                <a
                  className="btn btn-primary"
                  href={waLink("Hi KnownLabs! I want to discuss a project.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Start a Project {ARROW_ICON}
                </a>
                <a className="btn btn-ghost" href="#work">
                  Selected work
                </a>
                <span className="hand-note hlite-hand">one senior roof</span>
              </Reveal>
            </div>
          </div>
        </div>

        <HeroBauhausMural />

        <div className="wrap">
          <Reveal immediate delay={0.24} className="hlite-stats">
            <div className="hstat">
              <b>
                <CountUp target={6} />
              </b>
              <span>Services under one roof</span>
            </div>
            <div className="hstat">
              <b>
                <CountUp target={24} suffix="h" />
              </b>
              <span>Direct founder response</span>
            </div>
            <div className="hstat">
              <b>1</b>
              <span>Partner from idea to launch</span>
            </div>
            <div className="hstat">
              <b>
                <CountUp target={100} suffix="%" />
              </b>
              <span>Custom-built design</span>
            </div>
          </Reveal>
        </div>
      </HeroSpotlight>

      {/* ============ MARQUEE ============ */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>
            Web Development <i>✦</i> UI/UX Design <i>✦</i> App Development{" "}
            <i>✦</i> SEO <i>✦</i> Social Media <i>✦</i> Video Editing <i>✦</i>{" "}
            Branding <i>✦</i>
          </span>
          <span>
            Web Development <i>✦</i> UI/UX Design <i>✦</i> App Development{" "}
            <i>✦</i> SEO <i>✦</i> Social Media <i>✦</i> Video Editing <i>✦</i>{" "}
            Branding <i>✦</i>
          </span>
        </div>
      </div>

      {/* ============ SERVICES (INTERACTIVE STUDIO SHOWCASE) ============ */}
      <section className="block" id="services">
        <div className="wrap">
          <Reveal className="sec-head">
            <div className="kicker">What we do</div>
            <h2>
              Six crafts, <span className="grad">one roof.</span>
            </h2>
            <p>
              Pick a single service or hand us the whole journey — click any
              craft below to inspect deliverables, or view the full playbook.
            </p>
          </Reveal>

          <Reveal>
            <CraftStudioShowcase services={services} />
          </Reveal>

          <Reveal className="center-row">
            <Link className="btn btn-ghost" href="/services">
              View all services {ARROW_ICON}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============ WORK ============ */}
      <section className="block band-stone" id="work">
        <div className="wrap">
          <Reveal className="sec-head">
            <div className="kicker">Selected Work</div>
            <h2>
              Work we&apos;re <span className="grad">proud of.</span>
            </h2>
            <p>
              Real projects for real businesses — each one crafted end to end.
            </p>
          </Reveal>

          <div>
            {topProjects.map((p, i) => {
              const img = p.image || p.image_url || "";
              return (
                <Reveal
                  key={p.id || p.slug}
                  as="article"
                  className={`feat${i % 2 ? " flip" : ""}`}
                >
                  <div className="fcol">
                    {p.categories?.length ? (
                      <div className="work-tags">
                        {p.categories.map((c) => (
                          <span key={c}>{c}</span>
                        ))}
                      </div>
                    ) : null}
                    <div className="fmedia">
                      {img ? (
                        <img
                          src={img}
                          alt={p.title}
                          loading="lazy"
                          decoding="async"
                        />
                      ) : null}
                    </div>
                  </div>
                  <div className="fbody">
                    <div className="kicker">Case 0{i + 1}</div>
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    {p.challenge || p.outcome ? (
                      <div className="case-notes">
                        {p.challenge ? (
                          <div>
                            <strong>Challenge:</strong> {p.challenge}
                          </div>
                        ) : null}
                        {p.outcome ? (
                          <div>
                            <strong>Outcome:</strong> {p.outcome}
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                    {p.deliverables?.length ? (
                      <ul className="fdelivs">
                        {p.deliverables.map((d) => (
                          <li key={d}>
                            {CHECK_ICON}
                            {d}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <div className="fmeta">
                      {p.live_url ? (
                        <a
                          className="work-link"
                          href={p.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Visit live site {ARROW_ICON}
                        </a>
                      ) : null}
                      <Link className="work-link" href="/projects">
                        More work {ARROW_ICON}
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="center-row">
            <Link className="btn btn-ghost" href="/projects">
              View all projects {ARROW_ICON}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============ WHY KNOWNLABS ============ */}
      <section className="block">
        <div className="wrap">
          <Reveal className="darkband">
            <div className="kicker">Why KnownLabs</div>
            <h2>
              One partner.{" "}
              <span style={{ color: "var(--lime)" }}>Zero chaos.</span>
            </h2>
            <p>
              Most businesses juggle a designer here, a developer there, and a
              marketer somewhere else. We replace that mess with one senior team
              that owns your entire digital presence.
            </p>
            <div className="wdiff">
              <Reveal delay={0.04} className="wdiff-item">
                <b>
                  <i>01</i>Designed &amp; built together
                </b>
                <p>
                  Design, technology, and growth are planned as one system from
                  day one — never bolted on afterwards.
                </p>
              </Reveal>
              <Reveal delay={0.1} className="wdiff-item">
                <b>
                  <i>02</i>Founder-led, senior only
                </b>
                <p>
                  You work directly with the founder. No account managers, no
                  juniors learning on your budget.
                </p>
              </Reveal>
              <Reveal delay={0.16} className="wdiff-item">
                <b>
                  <i>03</i>Built to convert
                </b>
                <p>
                  Pretty is table stakes. Every page is engineered around one
                  question: does it move your business forward?
                </p>
              </Reveal>
              <Reveal delay={0.22} className="wdiff-item">
                <b>
                  <i>04</i>Honest &amp; transparent
                </b>
                <p>
                  Clear quotes, realistic timelines, straight answers. If
                  something won&apos;t work for you, we say so upfront.
                </p>
              </Reveal>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ COMPARE ============ */}
      <section className="block" id="compare">
        <div className="wrap">
          <Reveal className="sec-head">
            <div className="kicker">The difference</div>
            <h2>
              KnownLabs vs <span className="grad">typical agencies.</span>
            </h2>
            <p>
              <span className="hand-note">
                stop paying the multi-vendor tax →
              </span>
            </p>
          </Reveal>
          <Reveal className="cmp-wrap arch-panel">
            <span className="arch-node tl" aria-hidden="true" />
            <span className="arch-node tr" aria-hidden="true" />
            <span className="arch-node bl" aria-hidden="true" />
            <span className="arch-node br" aria-hidden="true" />
            <table className="cmp-table">
              <thead>
                <tr>
                  <th>What matters</th>
                  <th>Typical agencies</th>
                  <th className="col-kl">KnownLabs.</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map(([label, bad, good]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td data-label="Typical agencies">
                      <span className="cmp-cell">
                        <span className="cmp-x" aria-hidden="true">
                          ✕
                        </span>
                        <span>{bad}</span>
                      </span>
                    </td>
                    <td className="col-kl" data-label="KnownLabs">
                      <span className="cmp-cell">
                        <span className="cmp-chk" aria-hidden="true">
                          ✓
                        </span>
                        <span>{good}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      {/* ============ TESTIMONIALS (hidden if empty) ============ */}
      {testimonials.length > 0 ? (
        <section className="block" id="testimonials">
          <div className="wrap">
            <Reveal className="sec-head center">
              <div className="kicker">Testimonials</div>
              <h2>
                What clients <span className="grad">say.</span>
              </h2>
            </Reveal>
            <div className="testi-grid">
              {testimonials.map((t) => {
                const initials = (t.name || "?")
                  .trim()
                  .split(/\s+/)
                  .map((w) => w[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase();
                const stars = Math.max(1, Math.min(5, t.rating || 5));
                return (
                  <Reveal key={t.id || t.name} className="testi">
                    <div
                      className="stars"
                      aria-label={`${stars} out of 5 stars`}
                    >
                      {Array.from({ length: stars }).map((_, idx) => (
                        <svg key={idx} viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                        </svg>
                      ))}
                    </div>
                    <p>“{t.quote}”</p>
                    <div className="who">
                      <div className="ava" aria-hidden="true">
                        {initials}
                      </div>
                      <div>
                        <b>{t.name}</b>
                        <span>
                          {[t.role, t.company].filter(Boolean).join(" · ")}
                        </span>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      {/* ============ FAQ ============ */}
      <section className="block" id="faq" style={{ paddingTop: "40px" }}>
        <div className="wrap">
          <Reveal className="sec-head center">
            <div className="kicker">FAQ</div>
            <h2>
              Questions, <span className="grad">answered.</span>
            </h2>
          </Reveal>
          <FaqAccordion faqs={topFaqs} />
          <Reveal className="center-row">
            <Link className="btn btn-ghost" href="/faq">
              All FAQs {ARROW_ICON}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section className="block" id="contact">
        <div className="wrap">
          <Reveal className="sec-head center">
            <div className="kicker">Contact</div>
            <h2>
              Let&apos;s build something{" "}
              <span className="grad">worth knowing.</span>
            </h2>
            <p>
              Tell us about your project — we personally read and reply to every
              inquiry.
            </p>
          </Reveal>

          <Reveal className="ccard">
            <div className="ccard-side">
              <div className="kicker">Get in touch</div>
              <h3>
                Talk to us <span className="it">directly.</span>
              </h3>
              <p>
                Fastest response on WhatsApp — or send the form and we&apos;ll
                get back to you personally.
              </p>
              <div className="c-list">
                <div className="c-row">
                  <span className="ic" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
                    </svg>
                  </span>
                  <div className="c-row-txt">
                    <b>Call / WhatsApp</b>
                    <span>
                      <a
                        href="tel:+919835059241"
                        style={{
                          textDecoration: "underline",
                          textUnderlineOffset: "3px",
                        }}
                      >
                        +91 98350 59241
                      </a>
                    </span>
                  </div>
                </div>
                <div className="c-row">
                  <span className="ic" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div className="c-row-txt">
                    <b>Based in</b>
                    <span>Bengaluru, India · working across India</span>
                  </div>
                </div>
                <div className="c-row">
                  <span className="ic" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                      <path d="M2 12h20" />
                    </svg>
                  </span>
                  <div className="c-row-txt">
                    <b>Availability</b>
                    <span>Now accepting project inquiries</span>
                  </div>
                </div>
              </div>
              <a
                className="btn btn-amber ccard-wa"
                href={waLink("Hi KnownLabs! I want to discuss a project.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp {ARROW_ICON}
              </a>
              <div className="ccard-badges">
                <span>Replies within 24 hrs</span>
                <span>Free intro call</span>
              </div>
            </div>

            <Suspense
              fallback={
                <div className="ccard-form">
                  <p>Loading inquiry form…</p>
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </Reveal>
        </div>
      </section>
    </>
  );
}

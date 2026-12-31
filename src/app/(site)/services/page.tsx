import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getServices, SITE_URL, waLink } from "@/lib/supabase";
import { MaskReveal, Reveal } from "@/components/MotionPrimitives";
import { ServicesIndex } from "@/components/ServicesIndex";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Digital Agency Services in Bengaluru — KnownLabs",
  description:
    "Explore KnownLabs agency services in Bengaluru: custom web development, UI/UX design, mobile apps, technical SEO, social media management, and video editing.",
  alternates: { canonical: "/services" },
  openGraph: {
    url: `${SITE_URL}/services`,
    title: "Digital Agency Services in Bengaluru — KnownLabs",
    description:
      "Explore KnownLabs agency services in Bengaluru: custom web development, UI/UX design, mobile apps, technical SEO, social media management, and video editing.",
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
    title: "Digital Agency Services in Bengaluru — KnownLabs",
    description:
      "Explore KnownLabs agency services in Bengaluru: custom web development, UI/UX design, mobile apps, technical SEO, social media management, and video editing.",
    images: ["/assets/img/og-image.png"],
  },
};

const CHECK_SVG = (
  <svg viewBox="0 0 24 24">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const ARROW_SVG = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

export default async function ServicesPage() {
  const services = await getServices();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "KnownLabs Services",
        url: `${SITE_URL}/services`,
        itemListElement: services.map((s, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Service",
            name: s.title,
            provider: { "@type": "Organization", name: "KnownLabs" },
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* INDEX HERO */}
      <header className="idx-hero">
        <div className="wrap">
          <Reveal immediate>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Services</span>
            </nav>
          </Reveal>
          <Reveal immediate className="idx-count">
            02 / SERVICES — 0{services.length} DISCIPLINES
          </Reveal>
          <h1>
            <MaskReveal>Everything your brand</MaskReveal>{" "}
            <MaskReveal delay={0.07}>
              needs, <span className="n">under one roof.</span>
            </MaskReveal>
          </h1>
          <Reveal immediate delay={0.1}>
            <p className="sub">
              Tap a service to see what&apos;s inside. Pick one — or hand us
              the whole journey from brand to growth.
            </p>
          </Reveal>
        </div>
      </header>

      <section className="block" style={{ paddingTop: "30px" }}>
        <div className="wrap">
          <ServicesIndex services={services} />
        </div>
      </section>

      {/* BUNDLES */}
      <section className="block">
        <div className="wrap">
          <Reveal className="darkband">
            <div className="kicker">Bundles</div>
            <h2>
              Better <span style={{ color: "var(--lime)" }}>together.</span>
            </h2>
            <p>
              Most clients combine services. These are the combos that work
              hardest — ask us for a bundled quote.
            </p>
            <div className="bundle-grid">
              <div className="bundle">
                <div className="bnum">Bundle — 01</div>
                <h3>Launch Pack</h3>
                <p>
                  Brand identity + website + basic SEO. Everything a new business
                  needs to launch looking established.
                </p>
                <ul>
                  <li>{CHECK_SVG}Logo &amp; brand basics</li>
                  <li>{CHECK_SVG}Full website, SEO-ready</li>
                  <li>{CHECK_SVG}Social profiles setup</li>
                  <li>{CHECK_SVG}Typical timeline: 1–2 weeks</li>
                </ul>
                <div className="bundle-cta">
                  <Link
                    className="bundle-link"
                    href="/?service=Website%20Development&bundle=Launch%20Pack#contact"
                  >
                    Request Launch Pack quote {ARROW_SVG}
                  </Link>
                </div>
              </div>

              <div className="bundle">
                <div className="bnum">Bundle — 02</div>
                <h3>Growth Engine</h3>
                <p>
                  Website + ongoing SEO + social media. For brands ready to turn
                  their site into a customer machine.
                </p>
                <ul>
                  <li>{CHECK_SVG}Conversion-focused website</li>
                  <li>{CHECK_SVG}Monthly SEO &amp; content</li>
                  <li>{CHECK_SVG}Social media management</li>
                  <li>{CHECK_SVG}Launch in 2–4 weeks + monthly growth</li>
                </ul>
                <div className="bundle-cta">
                  <Link
                    className="bundle-link"
                    href="/?service=SEO&bundle=Growth%20Engine#contact"
                  >
                    Request Growth Engine quote {ARROW_SVG}
                  </Link>
                </div>
              </div>

              <div className="bundle">
                <div className="bnum">Bundle — 03</div>
                <h3>Content Studio</h3>
                <p>
                  Social media + video editing. A steady stream of
                  scroll-stopping content without lifting a finger.
                </p>
                <ul>
                  <li>{CHECK_SVG}Content calendar &amp; strategy</li>
                  <li>{CHECK_SVG}Reels, shorts &amp; creatives</li>
                  <li>{CHECK_SVG}Posting &amp; scheduling</li>
                  <li>{CHECK_SVG}Ongoing weekly turnaround</li>
                </ul>
                <div className="bundle-cta">
                  <Link
                    className="bundle-link"
                    href="/?service=Video%20Editing&bundle=Content%20Studio#contact"
                  >
                    Request Content Studio quote {ARROW_SVG}
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ENGAGEMENT MODELS */}
      <section className="block" style={{ paddingTop: "10px" }}>
        <div className="wrap">
          <Reveal className="sec-head" style={{ marginBottom: "42px" }}>
            <div className="kicker">Engagement Models</div>
            <h2>
              Two clear ways <span className="grad">to work together.</span>
            </h2>
            <p>
              Start with a focused fixed-scope build or partner with us monthly
              for ongoing growth.
            </p>
          </Reveal>
          <div className="engage-grid">
            <Reveal className="engage-card featured">
              <div className="kicker">Fixed Scope</div>
              <h3>Project Sprint (Build &amp; Launch)</h3>
              <p>
                Best for businesses launching a new website, redesigning a
                product UI, or shipping a custom MVP with itemised pricing.
              </p>
              <ul>
                <li>
                  <span className="ic">{CHECK_SVG}</span>
                  Itemised deliverables &amp; clear milestones before kickoff
                </li>
                <li>
                  <span className="ic">{CHECK_SVG}</span>
                  Staging preview link so you test every screen live
                </li>
                <li>
                  <span className="ic">{CHECK_SVG}</span>
                  Full source code, SEO setup &amp; launch handover
                </li>
              </ul>
              <Link
                className="btn btn-primary"
                href="/?bundle=Project%20Sprint#contact"
              >
                Scope a project sprint
              </Link>
            </Reveal>

            <Reveal className="engage-card" delay={0.08}>
              <div className="kicker">Ongoing Partner</div>
              <h3>Monthly Growth Retainer</h3>
              <p>
                Best for established brands that want continuous technical SEO,
                website iteration, social content, and short-form video.
              </p>
              <ul>
                <li>
                  <span className="ic">{CHECK_SVG}</span>
                  Dedicated content, reels &amp; monthly SEO execution
                </li>
                <li>
                  <span className="ic">{CHECK_SVG}</span>
                  Direct founder WhatsApp channel — zero ticket queues
                </li>
                <li>
                  <span className="ic">{CHECK_SVG}</span>
                  Transparent monthly performance &amp; roadmap review
                </li>
              </ul>
              <Link
                className="btn btn-ghost"
                href="/?service=SEO&bundle=Monthly%20Retainer#contact"
              >
                Discuss a retainer
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="block">
        <div className="wrap">
          <Reveal className="sec-head" style={{ marginBottom: "50px" }}>
            <div className="kicker">How we work</div>
            <h2>
              From first call to <span className="grad">launch.</span>
            </h2>
          </Reveal>
          <div className="proc">
            <Reveal className="pstep" delay={0}>
              <div className="pdot">01</div>
              <h3>Discover</h3>
              <p>
                We dig into your brand, goals, and audience — then map the
                fastest route to getting known.
              </p>
            </Reveal>
            <Reveal className="pstep" delay={0.05}>
              <div className="pdot">02</div>
              <h3>Design</h3>
              <p>
                Real designs you can click and critique. We iterate until it
                feels unmistakably yours.
              </p>
            </Reveal>
            <Reveal className="pstep" delay={0.1}>
              <div className="pdot">03</div>
              <h3>Build</h3>
              <p>
                Clean code, SEO-ready structure, tested everywhere. Preview
                links keep you in the loop.
              </p>
            </Reveal>
            <Reveal className="pstep" delay={0.15}>
              <div className="pdot">04</div>
              <h3>Launch &amp; grow</h3>
              <p>
                We ship, support, and keep improving — SEO, content, and updates
                that compound.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* BIG CTA */}
      <section>
        <div className="wrap">
          <Reveal>
            <a
              className="big-cta"
              href={waLink("Hi KnownLabs! I want to discuss a project.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="bc-kicker">Not sure which service you need?</div>
              <h2>
                Get a free consultation. <span className="arr">↗</span>
              </h2>
              <p>
                Describe your goal — we&apos;ll tell you honestly what it
                takes. No upsell, no jargon.
              </p>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}

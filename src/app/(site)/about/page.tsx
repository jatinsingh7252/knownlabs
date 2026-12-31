import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, waLink } from "@/lib/supabase";
import { CountUp, MaskReveal, Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About KnownLabs — Founder-Led Digital Agency Bengaluru",
  description:
    "Meet KnownLabs, a Bengaluru digital agency led directly by its founder — offering custom websites, UI/UX, mobile apps, SEO, and growth under one roof.",
  alternates: { canonical: "/about" },
  openGraph: {
    url: `${SITE_URL}/about`,
    title: "About KnownLabs — Founder-Led Digital Agency Bengaluru",
    description:
      "Meet KnownLabs, a Bengaluru digital agency led directly by its founder — offering custom websites, UI/UX, mobile apps, SEO, and growth under one roof.",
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
    title: "About KnownLabs — Founder-Led Digital Agency Bengaluru",
    description:
      "Meet KnownLabs, a Bengaluru digital agency led directly by its founder — offering custom websites, UI/UX, mobile apps, SEO, and growth under one roof.",
    images: ["/assets/img/og-image.png"],
  },
};

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        name: "About KnownLabs",
        url: `${SITE_URL}/about`,
        description:
          "Meet KnownLabs, a Bengaluru digital agency led directly by its founder — offering custom websites, UI/UX, mobile apps, SEO, and growth under one roof.",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "About Us", item: `${SITE_URL}/about` },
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

      {/* MANIFESTO HERO */}
      <header className="mani-hero">
        <div className="wash" />
        <div className="wrap">
          <Reveal immediate>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">About Us</span>
            </nav>
          </Reveal>
          <Reveal immediate className="mani-eyebrow">
            01 / ABOUT KNOWNLABS
          </Reveal>
          <h1>
            <MaskReveal>A digital studio built</MaskReveal>{" "}
            <MaskReveal delay={0.07}>for brands that refuse to</MaskReveal>{" "}
            <MaskReveal delay={0.14}>
              <span className="it">blend in.</span>
            </MaskReveal>
          </h1>
          <Reveal immediate delay={0.1} className="mani-meta">
            <div>
              <b>Based in</b>
              <span>Bengaluru, India</span>
            </div>
            <div>
              <b>Working across</b>
              <span>India</span>
            </div>
            <div>
              <b>Focus</b>
              <span>Design · Build · Growth</span>
            </div>
          </Reveal>
        </div>
      </header>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>
            Websites <i>✦</i>
          </span>
          <span>
            UI/UX <i>✦</i>
          </span>
          <span>
            App Development <i>✦</i>
          </span>
          <span>
            SEO <i>✦</i>
          </span>
          <span>
            Social Media <i>✦</i>
          </span>
          <span>
            Video Editing <i>✦</i>
          </span>
          <span>
            Branding <i>✦</i>
          </span>
          <span>
            Websites <i>✦</i>
          </span>
          <span>
            UI/UX <i>✦</i>
          </span>
          <span>
            App Development <i>✦</i>
          </span>
          <span>
            SEO <i>✦</i>
          </span>
          <span>
            Social Media <i>✦</i>
          </span>
          <span>
            Video Editing <i>✦</i>
          </span>
          <span>
            Branding <i>✦</i>
          </span>
        </div>
      </div>

      {/* STORY */}
      <section className="block">
        <div className="wrap">
          <div className="split">
            <Reveal className="split-sticky">
              <div className="kicker">Our story</div>
              <h2>
                One partner instead of{" "}
                <span className="grad">five vendors.</span>
              </h2>
              <p>Why KnownLabs exists — in three short paragraphs.</p>
            </Reveal>
            <div className="split-body">
              <Reveal>
                <p className="lead">
                  KnownLabs started with a frustration every business owner knows:
                  you hire a designer, then a developer, then someone for SEO —
                  and spend your weeks project-managing people who&apos;ve never
                  met each other.
                </p>
              </Reveal>
              <Reveal>
                <p className="dropcap">
                  We built the agency we wished existed.{" "}
                  <strong>One team that owns your brand end to end</strong> —
                  the identity, the website, the content, and the growth
                  strategy — led directly by our founder on every project.
                </p>
              </Reveal>
              <Reveal>
                <p>
                  Based in Bengaluru and working with clients across India, we
                  blend <strong>creative craft with technical rigour</strong>:
                  design that looks sharp, engineering that&apos;s solid
                  underneath, and every decision tied to getting your brand
                  known.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="block" style={{ paddingTop: "20px" }}>
        <div className="wrap">
          <Reveal className="sec-head" style={{ marginBottom: "34px" }}>
            <div className="kicker">What we believe</div>
            <h2>
              Four rules we <span className="grad">never break.</span>
            </h2>
          </Reveal>
          <div className="vlist">
            <Reveal className="vrow" delay={0}>
              <div className="vnum">01</div>
              <h3>Craft over shortcuts</h3>
              <p>
                No bloated templates, no copy-paste work. Everything we ship is
                designed and built with care — because your brand deserves
                better than &quot;good enough&quot;.
              </p>
            </Reveal>
            <Reveal className="vrow" delay={0.05}>
              <div className="vnum">02</div>
              <h3>Honesty, always</h3>
              <p>
                Clear quotes, realistic timelines, straight answers. If
                something won&apos;t work for your business, we&apos;ll tell you
                before you pay for it.
              </p>
            </Reveal>
            <Reveal className="vrow" delay={0.1}>
              <div className="vnum">03</div>
              <h3>Built to rank</h3>
              <p>
                Pretty is table stakes. Every website leaves our hands fast,
                mobile-first, and structured so Google can actually find it.
              </p>
            </Reveal>
            <Reveal className="vrow" delay={0.15}>
              <div className="vnum">04</div>
              <h3>Relationships, not transactions</h3>
              <p>
                Launch day is the start, not the end. We support, maintain, and
                grow with the brands we build — for the long run.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* DARK BAND */}
      <section className="block">
        <div className="wrap">
          <Reveal className="darkband">
            <div className="kicker">KnownLabs, in numbers</div>
            <h2>
              Founder-led. <span style={{ color: "var(--lime)" }}>Full stack.</span>
            </h2>
            <p>
              Everything your brand needs — design, technology, and growth —
              handled by one senior team that answers to you directly.
            </p>
            <div className="dstats">
              <div className="dstat">
                <b>
                  <CountUp target={6} />
                </b>
                <span>Services under one roof</span>
              </div>
              <div className="dstat">
                <b>
                  <CountUp target={24} suffix="h" />
                </b>
                <span>Direct founder response</span>
              </div>
              <div className="dstat">
                <b>1</b>
                <span>Partner from idea to launch</span>
              </div>
              <div className="dstat">
                <b>
                  <CountUp target={100} suffix="%" />
                </b>
                <span>Custom-built design</span>
              </div>
            </div>
          </Reveal>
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
              <div className="bc-kicker">Like how we think?</div>
              <h2>
                Let&apos;s make your brand Known. <span className="arr">↗</span>
              </h2>
              <p>
                Tell us about your brand — we&apos;ll tell you honestly what it
                needs. No pitch decks, no pressure.
              </p>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}

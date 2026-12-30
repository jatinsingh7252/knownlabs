import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, waLink } from "@/lib/supabase";
import { MaskReveal, Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Jatin Singh — Founder & Product Builder at KnownLabs",
  description:
    "Meet Jatin Singh, Founder of KnownLabs in Bengaluru — UI/UX designer, full-stack developer, and MCA candidate at PES University building digital brands.",
  alternates: { canonical: "/founder" },
  openGraph: {
    type: "profile",
    url: `${SITE_URL}/founder`,
    title: "Jatin Singh — Founder & Product Builder at KnownLabs",
    description:
      "Meet Jatin Singh, Founder of KnownLabs in Bengaluru — UI/UX designer, full-stack developer, and MCA candidate at PES University building digital brands.",
    images: [`${SITE_URL}/assets/img/profileimage.jpg`],
  },
  twitter: {
    title: "Jatin Singh — Founder & Product Builder at KnownLabs",
    description:
      "Meet Jatin Singh, Founder of KnownLabs in Bengaluru — UI/UX designer, full-stack developer, and MCA candidate at PES University building digital brands.",
    images: [`${SITE_URL}/assets/img/profileimage.jpg`],
  },
};

const GRAD_CAP_SVG = (
  <svg viewBox="0 0 24 24">
    <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
    <path d="M22 10v6" />
    <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
  </svg>
);

export default function FounderPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: "Jatin Singh",
        jobTitle: "Founder",
        worksFor: { "@type": "Organization", name: "KnownLabs", url: `${SITE_URL}/` },
        url: `${SITE_URL}/founder`,
        image: `${SITE_URL}/assets/img/profileimage.jpg`,
        sameAs: [
          "https://www.linkedin.com/in/dev-jatinsingh/",
          "https://www.instagram.com/knownlabs.in",
        ],
        knowsAbout: [
          "UI/UX Design",
          "Website Development",
          "App Development",
          "Search Engine Optimization",
          "Digital Product Strategy",
        ],
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "PES University, Bengaluru" },
          {
            "@type": "CollegeOrUniversity",
            name: "St. Xavier's College of Management & Technology, Patna",
          },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Founder", item: `${SITE_URL}/founder` },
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

      {/* MAGAZINE HERO */}
      <div className="wrap">
        <div className="mag-hero">
          <div>
            <Reveal immediate>
              <nav className="crumbs" aria-label="Breadcrumb">
                <Link href="/">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Founder</span>
              </nav>
            </Reveal>
            <Reveal immediate className="mag-eyebrow">
              05 / THE FOUNDER
            </Reveal>
            <h1 className="mag-name">
              <MaskReveal>Jatin</MaskReveal>{" "}
              <MaskReveal delay={0.07}>
                <span className="ln2">Singh</span>
              </MaskReveal>
            </h1>
            <Reveal immediate delay={0.1} className="mag-role">
              <span className="hot">Founder, KnownLabs</span>
              <span>Bengaluru, India</span>
              <span>Designer × Technologist</span>
            </Reveal>
            <Reveal immediate delay={0.15}>
              <p className="mag-bio">
                I&apos;m Jatin — a designer who codes and a technologist who
                obsesses over pixels. I started KnownLabs because I kept
                watching good businesses lose to bad websites, disconnected
                freelancers, and marketing that looked nice but converted
                nothing. So I built the agency I wished existed: one team where
                design and technology sit in the same room.
              </p>
            </Reveal>
            <Reveal
              immediate
              delay={0.2}
              className="hlite-ctas"
              style={{ justifyContent: "flex-start", marginTop: "24px" }}
            >
              <a
                className="btn btn-primary"
                href={waLink("Hi Jatin! I want to discuss a project.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Message Jatin
              </a>
              <a
                className="btn btn-ghost"
                href="https://www.linkedin.com/in/dev-jatinsingh/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
              <a
                className="btn btn-ghost"
                href="https://www.instagram.com/knownlabs.in"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram ↗
              </a>
            </Reveal>
          </div>
          <Reveal immediate delay={0.1} className="mag-photo">
            <div className="ph">
              <img
                src="/assets/img/profileimage.jpg"
                alt="Jatin Singh, Founder of KnownLabs"
              />
            </div>
            <div className="tag">Creative · Technical · Entrepreneurial</div>
          </Reveal>
        </div>
      </div>

      {/* PULL QUOTE */}
      <section className="block" style={{ paddingTop: "10px" }}>
        <div className="wrap">
          <Reveal className="quoteband">
            <p>
              &quot;Design decides how it <em>feels.</em> Technology decides how
              far it <em>goes.</em> I build where the two meet.&quot;
            </p>
            <span>— Jatin Singh</span>
          </Reveal>
        </div>
      </section>

      {/* CHAPTERS */}
      <section className="block">
        <div className="wrap">
          <Reveal className="sec-head" style={{ marginBottom: "30px" }}>
            <div className="kicker">The journey</div>
            <h2>
              Chapters, <span className="grad">so far.</span>
            </h2>
          </Reveal>
          <div>
            <Reveal className="chapter">
              <div className="cnum">01</div>
              <div>
                <div className="cwhen">Education — Patna</div>
                <h3>St. Xavier&apos;s College of Management &amp; Technology</h3>
                <p>
                  Undergraduate years where the curiosity started — design,
                  business, and technology all pulling at once. This is where I
                  learned that I didn&apos;t want to pick just one lane.
                </p>
              </div>
            </Reveal>
            <Reveal className="chapter" delay={0.05}>
              <div className="cnum">02</div>
              <div>
                <div className="cwhen">Design experience</div>
                <h3>UI/UX Intern, HHFC Trust</h3>
                <p>
                  A paid internship doing real UI/UX work at <b>hhfc.in</b> —
                  designing for actual users, shipping real screens, and
                  learning that good design is about decisions, not decoration.
                </p>
              </div>
            </Reveal>
            <Reveal className="chapter" delay={0.1}>
              <div className="cnum">03</div>
              <div>
                <div className="cwhen">Client work</div>
                <h3>Real businesses, real stakes</h3>
                <p>
                  Websites and brand work for clients like{" "}
                  <b>Madhukar Clinic &amp; Lung Hospital</b>,{" "}
                  <b>Airvana Foundation</b>, and tiles &amp; ceramics
                  businesses — each one teaching me how design decisions
                  translate into enquiries, trust, and revenue.
                </p>
              </div>
            </Reveal>
            <Reveal className="chapter" delay={0.15}>
              <div className="cnum">04</div>
              <div>
                <div className="cwhen">Now — Bengaluru</div>
                <h3>KnownLabs</h3>
                <p>
                  Currently pursuing my <b>MCA at PES University, Bengaluru</b>{" "}
                  while running KnownLabs — combining formal computer science
                  depth with hands-on agency experience, and building a team
                  around that same mix.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHAT I BRING */}
      <section className="block band-stone">
        <div className="wrap">
          <Reveal className="sec-head" style={{ marginBottom: "30px" }}>
            <div className="kicker">What I bring</div>
            <h2>
              One founder, <span className="grad">six disciplines.</span>
            </h2>
            <p>
              The mix that makes KnownLabs different — every project gets all
              of this, not just one slice.
            </p>
          </Reveal>
          <div>
            {[
              [
                "01",
                "UI/UX",
                "Interfaces grounded in real user behaviour — researched, prototyped, and tested before a line of code.",
              ],
              [
                "02",
                "Branding",
                "Identities with a point of view — logos, colour, type, and voice that make businesses memorable.",
              ],
              [
                "03",
                "Digital Strategy",
                "Connecting the dots between brand, website, content, and growth — one coherent plan, not random tactics.",
              ],
              [
                "04",
                "SEO",
                "Technical foundations and content structure that help the right people find you on Google.",
              ],
              [
                "05",
                "Web & Product Strategy",
                "Websites planned like products — clear user journeys, measurable goals, and room to grow.",
              ],
              [
                "06",
                "Data & Technology",
                "Databases, analytics, and AI/ML fundamentals — so decisions are driven by evidence, not hunches.",
              ],
            ].map(([num, title, desc], i) => (
              <Reveal key={num} className="skillrow" delay={i * 0.04}>
                <h3>
                  <span className="n">{num}</span> {title}
                </h3>
                <p>{desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="block">
        <div className="wrap">
          <Reveal className="sec-head" style={{ marginBottom: "30px" }}>
            <div className="kicker">Education</div>
            <h2>
              Always <span className="grad">learning.</span>
            </h2>
          </Reveal>
          <div>
            <Reveal className="edurow">
              <div className="eic">{GRAD_CAP_SVG}</div>
              <div>
                <div className="esub">Currently pursuing</div>
                <h3>MCA, PES University — Bengaluru</h3>
                <p>
                  Master of Computer Applications — deepening the engineering
                  side: systems, databases, and applied computing, pursued
                  alongside running KnownLabs.
                </p>
              </div>
            </Reveal>
            <Reveal className="edurow" delay={0.06}>
              <div className="eic">{GRAD_CAP_SVG}</div>
              <div>
                <div className="esub">Undergraduate</div>
                <h3>
                  St. Xavier&apos;s College of Management &amp; Technology —
                  Patna
                </h3>
                <p>
                  Where the mix of business thinking, design curiosity, and
                  technology first came together.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHY + CTA */}
      <section>
        <div className="wrap">
          <Reveal style={{ maxWidth: "760px", padding: "20px 0 10px" }}>
            <div className="kicker">Why KnownLabs</div>
            <p
              style={{
                fontFamily: "var(--font-d)",
                fontSize: "clamp(1.4rem,3vw,2rem)",
                fontWeight: 600,
                lineHeight: 1.45,
                marginTop: "14px",
              }}
            >
              I wanted to build an agency where design and technology don&apos;t
              operate in separate rooms — where a business can go from idea to
              brand, website, and growth strategy{" "}
              <span className="grad">
                without coordinating five disconnected teams.
              </span>
            </p>
          </Reveal>
          <Reveal>
            <a
              className="big-cta"
              href={waLink("Hi Jatin! I want to discuss a project.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="bc-kicker">Want to build something meaningful?</div>
              <h2>
                Talk to Jatin directly. <span className="arr">↗</span>
              </h2>
              <p>
                No pitch decks, no pressure — just an honest conversation about
                what&apos;s possible.
              </p>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}

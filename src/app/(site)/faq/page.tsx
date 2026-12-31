import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getFaqs, SITE_URL, waLink } from "@/lib/supabase";
import { MaskReveal, Reveal } from "@/components/MotionPrimitives";
import { FaqAccordion } from "@/components/FaqAccordion";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Agency Pricing, Timelines & Process FAQ — KnownLabs",
  description:
    "Get straight answers about KnownLabs website pricing, project timelines, Google SEO setup, post-launch maintenance, and founder-led collaboration.",
  alternates: { canonical: "/faq" },
  openGraph: {
    url: `${SITE_URL}/faq`,
    title: "Agency Pricing, Timelines & Process FAQ — KnownLabs",
    description:
      "Get straight answers about KnownLabs website pricing, project timelines, Google SEO setup, post-launch maintenance, and founder-led collaboration.",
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
    title: "Agency Pricing, Timelines & Process FAQ — KnownLabs",
    description:
      "Get straight answers about KnownLabs website pricing, project timelines, Google SEO setup, post-launch maintenance, and founder-led collaboration.",
    images: ["/assets/img/og-image.png"],
  },
};

export default async function FaqPage() {
  const faqs = await getFaqs();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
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
              <span aria-current="page">FAQ</span>
            </nav>
          </Reveal>
          <Reveal immediate className="mani-eyebrow">
            06 / FAQ — HELP CENTER
          </Reveal>
          <h1>
            <MaskReveal>Questions,</MaskReveal>{" "}
            <MaskReveal delay={0.07}>
              <span className="it">answered.</span>
            </MaskReveal>
          </h1>
          <Reveal immediate delay={0.1} className="mani-meta">
            <div>
              <b>Topics</b>
              <span>Pricing · Timelines · Process</span>
            </div>
            <div>
              <b>Response time</b>
              <span>Usually same day</span>
            </div>
            <div>
              <b>Ask directly</b>
              <span>WhatsApp — fastest</span>
            </div>
          </Reveal>
        </div>
      </header>

      <section className="block">
        <div className="wrap">
          <div className="split">
            <Reveal className="split-sticky">
              <div className="kicker">Before you ask</div>
              <h2>
                Everything you want to know{" "}
                <span className="grad">before we start.</span>
              </h2>
              <p>
                Straight answers on pricing, timelines, process, and support —
                no fine print.
              </p>
              <div className="faq-cta">
                <h3>Still have questions?</h3>
                <p>Message us — we reply fast, usually the same day.</p>
                <a
                  className="btn btn-amber"
                  href={waLink("Hi KnownLabs! I have a question.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ask on WhatsApp{" "}
                  <span className="ic" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </span>
                </a>
              </div>
            </Reveal>

            <div>
              <FaqAccordion faqs={faqs} />
            </div>
          </div>
        </div>
      </section>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="cta-band">
            <h2>
              Ready to start <span className="grad">your project?</span>
            </h2>
            <p>
              Tell us what you&apos;re building — we&apos;ll tell you honestly
              what it needs.
            </p>
            <Link className="btn btn-primary" href="/#contact">
              Get in touch
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, waLink } from "@/lib/supabase";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Terms of Service — KnownLabs Digital Agency, Bengaluru",
  description:
    "Terms of Service for engaging KnownLabs for custom website development, UI/UX design, mobile app development, SEO, social media management, and video production.",
  alternates: { canonical: "/terms" },
  openGraph: {
    url: `${SITE_URL}/terms`,
    title: "Terms of Service — KnownLabs Digital Agency, Bengaluru",
    description:
      "Terms of Service for engaging KnownLabs for custom website development, UI/UX design, mobile app development, SEO, social media management, and video production.",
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
    title: "Terms of Service — KnownLabs Digital Agency, Bengaluru",
    description:
      "Terms of Service for engaging KnownLabs for custom website development, UI/UX design, mobile app development, SEO, social media management, and video production.",
    images: ["/assets/img/og-image.png"],
  },
};

export default function TermsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Terms of Service", item: `${SITE_URL}/terms` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="legal-wrap">
        <Reveal immediate>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Terms of Service</span>
          </nav>
          <h1>Terms of Service</h1>
          <p className="legal-meta">
            Last updated: January 2027 · KnownLabs Digital Agency, Bengaluru,
            Karnataka, India
          </p>
        </Reveal>

        <Reveal delay={0.08} className="legal-body">
          <div>
            <h2>1. Scope of agency work</h2>
            <p>
              All website development, UI/UX design, mobile application
              engineering, SEO, social media management, and video editing
              engagements with KnownLabs are governed by a clear written scope,
              itemised deliverables, milestones, and timelines agreed before
              work begins.
            </p>
          </div>
          <div>
            <h2>2. Proposals, payments &amp; milestones</h2>
            <ul>
              <li>
                Fixed-scope projects typically follow milestone billing
                (discovery/kickoff deposit, design/staging approval, and final
                launch handover).
              </li>
              <li>
                Ongoing growth retainers (SEO, social media, and video
                production) are billed monthly on mutually agreed deliverables.
              </li>
              <li>
                Third-party costs such as domain registration, paid hosting
                tiers, stock media, or app store developer accounts remain the
                client&apos;s direct responsibility unless explicitly included in
                writing.
              </li>
            </ul>
          </div>
          <div>
            <h2>3. Revisions &amp; client feedback</h2>
            <p>
              We iterate transparently during agreed review checkpoints so design
              and functionality align with your goals before final build
              sign-off. Requests that introduce new pages, integrations, or
              features outside the approved scope are quoted separately as
              add-ons.
            </p>
          </div>
          <div>
            <h2>4. Intellectual property &amp; ownership</h2>
            <p>
              Upon full milestone settlement, clients receive ownership and full
              handover access to custom source code, design assets, and deployed
              accounts created specifically for their project. KnownLabs retains
              rights to general internal frameworks, reusable open-source
              tooling, and the ability to showcase launched work in our portfolio
              unless an NDA specifies otherwise.
            </p>
          </div>
          <div>
            <h2>5. Website content &amp; third-party links</h2>
            <p>
              Articles and guides published on KnownLabs Blog are intended for
              educational reference on web development, design, and SEO
              strategy. While we strive for accuracy, project pricing and
              timelines vary based on each client&apos;s scope.
            </p>
          </div>
          <div>
            <h2>6. Governing law &amp; contact</h2>
            <p>
              These terms are governed by the laws of India, with jurisdiction
              in Bengaluru, Karnataka. For questions about an active proposal or
              terms, call <a href="tel:+919835059241">+91 98350 59241</a> or
              reach us on{" "}
              <a
                href={waLink("Hi KnownLabs! I have a question about terms.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>
              .
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}

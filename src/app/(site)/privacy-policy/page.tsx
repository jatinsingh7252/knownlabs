import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL, waLink } from "@/lib/supabase";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Privacy Policy — KnownLabs Digital Agency, Bengaluru",
  description:
    "Read KnownLabs' Privacy Policy. Learn how we handle contact form inquiries, WhatsApp project discussions, and website analytics safely and transparently.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    url: `${SITE_URL}/privacy-policy`,
    title: "Privacy Policy — KnownLabs Digital Agency, Bengaluru",
    description:
      "Read KnownLabs' Privacy Policy. Learn how we handle contact form inquiries, WhatsApp project discussions, and website analytics safely and transparently.",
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
    title: "Privacy Policy — KnownLabs Digital Agency, Bengaluru",
    description:
      "Read KnownLabs' Privacy Policy. Learn how we handle contact form inquiries, WhatsApp project discussions, and website analytics safely and transparently.",
    images: ["/assets/img/og-image.png"],
  },
};

export default function PrivacyPolicyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Privacy Policy",
        item: `${SITE_URL}/privacy-policy`,
      },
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
            <span aria-current="page">Privacy Policy</span>
          </nav>
          <h1>Privacy Policy</h1>
          <p className="legal-meta">
            Last updated: January 2027 · KnownLabs Digital Agency, Bengaluru,
            Karnataka, India
          </p>
        </Reveal>

        <Reveal delay={0.08} className="legal-body">
          <div>
            <h2>1. Who we are</h2>
            <p>
              KnownLabs is a founder-led full-stack digital agency based in
              Bengaluru, India, providing web development, UI/UX design, mobile
              app development, SEO, social media management, and video editing
              services through{" "}
              <a href="https://knownlabs.vercel.app/">knownlabs.vercel.app</a>.
            </p>
          </div>
          <div>
            <h2>2. Information we collect</h2>
            <p>
              We only collect the information you voluntarily submit when
              reaching out for a project quote or consultation:
            </p>
            <ul>
              <li>Your name and optional brand or website name.</li>
              <li>
                Your email address or phone number so we can reply to your
                inquiry.
              </li>
              <li>
                Project details you share (requested service, approximate
                budget, timeline, and brief).
              </li>
            </ul>
          </div>
          <div>
            <h2>3. How we use your information</h2>
            <p>
              Your inquiry details are used strictly to scope your project,
              respond via WhatsApp, phone, or email, prepare proposals, and
              deliver contracted agency work. We never sell, rent, or trade your
              personal details with third-party marketers.
            </p>
          </div>
          <div>
            <h2>4. Storage &amp; third-party services</h2>
            <p>
              Form submissions are stored securely using Supabase (our database
              provider) so we can track and respond to leads. If you click
              through to WhatsApp, Instagram, or LinkedIn, those platforms
              process data under their own privacy policies.
            </p>
          </div>
          <div>
            <h2>5. Data retention &amp; your rights</h2>
            <p>
              We keep project inquiry records only as long as necessary to
              follow up on active discussions or maintain client business
              records. You may request access to, correction of, or deletion of
              any inquiry details you shared with us at any time.
            </p>
          </div>
          <div>
            <h2>6. Contact for privacy requests</h2>
            <p>
              To request deletion or updates to your submitted data, call us
              directly on <a href="tel:+919835059241">+91 98350 59241</a> or
              message us on{" "}
              <a
                href={waLink("Hi KnownLabs! I have a privacy inquiry.")}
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

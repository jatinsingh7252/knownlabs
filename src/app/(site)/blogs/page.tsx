import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getBlogs, SITE_URL } from "@/lib/supabase";
import { MaskReveal, Reveal } from "@/components/MotionPrimitives";
import { BlogDirectory } from "@/components/BlogList";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Digital Strategy, SEO & Web Design Blogs — KnownLabs",
  description:
    "Read practical playbooks from KnownLabs Bengaluru covering website pricing in India, UI/UX conversion optimization, local SEO, app builds, and Reels.",
  alternates: { canonical: "/blogs" },
  openGraph: {
    url: `${SITE_URL}/blogs`,
    title: "Digital Strategy, SEO & Web Design Blogs — KnownLabs",
    description:
      "Read practical playbooks from KnownLabs Bengaluru covering website pricing in India, UI/UX conversion optimization, local SEO, app builds, and Reels.",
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
    title: "Digital Strategy, SEO & Web Design Blogs — KnownLabs",
    description:
      "Read practical playbooks from KnownLabs Bengaluru covering website pricing in India, UI/UX conversion optimization, local SEO, app builds, and Reels.",
    images: ["/assets/img/og-image.png"],
  },
};

export default async function BlogsPage() {
  const blogs = await getBlogs();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        name: "KnownLabs Journal & Playbooks",
        url: `${SITE_URL}/blogs`,
        publisher: { "@type": "Organization", name: "KnownLabs" },
        blogPost: blogs.map((b) => ({
          "@type": "BlogPosting",
          headline: b.title,
          url: `${SITE_URL}/blog/${encodeURIComponent(b.slug)}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blogs", item: `${SITE_URL}/blogs` },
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

      <header className="page-hero">
        <div className="wash" />
        <div className="wrap">
          <Reveal immediate>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Blogs</span>
            </nav>
          </Reveal>
          <Reveal immediate className="eyebrow">
            04 / JOURNAL &amp; PLAYBOOKS
          </Reveal>
          <h1>
            <MaskReveal>Notes on building brands</MaskReveal>{" "}
            <MaskReveal delay={0.07}>
              that get <span className="grad">Known.</span>
            </MaskReveal>
          </h1>
          <Reveal immediate delay={0.1}>
            <p className="sub">
              Straightforward playbooks on websites, UI/UX, apps, local SEO, and
              content — written by our team in Bengaluru.
            </p>
          </Reveal>
        </div>
      </header>

      <BlogDirectory blogs={blogs} />

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="cta-band">
            <h2>
              Want us to build <span className="grad">yours?</span>
            </h2>
            <p>
              Have a website, app, or growth goal in mind? Let&apos;s map out
              the cleanest path forward.
            </p>
            <Link className="btn btn-primary" href="/#contact">
              Start a conversation
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

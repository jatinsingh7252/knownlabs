import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getProjects, SITE_URL, waLink } from "@/lib/supabase";
import { MaskReveal, Reveal } from "@/components/MotionPrimitives";
import { ProjectsGrid } from "@/components/ProjectsGrid";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Client Case Studies & Web Projects — KnownLabs Bengaluru",
  description:
    "Explore client case studies built by KnownLabs in Bengaluru — custom healthcare portals, non-profit websites, UI/UX design, and fast mobile-first engineering.",
  alternates: { canonical: "/projects" },
  openGraph: {
    url: `${SITE_URL}/projects`,
    title: "Client Case Studies & Web Projects — KnownLabs Bengaluru",
    description:
      "Explore client case studies built by KnownLabs in Bengaluru — custom healthcare portals, non-profit websites, UI/UX design, and fast mobile-first engineering.",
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
    title: "Client Case Studies & Web Projects — KnownLabs Bengaluru",
    description:
      "Explore client case studies built by KnownLabs in Bengaluru — custom healthcare portals, non-profit websites, UI/UX design, and fast mobile-first engineering.",
    images: ["/assets/img/og-image.png"],
  },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "KnownLabs Projects & Case Studies",
        url: `${SITE_URL}/projects`,
        description:
          "Explore client case studies built by KnownLabs in Bengaluru — custom healthcare portals, non-profit websites, UI/UX design, and fast mobile-first engineering.",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE_URL}/projects` },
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
              <span aria-current="page">Projects</span>
            </nav>
          </Reveal>
          <Reveal immediate className="eyebrow">
            03 / SELECTED WORK
          </Reveal>
          <h1>
            <MaskReveal>Work that gets</MaskReveal>{" "}
            <MaskReveal delay={0.07}>
              <span className="grad">Known.</span>
            </MaskReveal>
          </h1>
          <Reveal immediate delay={0.1}>
            <p className="sub">
              A look at recent projects — each one designed and built by the
              KnownLabs team. Click any project to see what went into it.
            </p>
          </Reveal>
        </div>
      </header>

      <div className="wrap">
        <ProjectsGrid projects={projects} />
      </div>

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="cta-band">
            <h2>
              Your project could be <span className="grad">next.</span>
            </h2>
            <p>
              Have a business, idea, or cause that deserves to get Known?
              Let&apos;s talk about what we can build together.
            </p>
            <a
              className="btn btn-primary"
              href={waLink("Hi KnownLabs! I want to discuss a project.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Start your project
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}

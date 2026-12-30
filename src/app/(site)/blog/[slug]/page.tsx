import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  fmtBlogDate,
  getBlogBySlug,
  getBlogs,
  SITE_URL,
  waLink,
} from "@/lib/supabase";
import { Reveal } from "@/components/MotionPrimitives";
import { RichArticle } from "@/components/RichArticle";
import { BlogCard } from "@/components/BlogList";

export const revalidate = 60;

export async function generateStaticParams() {
  const blogs = await getBlogs();
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) {
    return {
      title: "Article Not Found — KnownLabs Blog",
      robots: { index: false },
    };
  }
  const canonicalUrl = `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`;
  return {
    title: `${post.title} — KnownLabs`,
    description:
      post.excerpt ||
      "Read digital strategy, website development, UI/UX, and SEO insights from KnownLabs Bengaluru.",
    alternates: { canonical: `/blog/${encodeURIComponent(post.slug)}` },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      title: `${post.title} — KnownLabs Blog`,
      description: post.excerpt || "",
      images: [post.cover_image || `${SITE_URL}/assets/img/og-image.png`],
    },
    twitter: {
      title: `${post.title} — KnownLabs Blog`,
      description: post.excerpt || "",
      images: [post.cover_image || `${SITE_URL}/assets/img/og-image.png`],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allBlogs] = await Promise.all([
    getBlogBySlug(slug),
    getBlogs(),
  ]);

  if (!post) {
    notFound();
  }

  const related = allBlogs.filter((b) => b.slug !== post.slug).slice(0, 3);
  const dateStr = fmtBlogDate(post.published_at || post.created_at);
  const postUrl = `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt || "",
        author: {
          "@type": "Person",
          name: post.author || "Jatin Singh",
          url: `${SITE_URL}/founder`,
        },
        publisher: {
          "@type": "Organization",
          name: "KnownLabs",
          logo: {
            "@type": "ImageObject",
            url: `${SITE_URL}/assets/img/logo-k.png`,
          },
        },
        datePublished: post.published_at || post.created_at || "",
        mainEntityOfPage: postUrl,
        image: post.cover_image || `${SITE_URL}/assets/img/og-image.png`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blogs", item: `${SITE_URL}/blogs` },
          { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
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

      <article className="article-wrap">
        <Reveal immediate>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blogs">Blogs</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{post.category || "Article"}</span>
          </nav>

          <Link className="article-back" href="/blogs">
            ← Back to all articles
          </Link>

          <header className="article-head">
            <span className="blog-cat">{post.category || "Insights"}</span>
            <h1>{post.title}</h1>
            {post.excerpt ? <p className="article-sub">{post.excerpt}</p> : null}
            <div className="article-by">
              <span>
                By <strong>{post.author || "Jatin Singh"}</strong>
              </span>
              {dateStr ? <span>· {dateStr}</span> : null}
              <span>· {post.read_time || "4 min read"}</span>
            </div>
          </header>
        </Reveal>

        {post.cover_image ? (
          <Reveal delay={0.08} className="article-cover">
            <img src={post.cover_image} alt={post.title} />
          </Reveal>
        ) : null}

        <Reveal delay={0.12}>
          <RichArticle content={post.content} />
        </Reveal>
      </article>

      {related.length ? (
        <section
          className="block"
          style={{ paddingTop: "20px", borderTop: "1px solid var(--line)" }}
        >
          <div className="wrap">
            <Reveal className="sec-head" style={{ marginBottom: "36px" }}>
              <div className="kicker">Keep reading</div>
              <h2>
                More from <span className="grad">KnownLabs.</span>
              </h2>
            </Reveal>
            <div className="blog-grid" style={{ paddingBottom: "20px" }}>
              {related.map((b) => (
                <BlogCard key={b.id || b.slug} post={b} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="block" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal className="cta-band">
            <h2>
              Ready to put this into <span className="grad">practice?</span>
            </h2>
            <p>
              Talk directly with Jatin about your website, app, UI/UX, SEO, or
              content strategy.
            </p>
            <a
              className="btn btn-primary"
              href={waLink(
                "Hi KnownLabs! I read your blog and want to discuss a project."
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}

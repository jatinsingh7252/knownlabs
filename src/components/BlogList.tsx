"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { fmtBlogDate, type BlogPost } from "@/lib/supabase";

export function BlogCard({ post }: { post: BlogPost }) {
  const dateStr = fmtBlogDate(post.published_at || post.created_at);

  return (
    <Link className="blog-card" href={`/blog/${encodeURIComponent(post.slug)}`}>
      {post.cover_image ? (
        <div className="blog-cover">
          <img
            src={post.cover_image}
            alt={post.title}
            loading="lazy"
            decoding="async"
          />
        </div>
      ) : null}
      <div className="blog-body">
        <div className="blog-meta">
          <span className="blog-cat">{post.category || "Insights"}</span>
          <span>{post.read_time || "4 min read"}</span>
        </div>
        <h3>{post.title}</h3>
        <p>{post.excerpt || ""}</p>
        <div className="blog-foot">
          <span>{dateStr || "KnownLabs"}</span>
          <span className="blog-read">
            Read article{" "}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}

export function BlogDirectory({ blogs }: { blogs: BlogPost[] }) {
  const [activeCat, setActiveCat] = useState("All");
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const skipMotion = mounted && Boolean(reduced);

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(new Set(blogs.map((b) => b.category).filter(Boolean))),
    ],
    [blogs]
  );

  const filtered = useMemo(
    () =>
      activeCat === "All"
        ? blogs
        : blogs.filter((b) => b.category === activeCat),
    [blogs, activeCat]
  );

  return (
    <div className="wrap">
      {categories.length > 1 ? (
        <div className="blog-filters">
          {categories.map((cat) => {
            const active = cat === activeCat;
            return (
              <button
                key={cat}
                className={`blog-chip${active ? " active" : ""}`}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCat(cat)}
              >
                {active ? (
                  <motion.span
                    layoutId="blog-chip-pill"
                    className="blog-chip-bg"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                ) : null}
                <span className="blog-chip-txt">{cat}</span>
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="blog-grid">
        <AnimatePresence mode="popLayout">
          {filtered.length ? (
            filtered.map((post, idx) => (
              <motion.div
                key={post.id || post.slug}
                layout={!skipMotion}
                initial={
                  skipMotion ? false : { opacity: 0, y: 18, scale: 0.96 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={skipMotion ? undefined : { opacity: 0, scale: 0.95 }}
                whileHover={skipMotion ? undefined : { y: -4 }}
                transition={
                  skipMotion
                    ? { duration: 0 }
                    : {
                        type: "spring",
                        stiffness: 280,
                        damping: 24,
                        delay: Math.min(idx * 0.045, 0.25),
                      }
                }
              >
                <BlogCard post={post} />
              </motion.div>
            ))
          ) : (
            <div className="blog-empty">No articles in this category yet.</div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

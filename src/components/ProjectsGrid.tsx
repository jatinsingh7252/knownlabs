"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ProjectItem } from "@/lib/supabase";

export function ProjectsGrid({ projects }: { projects: ProjectItem[] }) {
  const [openSlugs, setOpenSlugs] = useState<Record<string, boolean>>({});
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const skipMotion = mounted && Boolean(reduced);

  const toggle = (key: string) => {
    setOpenSlugs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="work-grid" style={{ padding: "44px 0 100px" }}>
      {projects.map((p, idx) => {
        const key = p.id || p.slug || String(idx);
        const isOpen = Boolean(openSlugs[key]);
        const img = p.image || p.image_url || "";
        const cats = p.categories || [];
        const delivs = p.deliverables || [];

        return (
          <motion.article
            key={key}
            className={`work-card${isOpen ? " open" : ""}`}
            initial={
              skipMotion ? false : { opacity: 0, y: 20, scale: 0.98 }
            }
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.12 }}
            whileHover={skipMotion ? undefined : { y: -4 }}
            transition={
              skipMotion
                ? { duration: 0 }
                : {
                    type: "spring",
                    stiffness: 260,
                    damping: 24,
                    delay: (idx % 2) * 0.07,
                  }
            }
          >
            {cats.length ? (
              <div className="work-tags">
                {cats.map((c) => (
                  <span key={c}>{c}</span>
                ))}
              </div>
            ) : null}

            <div className="work-media">
              {img ? (
                <img src={img} alt={p.title} loading="lazy" decoding="async" />
              ) : null}
            </div>

            <div className="work-body">
              <h3>{p.title}</h3>
              <p>{p.description}</p>

              {p.challenge || p.outcome ? (
                <div className="case-notes">
                  {p.challenge ? (
                    <div>
                      <strong>Challenge:</strong> {p.challenge}
                    </div>
                  ) : null}
                  {p.outcome ? (
                    <div>
                      <strong>Outcome:</strong> {p.outcome}
                    </div>
                  ) : null}
                </div>
              ) : null}

              {delivs.length ? (
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      className="work-more"
                      initial={skipMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={skipMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: skipMotion ? 0 : 0.25, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <ul>
                        {delivs.map((d) => (
                          <li key={d}>
                            <span className="ic" aria-hidden="true">
                              <svg viewBox="0 0 24 24">
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                            </span>
                            {d}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              ) : null}

              <div className="work-meta">
                {delivs.length ? (
                  <button
                    className="work-toggle"
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(key)}
                  >
                    Details{" "}
                    <span className="ic" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </button>
                ) : (
                  <span />
                )}
                {p.live_url ? (
                  <a
                    className="work-link"
                    href={p.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit live site{" "}
                    <span className="ic" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>
                  </a>
                ) : null}
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { waLink, type ServiceItem } from "@/lib/supabase";

const CRAFT_TAGS = [
  "Design & Build",
  "Design",
  "Build",
  "Growth",
  "Growth",
  "Content",
];

const TILE_TONES = [
  "tone-lime",
  "tone-sky",
  "tone-amber",
  "tone-sage",
  "tone-coral",
  "tone-peach",
];

export function CraftStudioShowcase({
  services,
}: {
  services: ServiceItem[];
}) {
  const items = services.slice(0, 6);
  const [activeIdx, setActiveIdx] = useState(0);
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const skipMotion = mounted && Boolean(reduced);

  if (!items.length) return null;

  const active = items[activeIdx] || items[0];
  const tag = active.tag || CRAFT_TAGS[activeIdx % CRAFT_TAGS.length];
  const tone = TILE_TONES[activeIdx % TILE_TONES.length];
  const delivs = active.deliverables || [];

  return (
    <div className="studio-shell arch-panel">
      <span className="arch-node tl" aria-hidden="true" />
      <span className="arch-node tr" aria-hidden="true" />
      <span className="arch-node bl" aria-hidden="true" />
      <span className="arch-node br" aria-hidden="true" />

      <div className="studio-bar">
        <div className="studio-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="studio-title">
          knownlabs.studio / <span>six-crafts</span>
        </div>
        <div className="studio-note hand-note">click a craft →</div>
      </div>

      <div className="studio-body">
        <div
          className="studio-sidebar"
          role="tablist"
          aria-label="Agency services"
        >
          {items.map((s, i) => {
            const selected = i === activeIdx;
            return (
              <button
                key={s.id || s.slug || i}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`studio-tab${selected ? " active" : ""}`}
                onClick={() => setActiveIdx(i)}
              >
                {selected ? (
                  <motion.span
                    layoutId="studio-tab-bg"
                    className="studio-tab-bg"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                ) : null}
                <span className="st-num">0{i + 1}</span>
                <span className="st-label">{s.title}</span>
                <span className="st-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            );
          })}
        </div>

        <div className="studio-stage" role="tabpanel">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id || active.slug || activeIdx}
              initial={skipMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={skipMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: skipMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
              <div className="stage-top">
                <span className={`stage-badge ${tone}`}>
                  0{activeIdx + 1} · {tag}
                </span>
                <span className="stage-status">Under one roof · Bengaluru</span>
              </div>

              <h3>{active.title}</h3>
              <p className="stage-desc">{active.description}</p>

              {delivs.length ? (
                <div className="stage-delivs">
                  <div className="stage-sublabel">What&apos;s included</div>
                  <div className="stage-chips">
                    {delivs.map((d, ci) => (
                      <motion.span
                        key={d}
                        className="stage-chip"
                        initial={skipMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: skipMotion ? 0 : 0.22,
                          delay: skipMotion ? 0 : 0.04 + ci * 0.04,
                        }}
                      >
                        <i aria-hidden="true">✓</i>
                        {d}
                      </motion.span>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="stage-foot">
                <Link
                  className="btn btn-primary"
                  href={`/?service=${encodeURIComponent(active.title)}#contact`}
                >
                  Scope {active.title} →
                </Link>
                <a
                  className="btn btn-ghost"
                  href={waLink(
                    `Hi KnownLabs! I want to discuss ${active.title}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ask on WhatsApp
                </a>
                <Link className="work-link" href="/services">
                  Full playbook ↗
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

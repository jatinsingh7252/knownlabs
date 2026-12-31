"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { waLink, type ServiceItem } from "@/lib/supabase";

const IDX_TAGS = [
  "Design & Build",
  "Design",
  "Build",
  "Growth",
  "Growth",
  "Content",
];

export function ServicesIndex({ services }: { services: ServiceItem[] }) {
  const [openIdx, setOpenIdx] = useState<number>(0);
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const skipMotion = mounted && Boolean(reduced);

  return (
    <div className="idx">
      {services.map((s, i) => {
        const isOpen = openIdx === i;
        const delivs = s.deliverables || [];
        const tag = s.tag || IDX_TAGS[i % IDX_TAGS.length];

        return (
          <div
            key={s.id || s.slug}
            className={`idx-row${isOpen ? " open" : ""}`}
          >
            <button
              className="idx-head"
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? -1 : i)}
            >
              <span className="idx-num">/ 0{(i % 6) + 1}</span>
              <h2 className="idx-title">{s.title}</h2>
              <span className="idx-tag">{tag}</span>
              <span className="idx-plus" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  className="idx-body"
                  initial={skipMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={skipMotion ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: skipMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="idx-body-in">
                    <span className="sp" />
                    <div>
                      <p className="idx-desc">{s.description}</p>
                      {delivs.length ? (
                        <div className="idx-delivs">
                          {delivs.map((d) => (
                            <span key={d}>
                              <i />
                              {d}
                            </span>
                          ))}
                        </div>
                      ) : null}
                      <a
                        className="idx-cta"
                        href={waLink(
                          `Hi KnownLabs! I'm interested in your ${s.title} service.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Enquire about {s.title}{" "}
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ShapeCell {
  id: string;
  col: number;
  row: number;
  colSpan?: number;
  rowSpan?: number;
  kind:
    | "diamond"
    | "circle"
    | "tri-bl"
    | "tri-tr"
    | "tri-tl"
    | "tri-br"
    | "solid"
    | "cut-tr"
    | "cut-bl"
    | "cut-tl"
    | "arch"
    | "petal"
    | "center-logo";
  color: string;
  delay: number;
}

const MURAL_CELLS: ShapeCell[] = [
  // Col 1
  { id: "c1-1", col: 1, row: 1, kind: "diamond", color: "#c2e3f6", delay: 0.04 },
  { id: "c1-2", col: 1, row: 2, kind: "circle", color: "#acc0af", delay: 0.08 },
  { id: "c1-3", col: 1, row: 3, kind: "circle", color: "#acc0af", delay: 0.12 },
  // Col 2
  { id: "c2-2", col: 2, row: 2, kind: "tri-bl", color: "#acc0af", delay: 0.1 },
  { id: "c2-3", col: 2, row: 3, kind: "tri-tl", color: "#ccf144", delay: 0.14 },
  // Col 3
  { id: "c3-1", col: 3, row: 1, kind: "solid", color: "#f0946a", delay: 0.08 },
  { id: "c3-2", col: 3, row: 2, kind: "cut-tr", color: "#eec18e", delay: 0.12 },
  { id: "c3-3", col: 3, row: 3, kind: "cut-tl", color: "#dcf574", delay: 0.16 },
  // Col 4
  { id: "c4-1", col: 4, row: 1, kind: "solid", color: "#ccf144", delay: 0.1 },
  { id: "c4-2", col: 4, row: 2, kind: "solid", color: "#f0946a", delay: 0.14 },
  { id: "c4-3", col: 4, row: 3, kind: "solid", color: "#acc0af", delay: 0.18 },
  // Col 5
  { id: "c5-1", col: 5, row: 1, kind: "solid", color: "#acc0af", delay: 0.12 },
  { id: "c5-2", col: 5, row: 2, kind: "tri-tl", color: "#c2e3f6", delay: 0.16 },
  { id: "c5-3", col: 5, row: 3, kind: "tri-tr", color: "#f0946a", delay: 0.2 },
  // Col 6 — center focal column with coral K badge
  { id: "c6-2", col: 6, row: 2, kind: "center-logo", color: "#f0946a", delay: 0.18 },
  { id: "c6-3", col: 6, row: 3, kind: "solid", color: "#dcf574", delay: 0.22 },
  // Col 7
  { id: "c7-1", col: 7, row: 1, kind: "solid", color: "#ccf144", delay: 0.14 },
  { id: "c7-2", col: 7, row: 2, kind: "solid", color: "#c2e3f6", delay: 0.18 },
  { id: "c7-3", col: 7, row: 3, kind: "solid", color: "#ccf144", delay: 0.22 },
  // Col 8
  { id: "c8-1", col: 8, row: 1, kind: "cut-bl", color: "#f0946a", delay: 0.16 },
  { id: "c8-2", col: 8, row: 2, kind: "tri-bl", color: "#acc0af", delay: 0.2 },
  { id: "c8-3", col: 8, row: 3, kind: "arch", color: "#c2e3f6", delay: 0.24 },
  // Col 9
  { id: "c9-2", col: 9, row: 2, kind: "cut-tr", color: "#eec18e", delay: 0.22 },
  { id: "c9-3", col: 9, row: 3, kind: "cut-tr", color: "#acc0af", delay: 0.26 },
  // Col 10
  { id: "c10-1", col: 10, row: 1, kind: "tri-tr", color: "#ccf144", delay: 0.2 },
  { id: "c10-2", col: 10, row: 2, kind: "petal", color: "#dcf574", delay: 0.24 },
  // Col 11
  { id: "c11-1", col: 11, row: 1, kind: "tri-tl", color: "#f0946a", delay: 0.24 },
  { id: "c11-3", col: 11, row: 3, kind: "solid", color: "#ccf144", delay: 0.28 },
];

function ShapeSvg({ cell }: { cell: ShapeCell }) {
  if (cell.kind === "center-logo") {
    return (
      <div className="mural-center-badge" style={{ background: cell.color }}>
        <img src="/assets/img/logo-k.png" alt="" aria-hidden="true" />
      </div>
    );
  }

  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {cell.kind === "solid" && (
        <rect x="0" y="0" width="100" height="100" fill={cell.color} />
      )}
      {cell.kind === "circle" && (
        <circle cx="50" cy="50" r="50" fill={cell.color} />
      )}
      {cell.kind === "diamond" && (
        <polygon points="50,0 100,50 50,100 0,50" fill={cell.color} />
      )}
      {cell.kind === "tri-bl" && (
        <polygon points="0,0 100,100 0,100" fill={cell.color} />
      )}
      {cell.kind === "tri-tr" && (
        <polygon points="0,0 100,0 100,100" fill={cell.color} />
      )}
      {cell.kind === "tri-tl" && (
        <polygon points="0,0 100,0 0,100" fill={cell.color} />
      )}
      {cell.kind === "tri-br" && (
        <polygon points="100,0 100,100 0,100" fill={cell.color} />
      )}
      {cell.kind === "cut-tr" && (
        <path
          d="M0 0 H100 A100 100 0 0 0 0 100 Z"
          fill={cell.color}
          transform="rotate(90 50 50)"
        />
      )}
      {cell.kind === "cut-bl" && (
        <path d="M0 0 H100 V100 H50 A50 50 0 0 1 0 50 Z" fill={cell.color} />
      )}
      {cell.kind === "cut-tl" && (
        <path d="M100 0 V100 H0 V50 A50 50 0 0 0 50 0 Z" fill={cell.color} />
      )}
      {cell.kind === "arch" && (
        <path d="M0 100 V50 A50 50 0 0 1 100 50 V100 Z" fill={cell.color} />
      )}
      {cell.kind === "petal" && (
        <path d="M0 100 A100 100 0 0 1 100 0 A100 100 0 0 1 0 100 Z" fill={cell.color} />
      )}
    </svg>
  );
}

export function HeroBauhausMural() {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const skipMotion = mounted && Boolean(reduced);

  return (
    <div className="mural-band">
      <div className="mural-frame">
        <span className="mural-label tl">WEB &amp; UI/UX</span>
        <span className="mural-label tr">MOBILE APPS</span>
        <span className="mural-label bl">GOOGLE SEO</span>
        <span className="mural-label br">SOCIAL &amp; VIDEO</span>

        <span className="mural-dot tl" aria-hidden="true" />
        <span className="mural-dot tr" aria-hidden="true" />
        <span className="mural-dot bl" aria-hidden="true" />
        <span className="mural-dot br" aria-hidden="true" />

        <div className="mural-grid" aria-hidden="true">
          {MURAL_CELLS.map((cell) => (
            <motion.div
              key={cell.id}
              className="mural-cell"
              style={{
                gridColumn: cell.col,
                gridRow: cell.row,
              }}
              initial={
                skipMotion
                  ? false
                  : { opacity: 0.9, scale: 0.88 }
              }
              animate={{ opacity: 1, scale: 1 }}
              transition={
                skipMotion
                  ? { duration: 0 }
                  : {
                      type: "spring",
                      stiffness: 260,
                      damping: 22,
                      delay: cell.delay,
                    }
              }
              whileHover={
                skipMotion
                  ? undefined
                  : {
                      scale: cell.kind === "center-logo" ? 1.1 : 1.05,
                      rotate: cell.kind === "center-logo" ? -6 : 0,
                      transition: { type: "spring", stiffness: 360, damping: 18 },
                    }
              }
            >
              <ShapeSvg cell={cell} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

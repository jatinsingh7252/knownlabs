"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
  as?: "div" | "article" | "header" | "section";
  style?: React.CSSProperties;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
  as = "div",
  style,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(immediate);

  useEffect(() => {
    setMounted(true);
  }, []);

  const skipMotion = mounted && Boolean(reduced);

  useEffect(() => {
    if (skipMotion) {
      setShown(true);
      return;
    }
    if (shown) return;
    const el = ref.current;
    if (!el) return;

    const checkVisible = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= vh + 40) {
        setShown(true);
        return true;
      }
      return false;
    };

    if (checkVisible()) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
    );
    io.observe(el);

    const onScroll = () => {
      if (checkVisible()) {
        io.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [shown, skipMotion]);

  const Component = motion[as];

  return (
    <Component
      ref={ref as React.Ref<HTMLDivElement>}
      className={className}
      style={style}
      initial={
        skipMotion
          ? false
          : immediate
            ? { opacity: 1, y: 8 }
            : { opacity: 0, y: 18, scale: 0.985 }
      }
      animate={
        skipMotion || shown
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 18, scale: 0.985 }
      }
      transition={
        skipMotion
          ? { duration: 0 }
          : {
              type: "spring",
              stiffness: 280,
              damping: 26,
              delay,
            }
      }
    >
      {children}
    </Component>
  );
}

export function MaskReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const skipMotion = mounted && Boolean(reduced);

  return (
    <motion.span
      className={className}
      style={{ display: "inline" }}
      initial={skipMotion ? false : { opacity: 0.9, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        skipMotion
          ? { duration: 0 }
          : {
              duration: 0.36,
              delay,
              ease: [0.22, 1, 0.36, 1],
            }
      }
    >
      {children}
    </motion.span>
  );
}

const HERO_CRAFTS = [
  "websites",
  "mobile apps",
  "UI/UX systems",
  "Google SEO",
  "social reels",
];

export function HeroWordRotator() {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const skipMotion = mounted && Boolean(reduced);

  useEffect(() => {
    if (skipMotion) return;
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % HERO_CRAFTS.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [skipMotion]);

  return (
    <span className="rotator-wrap" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={HERO_CRAFTS[idx]}
          className="rotator-pill"
          initial={skipMotion ? false : { y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={skipMotion ? undefined : { y: -12, opacity: 0 }}
          transition={{ duration: skipMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          {HERO_CRAFTS[idx]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export interface HeroTileItem {
  num: string;
  label: string;
  sub: string;
  tone: string;
  round: boolean;
}

export function HeroMosaic({ tiles }: { tiles: HeroTileItem[] }) {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const skipMotion = mounted && Boolean(reduced);

  return (
    <div className="hlite-mosaic">
      {tiles.map((tile, i) => (
        <motion.a
          key={tile.num}
          href="#services"
          className={`mosaic-tile ${tile.tone}`}
          initial={skipMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={
            skipMotion
              ? { duration: 0 }
              : {
                  type: "spring",
                  stiffness: 260,
                  damping: 22,
                  delay: 0.14 + i * 0.055,
                }
          }
          whileHover={
            skipMotion
              ? undefined
              : {
                  y: -4,
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 360, damping: 20 },
                }
          }
          whileTap={skipMotion ? undefined : { scale: 0.98 }}
        >
          <div className="mosaic-top">
            <span>{tile.num}</span>
            <motion.span
              className={`mosaic-shape${tile.round ? " round" : ""}`}
              aria-hidden="true"
              animate={
                skipMotion
                  ? undefined
                  : { rotate: tile.round ? [0, 360] : [0, 90, 0] }
              }
              transition={{
                duration: 14 + i * 2,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </div>
          <div>
            <div className="mosaic-title">{tile.label}</div>
            <div style={{ fontSize: "0.74rem", opacity: 0.8 }}>{tile.sub}</div>
          </div>
        </motion.a>
      ))}
    </div>
  );
}

export function CountUp({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const reduced = useReducedMotion();
  const [val, setVal] = useState<number>(target);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (reduced || !target || animatedRef.current) return;
    const el = ref.current;
    if (!el) return;

    const run = () => {
      if (animatedRef.current) return;
      animatedRef.current = true;
      const t0 = performance.now();
      const dur = 1000;
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / dur);
        const ease = 1 - Math.pow(1 - p, 3);
        setVal(Math.round(target * ease));
        if (p < 1) requestAnimationFrame(tick);
      };
      setVal(0);
      requestAnimationFrame(tick);
    };

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top <= vh) {
      run();
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, reduced]);

  return (
    <span ref={ref}>
      {val}
      {suffix ? <i>{suffix}</i> : null}
    </span>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="scroll-progress"
      aria-hidden="true"
      style={{ scaleX }}
    />
  );
}

export function HeroSpotlight({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty(
      "--mx",
      (((e.clientX - r.left) / r.width) * 100).toFixed(1) + "%"
    );
    el.style.setProperty(
      "--my",
      (((e.clientY - r.top) / r.height) * 100).toFixed(1) + "%"
    );
  };

  return (
    <header ref={ref} className={className} id={id} onPointerMove={onPointerMove}>
      {children}
    </header>
  );
}

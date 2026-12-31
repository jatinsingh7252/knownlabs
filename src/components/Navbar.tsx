"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { waLink } from "@/lib/supabase";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/blogs", label: "Blogs" },
  { href: "/founder", label: "Founder" },
  { href: "/faq", label: "FAQ" },
];

export function Navbar() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const skipMotion = mounted && Boolean(reduced);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/blogs")
      return pathname === "/blogs" || pathname.startsWith("/blog/");
    return pathname === href;
  };

  const talkUrl = waLink("Hi KnownLabs! I want to discuss a project.");

  return (
    <>
      <header className={`nav-shell${scrolled ? " scrolled" : ""}`}>
        <motion.nav
          className="site"
          id="nav"
          aria-label="Primary navigation"
          initial={skipMotion ? false : { y: -22, opacity: 0.92, scale: 0.97 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={
            skipMotion
              ? { duration: 0 }
              : { type: "spring", stiffness: 320, damping: 24 }
          }
        >
          <div className="nav-inner">
            <motion.div
              whileHover={skipMotion ? undefined : { scale: 1.03 }}
              whileTap={skipMotion ? undefined : { scale: 0.97 }}
            >
              <Link className="brand" href="/" aria-label="KnownLabs home">
                <img
                  className="logo"
                  src="/assets/img/logo-k.png"
                  alt="KnownLabs logo"
                />
                <span>
                  Known<span className="labs">Labs</span>
                  <span className="dot">.</span>
                </span>
              </Link>
            </motion.div>

            <ul className="nav-links" id="navLinks">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <motion.div
                      whileHover={skipMotion ? undefined : { y: -1 }}
                      whileTap={skipMotion ? undefined : { scale: 0.96 }}
                      transition={{ type: "spring", stiffness: 420, damping: 26 }}
                    >
                      <Link
                        className={`nav-link${active ? " spy-active" : ""}`}
                        href={item.href}
                      >
                        <span className="nav-link-txt">{item.label}</span>
                        {active ? (
                          <motion.span
                            layoutId="kl-nav-pill"
                            className="nav-pill-bg"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                          />
                        ) : null}
                      </Link>
                    </motion.div>
                  </li>
                );
              })}
            </ul>

            <div className="nav-actions">
              <motion.a
                className="nav-cta-pair"
                href={talkUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={skipMotion ? undefined : { y: -1, scale: 1.02 }}
                whileTap={skipMotion ? undefined : { scale: 0.96 }}
                transition={{ type: "spring", stiffness: 380, damping: 22 }}
              >
                <span className="nav-cta-arrow" aria-hidden="true">
                  ↗
                </span>
                <span className="btn btn-primary nav-cta">Let&apos;s Talk</span>
              </motion.a>
              <motion.button
                className="burger"
                id="burger"
                type="button"
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mmenu"
                onClick={() => setMenuOpen(true)}
                whileTap={skipMotion ? undefined : { scale: 0.92 }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </motion.button>
            </div>
          </div>
        </motion.nav>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="mmenu open"
            id="mmenu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={skipMotion ? false : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={skipMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: skipMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mmenu-top">
              <span className="mmenu-brand">
                Known<span>Labs</span>.
              </span>
              <button
                className="close"
                id="mclose"
                type="button"
                aria-label="Close menu"
                aria-expanded={true}
                onClick={() => setMenuOpen(false)}
              >
                ✕
              </button>
            </div>
            <div className="mmenu-links">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={skipMotion ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: skipMotion ? 0 : 0.22,
                    delay: skipMotion ? 0 : 0.04 + idx * 0.035,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    className={isActive(item.href) ? "active" : ""}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <motion.a
              className="m-cta"
              href={talkUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={skipMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: skipMotion ? 0 : 0.25, delay: skipMotion ? 0 : 0.28 }}
            >
              Let&apos;s Talk →
            </motion.a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

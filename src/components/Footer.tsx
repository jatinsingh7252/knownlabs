import React from "react";
import Link from "next/link";
import { waLink } from "@/lib/supabase";
import { Reveal } from "@/components/MotionPrimitives";

export function Footer() {
  const year = Math.max(2027, new Date().getFullYear());

  return (
    <footer className="site">
      <div className="wrap">
        <Reveal className="f-panel">
          <div className="f-grid">
            <div className="f-brand">
              <div className="f-brand-head">
                <img
                  className="logo"
                  src="/assets/img/logo-k.png"
                  alt="KnownLabs logo"
                />
                <div className="f-word">
                  Known<span className="labs">Labs</span>
                  <span className="dot">.</span>
                </div>
              </div>
              <p>
                A full-stack digital agency in Bengaluru — design, technology,
                and growth under one roof.
              </p>
              <div className="socials">
                <a
                  href="https://www.instagram.com/knownlabs.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/dev-jatinsingh/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h4>Explore</h4>
              <ul className="f-links">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li>
                  <Link href="/services">Services</Link>
                </li>
                <li>
                  <Link href="/projects">Projects</Link>
                </li>
                <li>
                  <Link href="/blogs">Blogs</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4>Company</h4>
              <ul className="f-links">
                <li>
                  <Link href="/founder">Founder</Link>
                </li>
                <li>
                  <Link href="/faq">FAQ</Link>
                </li>
                <li>
                  <Link href="/#contact">Contact</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4>Get in touch</h4>
              <ul className="f-links">
                <li>
                  <a href="tel:+919835059241">+91 98350 59241</a>
                </li>
                <li>
                  <a
                    href={waLink("Hi KnownLabs! I want to discuss a project.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/knownlabs.in"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <Link href="/#contact">Send an inquiry</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="f-bottom">
            <span>© {year} KnownLabs. All rights reserved.</span>
            <div className="f-legal">
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms">Terms</Link>
              <span>
                Designed &amp; built by Known
                <span style={{ color: "var(--amber-d)" }}>Labs</span>
                <span style={{ color: "var(--amber-d)" }}>.</span>
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}

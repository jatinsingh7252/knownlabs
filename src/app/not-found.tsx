import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "404 — Page Not Found | KnownLabs",
  description: "The page you are looking for could not be found on KnownLabs.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main>
        <header className="page-hero" style={{ paddingBottom: "100px" }}>
          <div className="wash" />
          <div className="wrap">
            <div className="eyebrow">ERROR 404</div>
            <h1>
              This page isn&apos;t <span className="grad">Known</span> yet.
            </h1>
            <p className="sub">
              The link you followed may be broken or moved. Let&apos;s get you
              back on track.
            </p>
            <div
              className="hlite-ctas"
              style={{ justifyContent: "center", marginTop: "34px" }}
            >
              <Link className="btn btn-primary" href="/">
                Back to Home
              </Link>
              <Link className="btn btn-ghost" href="/projects">
                See our work
              </Link>
            </div>
          </div>
        </header>
      </main>
      <Footer />
    </>
  );
}

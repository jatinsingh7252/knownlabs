import type { Metadata, Viewport } from "next";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/caveat/600.css";
import "@fontsource/caveat/700.css";
import { SITE_URL } from "@/lib/supabase";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#f3f3f1",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "KnownLabs — Web Development, UI/UX & SEO Agency Bengaluru",
    template: "%s",
  },
  description:
    "KnownLabs is a full-stack digital agency in Bengaluru building custom websites, mobile apps, UI/UX design, SEO, social media, and video editing.",
  authors: [{ name: "KnownLabs" }],
  robots: { index: true, follow: true },
  icons: {
    icon: "/assets/img/favicon.png",
  },
  openGraph: {
    type: "website",
    siteName: "KnownLabs",
    locale: "en_IN",
    images: [
      {
        url: "/assets/img/og-image.png",
        width: 1200,
        height: 630,
        alt: "KnownLabs — Full-Stack Digital Agency, Bengaluru",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/assets/img/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

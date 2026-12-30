import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, Caveat } from "next/font/google";
import { SITE_URL } from "@/lib/supabase";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-hand",
  display: "swap",
});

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
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} ${caveat.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

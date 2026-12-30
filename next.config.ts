import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/services.html", destination: "/services", permanent: true },
      { source: "/projects.html", destination: "/projects", permanent: true },
      { source: "/blogs.html", destination: "/blogs", permanent: true },
      { source: "/founder.html", destination: "/founder", permanent: true },
      { source: "/faq.html", destination: "/faq", permanent: true },
      { source: "/privacy-policy.html", destination: "/privacy-policy", permanent: true },
      { source: "/terms.html", destination: "/terms", permanent: true },
      {
        source: "/blog.html",
        has: [{ type: "query", key: "slug", value: "(?<slug>.+)" }],
        destination: "/blog/:slug",
        permanent: true,
      },
      { source: "/blog.html", destination: "/blogs", permanent: true },
      { source: "/blog/:slug.html", destination: "/blog/:slug", permanent: true },
      { source: "/admin/index.html", destination: "/admin", permanent: true },
    ];
  },
};

export default nextConfig;

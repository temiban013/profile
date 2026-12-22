import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// React 19.2 dev mode uses eval() for call-stack reconstruction;
// production builds never do. Gate 'unsafe-eval' to dev only so the
// production CSP stays hardened.
const scriptSrc = [
  "'self'",
  "'unsafe-inline'",
  ...(isDev ? ["'unsafe-eval'"] : []),
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
  "https://va.vercel-scripts.com",
].join(" ");

const nextConfig: NextConfig = {
  devIndicators: false,
  // Dev only: let a phone on the local network load dev assets and HMR.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    // The résumé left the site on 2026-12-21 (decision D100).
    return [
      "/resume",
      "/Mario-R-Ayala-Resume-EN.pdf",
      "/Mario-R-Ayala-Resume-ES.pdf",
    ].map((source) => ({ source, destination: "/#fundador", permanent: true }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "geolocation=(), microphone=(), camera=()",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              `script-src ${scriptSrc}`,
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https:",
              "font-src 'self'",
              "connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://vitals.vercel-insights.com https://va.vercel-scripts.com",
              "frame-src 'self' https://calendly.com",
              "object-src 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              // Production only: over plain http on a LAN IP (phone testing against
              // `pnpm dev -H 0.0.0.0`) it rewrites every asset URL to https and
              // the page loads unstyled. localhost is exempt, a LAN IP is not.
              ...(isDev ? [] : ["upgrade-insecure-requests"]),
            ].join("; "),
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "https://www.nitainodigital.com",
          },
        ],
      },
      {
        source: "/feed.xml",
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
    ];
  },
};

export default nextConfig;

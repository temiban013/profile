// app/robots.ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL || "https://www.nitainodigital.com";

  return {
    rules: [
      {
        // Every crawler may read the whole site, AI assistants included
        userAgent: "*",
        allow: "/",
      },
      {
        // Named so link previews keep working if the rule above ever narrows
        userAgent: ["LinkedInBot", "facebookexternalhit", "Twitterbot", "WhatsApp"],
        allow: "/",
      },
      {
        userAgent: "Claude-User",
        allow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    // Add additional host information for better crawling
    host: baseUrl,
  };
}

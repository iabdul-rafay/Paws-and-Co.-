import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/messages", "/profile", "/onboarding"] },
    sitemap: "https://petpalconnect.app/sitemap.xml",
  };
}

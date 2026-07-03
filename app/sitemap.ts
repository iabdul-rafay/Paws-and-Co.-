import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://petpalconnect.app", lastModified: new Date(), priority: 1 },
    { url: "https://petpalconnect.app/map", lastModified: new Date(), priority: 0.8 },
    { url: "https://petpalconnect.app/events", lastModified: new Date(), priority: 0.7 },
    { url: "https://petpalconnect.app/community/groups", lastModified: new Date(), priority: 0.7 },
  ];
}

import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "PetPal Connect",
    short_name: "PetPal",
    description: "Find your pet's best friends and yours too.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8F4F0",
    theme_color: "#FF8A65",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

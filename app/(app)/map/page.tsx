"use client";

import dynamic from "next/dynamic";
import { PawLoader } from "@/components/shared/paw-loader";

// react-leaflet touches window/document, so it must be client-only, loaded
// after mount (no SSR).
const MapView = dynamic(() => import("@/components/map/map-view").then((m) => m.MapView), {
  ssr: false,
  loading: () => <PawLoader label="Loading the map..." />,
});

export default function MapPage() {
  return <MapView />;
}

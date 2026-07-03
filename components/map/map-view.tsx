"use client";

import { useEffect, useMemo, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { LocateFixed, Star } from "lucide-react";
import type { Place, PlaceCategory } from "@/types";
import { seedPlaces } from "@/lib/data/seed";

const CATEGORY_META: Record<PlaceCategory, { label: string; emoji: string; color: string }> = {
  vet: { label: "Vets", emoji: "🩺", color: "#4ECDC4" },
  pet_store: { label: "Pet Stores", emoji: "🛍️", color: "#FF8A65" },
  groomer: { label: "Groomers", emoji: "✂️", color: "#B57EDC" },
  dog_park: { label: "Dog Parks", emoji: "🌳", color: "#6FCF97" },
  cafe: { label: "Pet Cafés", emoji: "☕", color: "#FFCC5C" },
};

function makeIcon(category: PlaceCategory, active = false) {
  const meta = CATEGORY_META[category];
  return L.divIcon({
    html: `<div style="
      background:${meta.color};
      width:${active ? 40 : 32}px; height:${active ? 40 : 32}px;
      border-radius:999px 999px 999px 2px;
      transform: rotate(45deg);
      display:flex; align-items:center; justify-content:center;
      box-shadow:0 4px 10px rgba(0,0,0,.25);
      border:2px solid white;
    "><span style="transform:rotate(-45deg); font-size:${active ? 18 : 14}px;">${meta.emoji}</span></div>`,
    className: "",
    iconSize: [active ? 40 : 32, active ? 40 : 32],
    iconAnchor: [active ? 20 : 16, active ? 40 : 32],
    popupAnchor: [0, -30],
  });
}

const userIcon = L.divIcon({
  html: `<div style="width:18px;height:18px;border-radius:999px;background:#4285F4;border:3px solid white;box-shadow:0 0 0 4px rgba(66,133,244,.3);"></div>`,
  className: "",
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

function FlyTo({ center }: { center: [number, number] | null }) {
  const map = useMap();
  useEffect(() => {
    if (center) map.flyTo(center, 14, { duration: 0.8 });
  }, [center, map]);
  return null;
}

export function MapView() {
  const [active, setActive] = useState<Set<PlaceCategory>>(new Set(Object.keys(CATEGORY_META) as PlaceCategory[]));
  const [userLoc, setUserLoc] = useState<[number, number] | null>(null);
  const [flyTarget, setFlyTarget] = useState<[number, number] | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState<string | null>(null);

  const places: Place[] = seedPlaces;
  const filtered = useMemo(() => places.filter((p) => active.has(p.category)), [places, active]);

  const toggleCategory = (cat: PlaceCategory) => {
    setActive((prev) => {
      const next = new Set(prev);
      next.has(cat) ? next.delete(cat) : next.add(cat);
      return next;
    });
  };

  const useMyLocation = () => {
    if (!("geolocation" in navigator)) {
      setLocError("Geolocation isn't available in this browser.");
      return;
    }
    setLocating(true);
    setLocError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const loc: [number, number] = [pos.coords.latitude, pos.coords.longitude];
        setUserLoc(loc);
        setFlyTarget(loc);
        setLocating(false);
      },
      () => {
        setLocError("Couldn't get your location — check permissions and try again.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const focusPlace = (p: Place) => {
    setFocusedId(p.id);
    setFlyTarget([p.lat, p.lng]);
  };

  const islamabad: [number, number] = [33.66, 73.05];

  return (
    <div className="flex h-[calc(100vh-64px)] flex-col md:flex-row">
      {/* Sidebar */}
      <div className="order-2 w-full shrink-0 overflow-y-auto border-t border-border bg-surface p-4 md:order-1 md:h-full md:w-80 md:border-r md:border-t-0">
        <button
          onClick={useMyLocation}
          className="mb-4 flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-heading font-semibold text-white shadow-soft"
        >
          <LocateFixed size={16} /> {locating ? "Locating..." : "Use my location"}
        </button>
        {locError && <p className="mb-3 text-xs text-danger">{locError}</p>}

        <div className="mb-4 flex flex-wrap gap-2">
          {(Object.keys(CATEGORY_META) as PlaceCategory[]).map((cat) => {
            const meta = CATEGORY_META[cat];
            const isOn = active.has(cat);
            return (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className="flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors"
                style={{
                  borderColor: isOn ? meta.color : "var(--color-border)",
                  backgroundColor: isOn ? `${meta.color}22` : "transparent",
                  color: isOn ? meta.color : "var(--color-muted-foreground)",
                }}
              >
                {meta.emoji} {meta.label}
              </button>
            );
          })}
        </div>

        <p className="mb-2 text-xs font-heading font-semibold uppercase tracking-wide text-muted-foreground">
          {filtered.length} places nearby
        </p>
        <div className="space-y-2">
          {filtered.map((p) => (
            <button
              key={p.id}
              onClick={() => focusPlace(p)}
              className={`block w-full rounded-md border p-3 text-left transition-colors ${
                focusedId === p.id ? "border-primary bg-primary/5" : "border-border hover:bg-muted"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-heading font-semibold text-ink">
                    {CATEGORY_META[p.category].emoji} {p.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{p.address}</p>
                </div>
                <span className="flex shrink-0 items-center gap-0.5 text-xs font-semibold text-ink">
                  <Star size={11} className="fill-accent text-accent" /> {p.rating}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Map */}
      <div className="order-1 h-[50vh] w-full md:order-2 md:h-full md:flex-1">
        <MapContainer center={islamabad} zoom={12} className="h-full w-full" scrollWheelZoom>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <FlyTo center={flyTarget} />

          {filtered.map((p) => (
            <Marker
              key={p.id}
              position={[p.lat, p.lng]}
              icon={makeIcon(p.category, focusedId === p.id)}
              eventHandlers={{ click: () => setFocusedId(p.id) }}
            >
              <Popup>
                <div className="text-sm">
                  <p className="font-semibold">{CATEGORY_META[p.category].emoji} {p.name}</p>
                  <p className="text-xs text-gray-500">{p.address}</p>
                  <p className="mt-1 text-xs">★ {p.rating} · {CATEGORY_META[p.category].label}</p>
                  <a
                    className="mt-1 inline-block text-xs font-semibold text-blue-600"
                    href={`https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Get directions →
                  </a>
                </div>
              </Popup>
            </Marker>
          ))}

          {userLoc && (
            <Marker position={userLoc} icon={userIcon}>
              <Popup>You are here</Popup>
            </Marker>
          )}
        </MapContainer>
      </div>
    </div>
  );
}

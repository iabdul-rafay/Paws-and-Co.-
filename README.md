# 🐾 PetPal Connect

> Find your pet's best friends and yours too.

A fully wired, working prototype: real client-side auth, a real interactive map, functional communities, profiles with photo/video uploads, playdate matching, and messaging — all built on Next.js 15 with state persisted to `localStorage` so it survives refreshes. Structured so the Supabase backend from `petpal-connect-blueprint.md` can be dropped in without restructuring the UI.

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000. Verified end-to-end with `npm run build` — 18 routes, zero TypeScript/lint errors. (Google Fonts are fetched at build time, so you need normal internet access — sandboxes that block `fonts.googleapis.com` will fail on that one step only.)

## Try it out

1. **Sign up** at `/auth/sign-up` — email+password, phone+OTP (any 6 digits work in demo mode), or the mock Google/Apple buttons.
2. You'll be walked into **Add your first pet** (`/pets/new`) — upload real photos from your device, pick traits, set energy level.
3. Land on **`/home`** — your feed, stories tray, quick links.
4. **`/map`** — a real Leaflet + OpenStreetMap map, pan/zoom/geolocate, with 13 seeded vets/pet stores/groomers/dog parks/cafés around Islamabad–Rawalpindi. Filter by category, click a pin or list item to fly to it, "Get directions" opens Google Maps.
5. **`/community`** — join or create groups, post text/photo/video, like and comment.
6. **`/playdates`** — swipe (button-based) through other seeded pets; swiping right on Cooper or Biscuit always matches (demo hook) and opens the match modal → message flow.
7. **`/profile`** and **`/u/[username]`** — edit your profile photo/bio, follow other (seeded) users, see mutual-follow "Friends" badge.
8. **`/messages`** — real per-thread chat, persisted locally.

Demo seed accounts (any password works for these): `sarah.milo@demo.app`, `ahmed.luna@demo.app`, `priya.cooper@demo.app`, `zara.biscuit@demo.app`.

## What's real vs. mocked, honestly

**Really functional (client-side, persisted):** navigation/tabs, map (real tiles, real geolocation), group create/join/post/comment/like, profile + pet CRUD with real file uploads (`FileReader` → data URLs), follow/unfollow, playdate swiping + matching, chat.

**Mocked, by necessity (no backend credentials in this environment):**
- **Google/Apple sign-in** — simulates the OAuth round-trip and creates a demo account; wire real credentials via Supabase Auth's Google/Apple providers (already specced in the blueprint's `lib/supabase/*`).
- **Phone OTP** — any 6-digit code is accepted; wire to Supabase Auth phone provider (Twilio-backed) for real SMS.
- **Data persistence** — everything lives in `localStorage` via Zustand, scoped to your browser. Swap each store's logic for Supabase queries (schema already defined in the blueprint) to get real multi-user, cross-device data.
- **Map data** — 13 hand-placed seed locations. `components/map/map-view.tsx` is structured to swap in a real `places` table (or Overpass/Google Places API) with no UI changes.

## What's stubbed for a future pass

Lost & Found (the landing page section is still a preview only) and Events aren't built yet — natural next pieces.

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Zustand (+ persist) · Leaflet / react-leaflet · lucide-react · next-themes

## Env vars for the real backend (next step)

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_MAPBOX_TOKEN=        # optional if staying on Leaflet/OSM
ANTHROPIC_API_KEY=               # for the Lost & Found AI features
```


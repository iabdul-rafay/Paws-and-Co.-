"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Match } from "@/types";

interface PlaydateState {
  swipes: Record<string, "like" | "pass" | "super_like">; // key: `${swiperPetId}:${targetPetId}`
  matches: Match[];
  swipe: (swiperPetId: string, targetPetId: string, action: "like" | "pass" | "super_like") => Match | null;
  matchesForPet: (petId: string) => Match[];
  hasSwiped: (swiperPetId: string, targetPetId: string) => boolean;
}

// Demo pets "like back" so the swipe flow reliably produces matches.
const AUTO_LIKE_BACK = new Set(["p-cooper", "p-biscuit"]);

export const usePlaydateStore = create<PlaydateState>()(
  persist(
    (set, get) => ({
      swipes: {},
      matches: [],
      swipe: (swiperPetId, targetPetId, action) => {
        const key = `${swiperPetId}:${targetPetId}`;
        set((s) => ({ swipes: { ...s.swipes, [key]: action } }));

        if (action === "pass") return null;

        if (AUTO_LIKE_BACK.has(targetPetId)) {
          const existing = get().matches.find(
            (m) =>
              (m.petAId === swiperPetId && m.petBId === targetPetId) ||
              (m.petBId === swiperPetId && m.petAId === targetPetId)
          );
          if (existing) return existing;
          const match: Match = {
            id: crypto.randomUUID(),
            petAId: swiperPetId,
            petBId: targetPetId,
            matchedAt: new Date().toISOString(),
          };
          set((s) => ({ matches: [...s.matches, match] }));
          return match;
        }
        return null;
      },
      matchesForPet: (petId) => get().matches.filter((m) => m.petAId === petId || m.petBId === petId),
      hasSwiped: (swiperPetId, targetPetId) => `${swiperPetId}:${targetPetId}` in get().swipes,
    }),
    { name: "petpal-playdates" }
  )
);

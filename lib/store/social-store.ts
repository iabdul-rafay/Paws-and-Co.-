"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SocialState {
  // key: followerId -> Set of followedIds (stored as array for persistence)
  following: Record<string, string[]>;
  follow: (followerId: string, targetId: string) => void;
  unfollow: (followerId: string, targetId: string) => void;
  isFollowing: (followerId: string, targetId: string) => boolean;
  followers: (userId: string) => string[];
  followingList: (userId: string) => string[];
  isFriends: (aId: string, bId: string) => boolean;
}

export const useSocialStore = create<SocialState>()(
  persist(
    (set, get) => ({
      following: {
        "u-sarah": ["u-priya", "u-zara"],
        "u-priya": ["u-sarah"],
        "u-zara": ["u-ahmed"],
      },
      follow: (followerId, targetId) =>
        set((s) => {
          const list = new Set(s.following[followerId] ?? []);
          list.add(targetId);
          return { following: { ...s.following, [followerId]: Array.from(list) } };
        }),
      unfollow: (followerId, targetId) =>
        set((s) => ({
          following: {
            ...s.following,
            [followerId]: (s.following[followerId] ?? []).filter((id) => id !== targetId),
          },
        })),
      isFollowing: (followerId, targetId) => (get().following[followerId] ?? []).includes(targetId),
      followers: (userId) =>
        Object.entries(get().following)
          .filter(([, list]) => list.includes(userId))
          .map(([id]) => id),
      followingList: (userId) => get().following[userId] ?? [],
      isFriends: (aId, bId) => get().isFollowing(aId, bId) && get().isFollowing(bId, aId),
    }),
    { name: "petpal-social" }
  )
);

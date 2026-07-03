"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "@/types";
import { seedUsers } from "@/lib/data/seed";

interface Credentials {
  [emailOrPhone: string]: string; // demo-only, plaintext — never do this in production
}

interface AuthState {
  users: User[];
  credentials: Credentials;
  currentUserId: string | null;
  pendingPhone: string | null;
  hasHydrated: boolean;
  setHasHydrated: (v: boolean) => void;

  currentUser: () => User | null;
  findByEmail: (email: string) => User | undefined;
  findByPhone: (phone: string) => User | undefined;

  signUpWithEmail: (name: string, email: string, password: string) => { ok: boolean; error?: string };
  signInWithEmail: (email: string, password: string) => { ok: boolean; error?: string };
  sendPhoneOtp: (phone: string) => void;
  verifyPhoneOtp: (code: string) => { ok: boolean; error?: string };
  signInWithGoogle: () => Promise<void>;
  signInWithApple: () => Promise<void>;
  signOut: () => void;
  updateProfile: (patch: Partial<User>) => void;
}

function makeUsername(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, ".").replace(/(^\.|\.$)/g, "") + Math.floor(Math.random() * 90 + 10);
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      users: seedUsers,
      credentials: {},
      currentUserId: null,
      pendingPhone: null,
      hasHydrated: false,
      setHasHydrated: (v) => set({ hasHydrated: v }),

      currentUser: () => get().users.find((u) => u.id === get().currentUserId) ?? null,
      findByEmail: (email) => get().users.find((u) => u.email?.toLowerCase() === email.toLowerCase()),
      findByPhone: (phone) => get().users.find((u) => u.phone === phone),

      signUpWithEmail: (name, email, password) => {
        if (get().findByEmail(email)) {
          return { ok: false, error: "An account with this email already exists. Try signing in instead." };
        }
        const newUser: User = {
          id: crypto.randomUUID(),
          name,
          username: makeUsername(name),
          email,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({
          users: [...s.users, newUser],
          credentials: { ...s.credentials, [email.toLowerCase()]: password },
          currentUserId: newUser.id,
        }));
        return { ok: true };
      },

      signInWithEmail: (email, password) => {
        const user = get().findByEmail(email);
        if (!user) return { ok: false, error: "No account found for that email. Try creating one instead." };
        const stored = get().credentials[email.toLowerCase()];
        // Demo accounts (seed users) have no stored password — allow any password for them.
        if (stored !== undefined && stored !== password) {
          return { ok: false, error: "Incorrect password." };
        }
        set({ currentUserId: user.id });
        return { ok: true };
      },

      sendPhoneOtp: (phone) => {
        // Mock: in production this triggers a real SMS via Supabase/Twilio.
        set({ pendingPhone: phone });
      },

      verifyPhoneOtp: (code) => {
        if (code.length !== 6) return { ok: false, error: "Enter the 6-digit code." };
        const phone = get().pendingPhone;
        if (!phone) return { ok: false, error: "Request a code first." };
        let user = get().findByPhone(phone);
        if (!user) {
          user = {
            id: crypto.randomUUID(),
            name: "New Pet Parent",
            username: makeUsername("pet.parent"),
            phone,
            createdAt: new Date().toISOString(),
          };
          set((s) => ({ users: [...s.users, user as User] }));
        }
        set({ currentUserId: user.id, pendingPhone: null });
        return { ok: true };
      },

      signInWithGoogle: async () => {
        await new Promise((r) => setTimeout(r, 700)); // simulate OAuth round-trip
        const id = "u-google-demo";
        let user = get().users.find((u) => u.id === id);
        if (!user) {
          user = {
            id,
            name: "Google User",
            username: "google.demo",
            email: "demo.google@petpalconnect.app",
            createdAt: new Date().toISOString(),
          };
          set((s) => ({ users: [...s.users, user as User] }));
        }
        set({ currentUserId: id });
      },

      signInWithApple: async () => {
        await new Promise((r) => setTimeout(r, 700));
        const id = "u-apple-demo";
        let user = get().users.find((u) => u.id === id);
        if (!user) {
          user = {
            id,
            name: "Apple User",
            username: "apple.demo",
            email: "demo.apple@petpalconnect.app",
            createdAt: new Date().toISOString(),
          };
          set((s) => ({ users: [...s.users, user as User] }));
        }
        set({ currentUserId: id });
      },

      signOut: () => set({ currentUserId: null }),

      updateProfile: (patch) => {
        const id = get().currentUserId;
        if (!id) return;
        set((s) => ({ users: s.users.map((u) => (u.id === id ? { ...u, ...patch } : u)) }));
      },
    }),
    {
      name: "petpal-auth",
      onRehydrateStorage: () => (state) => state?.setHasHydrated(true),
    }
  )
);

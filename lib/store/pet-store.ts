"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Pet } from "@/types";
import { seedPets } from "@/lib/data/seed";

interface PetState {
  pets: Pet[];
  addPet: (pet: Omit<Pet, "id" | "createdAt"> & { id?: string; createdAt?: string }) => Pet;
  updatePet: (id: string, patch: Partial<Pet>) => void;
  deletePet: (id: string) => void;
  petsByOwner: (ownerId: string) => Pet[];
  getPet: (id: string) => Pet | undefined;
}

export const usePetStore = create<PetState>()(
  persist(
    (set, get) => ({
      pets: seedPets,
      addPet: (pet) => {
        const newPet: Pet = { 
          ...pet, 
          id: pet.id || crypto.randomUUID(), 
          createdAt: pet.createdAt || new Date().toISOString() 
        };
        set((s) => ({ pets: [...s.pets, newPet] }));
        return newPet;
      },
      updatePet: (id, patch) => set((s) => ({ pets: s.pets.map((p) => (p.id === id ? { ...p, ...patch } : p)) })),
      deletePet: (id) => set((s) => ({ pets: s.pets.filter((p) => p.id !== id) })),
      petsByOwner: (ownerId) => get().pets.filter((p) => p.ownerId === ownerId),
      getPet: (id) => get().pets.find((p) => p.id === id),
    }),
    { name: "petpal-pets" }
  )
);

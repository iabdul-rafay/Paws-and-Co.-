"use client";

import { useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Camera, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { TraitChips } from "@/components/pets/trait-chips";
import { useAuthStore } from "@/lib/store/auth-store";
import { usePetStore } from "@/lib/store/pet-store";
import { fileToDataUrl } from "@/lib/file-to-data-url";
import { supabase } from "@/lib/supabase";
import type { Species } from "@/types";

export default function NewPetPage() {
  const router = useRouter();
  const params = useSearchParams();
  const isOnboarding = params.get("onboarding") === "1";
  const user = useAuthStore((s) => s.currentUser());
  const addPet = usePetStore((s) => s.addPet);
  const fileRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [species, setSpecies] = useState<Species>("dog");
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState(1);
  const [energy, setEnergy] = useState(3);
  const [bio, setBio] = useState("");
  const [traits, setTraits] = useState<string[]>([]);
  const [favorites, setFavorites] = useState("");
  const [photos, setPhotos] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!user) return null;

  const onFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    const urls = await Promise.all(files.map(fileToDataUrl));
    setPhotos((p) => [...p, ...urls].slice(0, 6));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setIsSubmitting(true);
    
    const petData = {
      owner_id: user.id,
      name: name.trim(),
      species,
      breed: breed.trim() || null,
      age_years: age,
      energy_level: energy,
      bio: bio.trim() || null,
      traits,
      favorites: favorites.split(",").map((f) => f.trim()).filter(Boolean),
      photos,
      vaccinated: false,
    };

    const { data, error } = await supabase.from("pets").insert(petData).select().single();

    if (error) {
      console.error("Error saving to Supabase:", error);
      alert("Failed to save pet profile. Check console for details.");
      setIsSubmitting(false);
      return;
    }

    // Save to local Zustand store as well so it updates instantly in the UI
    addPet({
      id: data.id,
      ownerId: data.owner_id,
      name: data.name,
      species: data.species,
      breed: data.breed || undefined,
      ageYears: data.age_years,
      energyLevel: data.energy_level,
      bio: data.bio || undefined,
      traits: data.traits,
      favorites: data.favorites,
      photos: data.photos,
      vaccinated: data.vaccinated,
    });
    
    setIsSubmitting(false);
    router.push(isOnboarding ? "/home" : `/pets/${data.id}`);
  };

  return (
    <Container className="max-w-xl py-10">
      <h1 className="font-display text-2xl font-semibold text-ink">
        {isOnboarding ? "Add your first pet 🐾" : "Add a pet"}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {isOnboarding ? "Let's build their profile — you can add more anytime." : "Give them a profile worth showing off."}
      </p>

      <form onSubmit={submit} className="mt-6 space-y-5 rounded-lg border border-border bg-surface p-6 shadow-soft">
        <div>
          <span className="mb-2 block text-sm font-medium text-ink">Photos</span>
          <div className="flex flex-wrap gap-3">
            {photos.map((p, i) => (
              <div key={i} className="relative h-20 w-20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p} alt={`Photo ${i + 1}`} className="h-full w-full rounded-md object-cover" />
                <button
                  type="button"
                  onClick={() => setPhotos((ph) => ph.filter((_, j) => j !== i))}
                  className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-white"
                >
                  <X size={11} />
                </button>
              </div>
            ))}
            {photos.length < 6 && (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-md border-2 border-dashed border-border text-muted-foreground"
              >
                <Camera size={18} /> <span className="text-[10px]">Add</span>
              </button>
            )}
            <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={onFiles} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink">Name</span>
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Milo"
              className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink">Species</span>
            <select value={species} onChange={(e) => setSpecies(e.target.value as Species)}
              className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm">
              <option value="dog">Dog</option>
              <option value="cat">Cat</option>
              <option value="other">Other</option>
            </select>
          </label>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink">Breed</span>
            <input value={breed} onChange={(e) => setBreed(e.target.value)} placeholder="Golden Retriever"
              className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink">Age (years)</span>
            <input type="number" min={0} max={30} value={age} onChange={(e) => setAge(Number(e.target.value))}
              className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
          </label>
        </div>

        <label className="block">
          <span className="mb-1.5 flex justify-between text-sm font-medium text-ink">
            <span>Energy level</span> <span className="text-muted-foreground">{energy}/5</span>
          </span>
          <input type="range" min={1} max={5} value={energy} onChange={(e) => setEnergy(Number(e.target.value))} className="w-full accent-[--color-primary]" />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">Bio</span>
          <textarea rows={2} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="What makes them, them?"
            className="w-full resize-none rounded-md border border-border bg-background px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
        </label>

        <div>
          <span className="mb-2 block text-sm font-medium text-ink">Personality</span>
          <TraitChips selected={traits} onChange={setTraits} />
        </div>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">Favorites (comma separated)</span>
          <input value={favorites} onChange={(e) => setFavorites(e.target.value)} placeholder="Tennis balls, peanut butter, beach runs"
            className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
        </label>

        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : (isOnboarding ? "Finish & go to PetPal 🎉" : "Save pet profile")}
        </Button>
      </form>
    </Container>
  );
}

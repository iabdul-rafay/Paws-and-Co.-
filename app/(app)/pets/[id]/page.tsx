"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ShieldCheck, PawPrint } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { usePetStore } from "@/lib/store/pet-store";
import { useAuthStore } from "@/lib/store/auth-store";
import { PawLoader } from "@/components/shared/paw-loader";

export default function PetProfilePage() {
  const { id } = useParams<{ id: string }>();
  const pet = usePetStore((s) => s.getPet(id));
  const owner = useAuthStore((s) => (pet ? s.users.find((u) => u.id === pet.ownerId) : undefined));
  const [activePhoto, setActivePhoto] = useState(0);

  if (!pet) return <PawLoader label="Fetching this pet's profile..." />;

  return (
    <Container className="max-w-3xl py-8">
      <div className="overflow-hidden rounded-lg border border-border bg-surface shadow-soft">
        <div className="relative flex h-64 items-center justify-center bg-gradient-to-br from-primary/25 via-accent/20 to-secondary/25 sm:h-80">
          {pet.photos.length > 0 ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={pet.photos[activePhoto]} alt={pet.name} className="h-full w-full object-cover" />
          ) : (
            <PawPrint size={64} className="text-primary/50" />
          )}
          {pet.vaccinated && (
            <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-surface/90 px-3 py-1.5 text-xs font-medium text-success">
              <ShieldCheck size={14} /> Vaccinated
            </span>
          )}
        </div>

        {pet.photos.length > 1 && (
          <div className="flex gap-2 overflow-x-auto p-3">
            {pet.photos.map((p, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                src={p}
                onClick={() => setActivePhoto(i)}
                className={`h-14 w-14 shrink-0 cursor-pointer rounded-md object-cover ${activePhoto === i ? "ring-2 ring-primary" : "opacity-70"}`}
                alt=""
              />
            ))}
          </div>
        )}

        <div className="p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="font-display text-2xl font-semibold text-ink">{pet.name}</h1>
            <span className="text-sm text-muted-foreground">
              {pet.breed ?? pet.species} {pet.ageYears !== undefined && `· ${pet.ageYears}y`}
            </span>
          </div>

          {owner && (
            <Link href={`/u/${owner.username}`} className="mt-1 inline-block text-sm text-primary hover:underline">
              Owned by {owner.name}
            </Link>
          )}

          {pet.bio && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pet.bio}</p>}

          {pet.traits.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {pet.traits.map((t) => <Badge key={t} variant="primary" size="sm">{t}</Badge>)}
            </div>
          )}

          {pet.favorites.length > 0 && (
            <div className="mt-5 border-t border-border pt-4">
              <p className="text-xs font-heading font-semibold uppercase tracking-wide text-muted-foreground">Favorites</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {pet.favorites.map((f) => <Badge key={f} variant="muted" size="sm">{f}</Badge>)}
              </div>
            </div>
          )}

          <div className="mt-5 border-t border-border pt-4">
            <p className="text-xs font-heading font-semibold uppercase tracking-wide text-muted-foreground">Energy level</p>
            <div className="mt-2 flex gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <span key={n} className={`h-2 flex-1 rounded-full ${n <= pet.energyLevel ? "bg-primary" : "bg-muted"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}

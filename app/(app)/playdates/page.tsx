"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { X, Heart, Star, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MatchModal } from "@/components/playdates/match-modal";
import { useAuthStore } from "@/lib/store/auth-store";
import { usePetStore } from "@/lib/store/pet-store";
import { usePlaydateStore } from "@/lib/store/playdate-store";
import { useChatStore } from "@/lib/store/chat-store";
import { useMounted } from "@/hooks/use-mounted";
import type { Match, Pet } from "@/types";

export default function PlaydatesPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.currentUser());
  const users = useAuthStore((s) => s.users);
  const allPets = usePetStore((s) => s.pets);
  const myPets = useMemo(() => (user ? allPets.filter((p) => p.ownerId === user.id) : []), [user, allPets]);
  const swipe = usePlaydateStore((s) => s.swipe);
  const hasSwiped = usePlaydateStore((s) => s.hasSwiped);
  const getOrCreateThread = useChatStore((s) => s.getOrCreateThread);
  const mounted = useMounted();

  const [selectedPetId, setSelectedPetId] = useState<string>(myPets[0]?.id ?? "");
  const [cursor, setCursor] = useState(0);
  const [match, setMatch] = useState<{ mine: Pet; theirs: Pet } | null>(null);

  const selectedPet = myPets.find((p) => p.id === selectedPetId) ?? myPets[0];

  const candidates = useMemo(() => {
    if (!selectedPet) return [];
    return allPets.filter((p) => p.ownerId !== user?.id && !hasSwiped(selectedPet.id, p.id));
  }, [allPets, selectedPet, user, hasSwiped]);

  if (!mounted || !user) return null;

  if (myPets.length === 0) {
    return (
      <Container className="max-w-md py-20 text-center">
        <p className="text-4xl">🐾</p>
        <h1 className="mt-3 font-display text-xl font-semibold text-ink">Add a pet to start matching</h1>
        <p className="mt-2 text-sm text-muted-foreground">Playdates are matched pet-to-pet — add your pet&apos;s profile first.</p>
        <Link href="/pets/new"><Button className="mt-5">Add your pet</Button></Link>
      </Container>
    );
  }

  const current = candidates[cursor];

  const act = (action: "pass" | "like" | "super_like") => {
    if (!selectedPet || !current) return;
    const result = swipe(selectedPet.id, current.id, action);
    if (result) {
      setMatch({ mine: selectedPet, theirs: current });
    } else {
      setCursor((c) => c + 1);
    }
  };

  const closeMatch = () => {
    setMatch(null);
    setCursor((c) => c + 1);
  };

  const messageMatch = () => {
    if (!match) return;
    const ownerId = allPets.find((p) => p.id === match.theirs.id)?.ownerId;
    if (!ownerId) return;
    const thread = getOrCreateThread([user.id, ownerId]);
    setMatch(null);
    router.push(`/messages/${thread.id}`);
  };

  const owner = current ? users.find((u) => u.id === current.ownerId) : undefined;

  return (
    <Container className="max-w-lg py-8">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">Playdates</h1>
        {myPets.length > 1 && (
          <select
            value={selectedPet?.id}
            onChange={(e) => { setSelectedPetId(e.target.value); setCursor(0); }}
            className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm"
          >
            {myPets.map((p) => <option key={p.id} value={p.id}>Matching for {p.name}</option>)}
          </select>
        )}
      </div>
      <p className="mt-1 text-sm text-muted-foreground">Swipe to find {selectedPet?.name}&apos;s next best friend.</p>

      <div className="mt-6">
        {current ? (
          <div className="overflow-hidden rounded-lg border border-border bg-surface shadow-deep">
            <div className="relative flex h-72 items-center justify-center bg-gradient-to-br from-primary/25 via-accent/20 to-secondary/25">
              {current.photos[0] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={current.photos[0]} alt={current.name} className="h-full w-full object-cover" />
              ) : (
                <span className="text-6xl">🐾</span>
              )}
            </div>
            <div className="p-5">
              <div className="flex items-baseline justify-between">
                <h2 className="font-heading text-xl font-semibold text-ink">{current.name}</h2>
                <span className="text-sm text-muted-foreground">
                  {current.breed ?? current.species} {current.ageYears !== undefined && `· ${current.ageYears}y`}
                </span>
              </div>
              {owner && (
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin size={12} /> {owner.city ?? "Nearby"} · with {owner.name}
                </p>
              )}
              {current.bio && <p className="mt-2 text-sm text-muted-foreground">{current.bio}</p>}
              <div className="mt-3 flex flex-wrap gap-2">
                {current.traits.map((t) => <Badge key={t} variant="primary" size="sm">{t}</Badge>)}
              </div>
            </div>

            <div className="flex items-center justify-center gap-4 border-t border-border p-5">
              <button onClick={() => act("pass")} className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-border text-muted-foreground transition-transform hover:scale-105 hover:border-danger hover:text-danger">
                <X size={24} />
              </button>
              <button onClick={() => act("super_like")} className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-accent text-accent-foreground transition-transform hover:scale-105">
                <Star size={20} />
              </button>
              <button onClick={() => act("like")} className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-soft transition-transform hover:scale-105">
                <Heart size={24} />
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
            You&apos;ve seen everyone nearby for now — check back soon for new pets!
          </div>
        )}
      </div>

      {match && (
        <MatchModal myPet={match.mine} theirPet={match.theirs} onClose={closeMatch} onMessage={messageMatch} />
      )}
    </Container>
  );
}

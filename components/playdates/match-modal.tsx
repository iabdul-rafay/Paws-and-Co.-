"use client";

import { Button } from "@/components/ui/button";
import type { Pet } from "@/types";

export function MatchModal({
  myPet,
  theirPet,
  onClose,
  onMessage,
}: {
  myPet: Pet;
  theirPet: Pet;
  onClose: () => void;
  onMessage: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-5" onClick={onClose}>
      <div
        className="w-full max-w-sm animate-pop-in rounded-lg bg-surface p-8 text-center shadow-deep"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-5xl">🎉</p>
        <h2 className="mt-3 font-display text-2xl font-semibold text-ink">It&apos;s a match!</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {myPet.name} and {theirPet.name} both wagged right.
        </p>

        <div className="mt-6 flex items-center justify-center gap-3">
          <PetCircle pet={myPet} />
          <span className="text-2xl">🐾</span>
          <PetCircle pet={theirPet} />
        </div>

        <div className="mt-7 flex flex-col gap-2">
          <Button onClick={onMessage} className="w-full">Send a message</Button>
          <Button variant="ghost" onClick={onClose} className="w-full">Keep swiping</Button>
        </div>
      </div>
    </div>
  );
}

function PetCircle({ pet }: { pet: Pet }) {
  return (
    <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-primary bg-primary/10">
      {pet.photos[0] ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={pet.photos[0]} alt={pet.name} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-xl">🐾</div>
      )}
    </div>
  );
}

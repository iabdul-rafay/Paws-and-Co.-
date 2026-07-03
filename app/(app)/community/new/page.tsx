"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/lib/store/auth-store";
import { useCommunityStore } from "@/lib/store/community-store";
import type { Group } from "@/types";

const EMOJIS = ["🐕", "🐈", "🐾", "🏡", "🌳", "🚶", "🎾", "💉"];

export default function NewGroupPage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.currentUser());
  const createGroup = useCommunityStore((s) => s.createGroup);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<Group["type"]>("interest");
  const [emoji, setEmoji] = useState("🐾");
  const [city, setCity] = useState(user?.city ?? "");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !name.trim()) return;
    const g = createGroup({ name: name.trim(), description: description.trim(), type, emoji, city, createdBy: user.id });
    router.push(`/community/${g.slug}`);
  };

  return (
    <Container className="max-w-xl py-10">
      <h1 className="font-display text-2xl font-semibold text-ink">Create a group</h1>
      <p className="mt-1 text-sm text-muted-foreground">Start a space for your neighborhood, breed, or shared interest.</p>

      <form onSubmit={submit} className="mt-6 space-y-4 rounded-lg border border-border bg-surface p-6 shadow-soft">
        <div>
          <span className="mb-1.5 block text-sm font-medium text-ink">Pick an icon</span>
          <div className="flex flex-wrap gap-2">
            {EMOJIS.map((e) => (
              <button
                type="button"
                key={e}
                onClick={() => setEmoji(e)}
                className={`flex h-11 w-11 items-center justify-center rounded-md border text-xl ${emoji === e ? "border-primary bg-primary/10" : "border-border"}`}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">Group name</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Beagle Owners of Karachi"
            className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">Description</span>
          <textarea
            required
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What's this group about?"
            className="w-full resize-none rounded-md border border-border bg-background px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
          />
        </label>

        <div className="grid grid-cols-2 gap-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink">Type</span>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as Group["type"])}
              className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm"
            >
              <option value="neighborhood">Neighborhood</option>
              <option value="breed">Breed</option>
              <option value="interest">Interest</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-ink">City</span>
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Islamabad"
              className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm"
            />
          </label>
        </div>

        <Button type="submit" size="lg" className="w-full">Create group</Button>
      </form>
    </Container>
  );
}

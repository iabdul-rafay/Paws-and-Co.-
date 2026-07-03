"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { GroupCard } from "@/components/community/group-card";
import { useAuthStore } from "@/lib/store/auth-store";
import { useCommunityStore } from "@/lib/store/community-store";

export default function CommunityPage() {
  const user = useAuthStore((s) => s.currentUser());
  const groups = useCommunityStore((s) => s.groups);
  const [tab, setTab] = useState<"discover" | "mine">("discover");
  const [query, setQuery] = useState("");

  const visible = groups
    .filter((g) => (tab === "mine" ? user && g.memberIds.includes(user.id) : true))
    .filter((g) => g.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <Container className="py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">Community</h1>
          <p className="text-sm text-muted-foreground">Neighborhood and breed groups for every kind of pet parent.</p>
        </div>
        <Link href="/community/new">
          <Button><Plus size={16} /> Create Group</Button>
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="flex rounded-full bg-muted p-1">
          <button
            onClick={() => setTab("discover")}
            className={`rounded-full px-4 py-1.5 text-sm font-heading font-medium ${tab === "discover" ? "bg-surface text-ink shadow-soft" : "text-muted-foreground"}`}
          >
            Discover
          </button>
          <button
            onClick={() => setTab("mine")}
            className={`rounded-full px-4 py-1.5 text-sm font-heading font-medium ${tab === "mine" ? "bg-surface text-ink shadow-soft" : "text-muted-foreground"}`}
          >
            My Groups
          </button>
        </div>
        <div className="flex flex-1 items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5">
          <Search size={15} className="text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search groups..."
            className="w-full bg-transparent text-sm focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((g) => (
          <GroupCard key={g.id} group={g} />
        ))}
        {visible.length === 0 && (
          <p className="col-span-full py-10 text-center text-sm text-muted-foreground">
            {tab === "mine" ? "You haven't joined any groups yet." : "No groups match your search."}
          </p>
        )}
      </div>
    </Container>
  );
}

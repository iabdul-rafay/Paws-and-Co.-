"use client";

import Link from "next/link";
import { Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/lib/store/auth-store";
import { useCommunityStore } from "@/lib/store/community-store";
import type { Group } from "@/types";

export function GroupCard({ group }: { group: Group }) {
  const user = useAuthStore((s) => s.currentUser());
  const joinGroup = useCommunityStore((s) => s.joinGroup);
  const leaveGroup = useCommunityStore((s) => s.leaveGroup);

  const joined = !!user && group.memberIds.includes(user.id);

  return (
    <div className="flex flex-col rounded-lg border border-border bg-surface p-5 shadow-soft">
      <div className="flex items-start justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/15 text-2xl">
          {group.emoji}
        </span>
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Users size={13} /> {group.memberIds.length}
        </span>
      </div>
      <Link href={`/community/${group.slug}`} className="mt-3 font-heading text-base font-semibold text-ink hover:text-primary">
        {group.name}
      </Link>
      <p className="mt-1 line-clamp-2 flex-1 text-sm text-muted-foreground">{group.description}</p>
      <div className="mt-4 flex items-center gap-2">
        <Button
          size="sm"
          variant={joined ? "outline" : "primary"}
          className="flex-1"
          onClick={() => user && (joined ? leaveGroup(group.id, user.id) : joinGroup(group.id, user.id))}
        >
          {joined ? "Joined ✓" : "Join"}
        </Button>
        <Link href={`/community/${group.slug}`}>
          <Button size="sm" variant="ghost">View</Button>
        </Link>
      </div>
    </div>
  );
}

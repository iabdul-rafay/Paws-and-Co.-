"use client";

import React from "react";
import Link from "next/link";
import { MapPinned, PawPrint, Users, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { StoriesTray } from "@/components/community/stories-tray";
import { PostComposer } from "@/components/community/post-composer";
import { PostCard } from "@/components/community/post-card";
import { useAuthStore } from "@/lib/store/auth-store";
import { useCommunityStore } from "@/lib/store/community-store";
import { seedPlaces } from "@/lib/data/seed";

export default function HomePage() {
  const user = useAuthStore((s) => s.currentUser());
  const groups = useCommunityStore((s) => s.groups);
  const posts = useCommunityStore((s) => s.posts);

  const joinedGroupIds = React.useMemo(() => {
    return groups.filter((g) => user && g.memberIds.includes(user.id)).map((g) => g.id);
  }, [groups, user]);

  const feed = React.useMemo(() => {
    return posts
      .filter((p) => !p.groupId || joinedGroupIds.includes(p.groupId))
      .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  }, [posts, joinedGroupIds]);

  const quickLinks = [
    { href: "/map", label: "Find a vet or pet store", icon: MapPinned, color: "var(--color-secondary)" },
    { href: "/playdates", label: "Find a playdate", icon: PawPrint, color: "var(--color-primary)" },
    { href: "/community", label: "Explore communities", icon: Users, color: "var(--color-accent)" },
  ];

  return (
    <Container className="grid gap-6 py-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-5">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">
            Hey {user?.name.split(" ")[0]} 👋
          </h1>
          <p className="text-sm text-muted-foreground">Here&apos;s what your pack is up to today.</p>
        </div>

        <StoriesTray />
        <PostComposer />

        <div className="space-y-4">
          {feed.length === 0 && (
            <div className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              No posts yet — join a group or share your first update!
            </div>
          )}
          {feed.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      </div>

      <aside className="space-y-4">
        <div className="rounded-lg border border-border bg-surface p-5 shadow-soft">
          <h3 className="font-heading text-sm font-semibold text-ink">Quick links</h3>
          <div className="mt-3 space-y-1.5">
            {quickLinks.map((q) => (
              <Link
                key={q.href}
                href={q.href}
                className="flex items-center gap-3 rounded-md px-2 py-2.5 text-sm text-ink transition-colors hover:bg-muted"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-md" style={{ backgroundColor: `${q.color}22` }}>
                  <q.icon size={17} color={q.color} />
                </span>
                {q.label}
                <ChevronRight size={15} className="ml-auto text-muted-foreground" />
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-border bg-surface p-5 shadow-soft">
          <h3 className="font-heading text-sm font-semibold text-ink">Trending pet spots</h3>
          <div className="mt-3 space-y-3">
            {seedPlaces.slice(0, 3).map((p) => (
              <div key={p.id} className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-medium text-ink">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.address}</p>
                </div>
                <span className="text-xs font-semibold text-accent-foreground">★ {p.rating}</span>
              </div>
            ))}
          </div>
          <Link href="/map" className="mt-3 block text-center text-xs font-heading font-semibold text-primary">
            See all on map →
          </Link>
        </div>
      </aside>
    </Container>
  );
}

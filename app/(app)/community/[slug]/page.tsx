"use client";

import { useParams, useRouter } from "next/navigation";
import { Users, MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/shared/avatar";
import { PostComposer } from "@/components/community/post-composer";
import { PostCard } from "@/components/community/post-card";
import { useAuthStore } from "@/lib/store/auth-store";
import { useCommunityStore } from "@/lib/store/community-store";
import { PawLoader } from "@/components/shared/paw-loader";

export default function GroupPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const user = useAuthStore((s) => s.currentUser());
  const users = useAuthStore((s) => s.users);
  const group = useCommunityStore((s) => s.getGroupBySlug(slug));
  const joinGroup = useCommunityStore((s) => s.joinGroup);
  const leaveGroup = useCommunityStore((s) => s.leaveGroup);
  const posts = useCommunityStore((s) => (group ? s.postsForGroup(group.id) : []));

  if (!group) return <PawLoader label="Looking for that group..." />;

  const joined = !!user && group.memberIds.includes(user.id);
  const members = group.memberIds.map((id) => users.find((u) => u.id === id)).filter(Boolean);

  return (
    <div>
      <div className="border-b border-border bg-gradient-to-br from-primary/10 via-surface to-secondary/10 py-10">
        <Container className="flex flex-wrap items-center gap-5">
          <span className="flex h-16 w-16 items-center justify-center rounded-lg bg-surface text-4xl shadow-soft">
            {group.emoji}
          </span>
          <div className="flex-1">
            <h1 className="font-display text-2xl font-semibold text-ink">{group.name}</h1>
            <p className="mt-1 max-w-xl text-sm text-muted-foreground">{group.description}</p>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Users size={13} /> {group.memberIds.length} members</span>
              {group.city && <span className="flex items-center gap-1"><MapPin size={13} /> {group.city}</span>}
            </div>
          </div>
          <Button
            variant={joined ? "outline" : "primary"}
            onClick={() => user && (joined ? leaveGroup(group.id, user.id) : joinGroup(group.id, user.id))}
          >
            {joined ? "Joined ✓" : "Join group"}
          </Button>
        </Container>
      </div>

      <Container className="grid gap-6 py-8 lg:grid-cols-[1fr_260px]">
        <div className="space-y-4">
          {joined ? (
            <PostComposer groupId={group.id} />
          ) : (
            <div className="rounded-lg border border-dashed border-border p-5 text-center text-sm text-muted-foreground">
              Join this group to post and comment.
            </div>
          )}
          {posts.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
          {posts.length === 0 && (
            <p className="py-10 text-center text-sm text-muted-foreground">No posts yet — be the first!</p>
          )}
        </div>

        <aside className="rounded-lg border border-border bg-surface p-5 shadow-soft">
          <h3 className="font-heading text-sm font-semibold text-ink">Members</h3>
          <div className="mt-3 space-y-3">
            {members.map((m) => (
              <button
                key={m!.id}
                onClick={() => router.push(`/u/${m!.username}`)}
                className="flex items-center gap-2.5 text-sm"
              >
                <Avatar src={m!.avatarUrl} name={m!.name} size={30} />
                {m!.name}
              </button>
            ))}
          </div>
        </aside>
      </Container>
    </div>
  );
}

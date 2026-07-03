"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { Camera, MapPin, Plus, PawPrint } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/shared/avatar";
import { PostCard } from "@/components/community/post-card";
import { useAuthStore } from "@/lib/store/auth-store";
import { usePetStore } from "@/lib/store/pet-store";
import { useCommunityStore } from "@/lib/store/community-store";
import { useSocialStore } from "@/lib/store/social-store";
import { fileToDataUrl } from "@/lib/file-to-data-url";
import type { User } from "@/types";

export function ProfileView({ user, isOwn }: { user: User; isOwn: boolean }) {
  const me = useAuthStore((s) => s.currentUser());
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const allPets = usePetStore((s) => s.pets);
  const allPosts = useCommunityStore((s) => s.posts);
  const followingMap = useSocialStore((s) => s.following);

  const pets = React.useMemo(() => allPets.filter((p) => p.ownerId === user.id), [allPets, user.id]);
  const posts = React.useMemo(() => allPosts.filter((p) => p.authorId === user.id), [allPosts, user.id]);
  const followers = React.useMemo(() => Object.entries(followingMap).filter(([, list]) => list.includes(user.id)).map(([id]) => id), [followingMap, user.id]);
  const followingList = React.useMemo(() => followingMap[user.id] ?? [], [followingMap, user.id]);
  const isFollowing = useSocialStore((s) => (me ? s.isFollowing(me.id, user.id) : false));
  const isFriends = useSocialStore((s) => (me ? s.isFriends(me.id, user.id) : false));
  const follow = useSocialStore((s) => s.follow);
  const unfollow = useSocialStore((s) => s.unfollow);
  const fileRef = useRef<HTMLInputElement>(null);

  const onAvatarFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await fileToDataUrl(file);
    updateProfile({ avatarUrl: url });
  };

  return (
    <Container className="max-w-3xl py-8">
      <div className="rounded-lg border border-border bg-surface p-6 shadow-soft sm:p-8">
        <div className="flex flex-wrap items-center gap-5">
          <div className="relative">
            <Avatar src={user.avatarUrl} name={user.name} size={88} />
            {isOwn && (
              <>
                <button
                  onClick={() => fileRef.current?.click()}
                  className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white shadow-soft"
                >
                  <Camera size={14} />
                </button>
                <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onAvatarFile} />
              </>
            )}
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-2xl font-semibold text-ink">{user.name}</h1>
              {isFriends && <span className="rounded-full bg-secondary/15 px-2 py-0.5 text-xs font-medium text-secondary-foreground">Friends</span>}
            </div>
            <p className="text-sm text-muted-foreground">@{user.username}</p>
            {user.city && (
              <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin size={12} /> {user.city}
              </p>
            )}
            <div className="mt-2 flex gap-4 text-sm">
              <span><strong className="text-ink">{followers.length}</strong> <span className="text-muted-foreground">Followers</span></span>
              <span><strong className="text-ink">{followingList.length}</strong> <span className="text-muted-foreground">Following</span></span>
              <span><strong className="text-ink">{pets.length}</strong> <span className="text-muted-foreground">Pets</span></span>
            </div>
          </div>

          {isOwn ? (
            <Link href="/profile/edit"><Button variant="outline">Edit Profile</Button></Link>
          ) : (
            me && (
              <Button
                variant={isFollowing ? "outline" : "primary"}
                onClick={() => (isFollowing ? unfollow(me.id, user.id) : follow(me.id, user.id))}
              >
                {isFollowing ? "Following ✓" : "Follow"}
              </Button>
            )
          )}
        </div>

        {user.bio && <p className="mt-5 text-sm leading-relaxed text-ink">{user.bio}</p>}
      </div>

      <div className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-semibold text-ink">Pets</h2>
          {isOwn && (
            <Link href="/pets/new">
              <Button size="sm" variant="ghost"><Plus size={14} /> Add pet</Button>
            </Link>
          )}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {pets.map((pet) => (
            <Link
              key={pet.id}
              href={`/pets/${pet.id}`}
              className="overflow-hidden rounded-lg border border-border bg-surface shadow-soft transition-transform hover:-translate-y-0.5"
            >
              <div className="flex h-24 items-center justify-center bg-gradient-to-br from-primary/20 via-accent/15 to-secondary/20">
                {pet.photos[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={pet.photos[0]} alt={pet.name} className="h-full w-full object-cover" />
                ) : (
                  <PawPrint className="text-primary/50" size={28} />
                )}
              </div>
              <div className="p-2.5">
                <p className="font-heading text-sm font-semibold text-ink">{pet.name}</p>
                <p className="text-xs text-muted-foreground">{pet.breed ?? pet.species}</p>
              </div>
            </Link>
          ))}
          {pets.length === 0 && (
            <p className="col-span-full py-6 text-center text-sm text-muted-foreground">No pets added yet.</p>
          )}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="font-heading text-lg font-semibold text-ink">Posts</h2>
        <div className="mt-3 space-y-4">
          {posts.map((p) => <PostCard key={p.id} post={p} />)}
          {posts.length === 0 && <p className="py-6 text-center text-sm text-muted-foreground">No posts yet.</p>}
        </div>
      </div>
    </Container>
  );
}

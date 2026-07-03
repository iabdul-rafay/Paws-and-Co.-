"use client";

import React, { useRef } from "react";
import { Plus } from "lucide-react";
import { Avatar } from "@/components/shared/avatar";
import { useAuthStore } from "@/lib/store/auth-store";
import { useCommunityStore } from "@/lib/store/community-store";
import { fileToDataUrl } from "@/lib/file-to-data-url";

export function StoriesTray() {
  const user = useAuthStore((s) => s.currentUser());
  const users = useAuthStore((s) => s.users);
  const allStories = useCommunityStore((s) => s.stories);
  const stories = React.useMemo(() => {
    const dayAgo = Date.now() - 24 * 60 * 60 * 1000;
    return allStories.filter((s) => +new Date(s.createdAt) > dayAgo);
  }, [allStories]);
  const addStory = useCommunityStore((s) => s.addStory);
  const fileRef = useRef<HTMLInputElement>(null);

  if (!user) return null;

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await fileToDataUrl(file);
    addStory({ authorId: user.id, mediaUrl: url, mediaType: file.type.startsWith("video") ? "video" : "image" });
  };

  // Group stories by author, most recent first
  const byAuthor = new Map<string, typeof stories>();
  for (const s of stories) {
    byAuthor.set(s.authorId, [...(byAuthor.get(s.authorId) ?? []), s]);
  }

  return (
    <div className="flex gap-4 overflow-x-auto pb-2">
      <input ref={fileRef} type="file" accept="image/*,video/*" className="hidden" onChange={onFile} />
      <button onClick={() => fileRef.current?.click()} className="flex shrink-0 flex-col items-center gap-1.5">
        <div className="relative">
          <Avatar src={user.avatarUrl} name={user.name} size={58} className="border-2 border-border" />
          <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white">
            <Plus size={12} />
          </span>
        </div>
        <span className="text-[11px] text-muted-foreground">Your story</span>
      </button>

      {Array.from(byAuthor.entries()).map(([authorId, list]) => {
        const author = users.find((u) => u.id === authorId);
        if (!author) return null;
        return (
          <div key={authorId} className="flex shrink-0 flex-col items-center gap-1.5">
            <div className="rounded-full bg-gradient-to-tr from-primary via-accent to-secondary p-[2.5px]">
              <Avatar src={author.avatarUrl} name={author.name} size={58} className="border-2 border-surface" />
            </div>
            <span className="max-w-[60px] truncate text-[11px] text-muted-foreground">{author.name.split(" ")[0]}</span>
          </div>
        );
      })}
    </div>
  );
}

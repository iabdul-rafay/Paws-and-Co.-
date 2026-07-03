"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, MessageCircle } from "lucide-react";
import { Avatar } from "@/components/shared/avatar";
import { Badge } from "@/components/ui/badge";
import { useAuthStore } from "@/lib/store/auth-store";
import { usePetStore } from "@/lib/store/pet-store";
import { useCommunityStore } from "@/lib/store/community-store";
import type { Post } from "@/types";

function timeAgo(iso: string) {
  const diff = Date.now() - +new Date(iso);
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export function PostCard({ post }: { post: Post }) {
  const user = useAuthStore((s) => s.currentUser());
  const author = useAuthStore((s) => s.users.find((u) => u.id === post.authorId));
  const pet = usePetStore((s) => (post.petId ? s.getPet(post.petId) : undefined));
  const toggleLike = useCommunityStore((s) => s.toggleLike);
  const addComment = useCommunityStore((s) => s.addComment);
  const allComments = useCommunityStore((s) => s.comments);
  const comments = React.useMemo(() => {
    return allComments
      .filter((c) => c.postId === post.id)
      .sort((a, b) => +new Date(a.createdAt) - +new Date(b.createdAt));
  }, [allComments, post.id]);

  const [showComments, setShowComments] = useState(false);
  const [draft, setDraft] = useState("");

  if (!author || !user) return null;
  const liked = post.likedBy.includes(user.id);

  return (
    <div className="rounded-lg border border-border bg-surface p-4 shadow-soft">
      <div className="flex items-center gap-3">
        <Link href={`/u/${author.username}`}>
          <Avatar src={author.avatarUrl} name={author.name} size={40} />
        </Link>
        <div>
          <Link href={`/u/${author.username}`} className="font-heading text-sm font-semibold text-ink hover:underline">
            {author.name}
          </Link>
          <p className="text-xs text-muted-foreground">
            {timeAgo(post.createdAt)}
            {pet && (
              <>
                {" · "}
                with{" "}
                <Link href={`/pets/${pet.id}`} className="text-primary hover:underline">
                  {pet.name}
                </Link>
              </>
            )}
          </p>
        </div>
        {post.milestoneTag && <Badge variant="accent" size="sm" className="ml-auto">🎉 {post.milestoneTag}</Badge>}
      </div>

      {post.content && <p className="mt-3 text-sm leading-relaxed text-ink">{post.content}</p>}

      {post.mediaUrl && (
        <div className="mt-3 overflow-hidden rounded-md border border-border">
          {post.mediaType === "video" ? (
            <video src={post.mediaUrl} controls className="max-h-96 w-full object-cover" />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={post.mediaUrl} alt="Post attachment" className="max-h-96 w-full object-cover" />
          )}
        </div>
      )}

      <div className="mt-3 flex items-center gap-5 border-t border-border pt-3">
        <button
          onClick={() => toggleLike(post.id, user.id)}
          className={`flex items-center gap-1.5 text-sm transition-colors ${liked ? "text-danger" : "text-muted-foreground hover:text-danger"}`}
        >
          <Heart size={16} fill={liked ? "currentColor" : "none"} /> {post.likedBy.length}
        </button>
        <button
          onClick={() => setShowComments((v) => !v)}
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-secondary"
        >
          <MessageCircle size={16} /> {comments.length}
        </button>
      </div>

      {showComments && (
        <div className="mt-3 space-y-2 border-t border-border pt-3">
          {comments.map((c) => {
            const cAuthor = useAuthStore.getState().users.find((u) => u.id === c.authorId);
            return (
              <div key={c.id} className="flex gap-2 text-sm">
                <Avatar src={cAuthor?.avatarUrl} name={cAuthor?.name ?? "?"} size={26} />
                <p>
                  <span className="font-heading font-semibold text-ink">{cAuthor?.name}</span>{" "}
                  <span className="text-ink/90">{c.content}</span>
                </p>
              </div>
            );
          })}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!draft.trim()) return;
              addComment(post.id, user.id, draft.trim());
              setDraft("");
            }}
            className="flex gap-2 pt-1"
          >
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write a comment..."
              className="flex-1 rounded-full border border-border bg-background px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
            />
            <button type="submit" className="text-sm font-heading font-semibold text-primary">Post</button>
          </form>
        </div>
      )}
    </div>
  );
}

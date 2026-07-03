"use client";

import React, { useRef, useState } from "react";
import { Image as ImageIcon, Video, X, Send } from "lucide-react";
import { Avatar } from "@/components/shared/avatar";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/lib/store/auth-store";
import { usePetStore } from "@/lib/store/pet-store";
import { useCommunityStore } from "@/lib/store/community-store";
import { fileToDataUrl } from "@/lib/file-to-data-url";

export function PostComposer({ groupId, onPosted }: { groupId?: string; onPosted?: () => void }) {
  const user = useAuthStore((s) => s.currentUser());
  const allPets = usePetStore((s) => s.pets);
  const myPets = React.useMemo(() => (user ? allPets.filter((p) => p.ownerId === user.id) : []), [user, allPets]);
  const createPost = useCommunityStore((s) => s.createPost);

  const [content, setContent] = useState("");
  const [petId, setPetId] = useState<string>("");
  const [media, setMedia] = useState<{ url: string; type: "image" | "video" } | null>(null);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  if (!user) return null;

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = await fileToDataUrl(file);
    setMedia({ url, type: file.type.startsWith("video") ? "video" : "image" });
  };

  const submit = () => {
    if (!content.trim() && !media) return;
    setBusy(true);
    createPost({
      authorId: user.id,
      groupId,
      petId: petId || undefined,
      content: content.trim(),
      mediaUrl: media?.url,
      mediaType: media?.type,
    });
    setContent("");
    setMedia(null);
    setPetId("");
    setBusy(false);
    onPosted?.();
  };

  return (
    <div className="rounded-lg border border-border bg-surface p-4 shadow-soft">
      <div className="flex gap-3">
        <Avatar src={user.avatarUrl} name={user.name} size={40} />
        <div className="flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={groupId ? "Share something with the group..." : "What are you and your pet up to?"}
            rows={2}
            className="w-full resize-none rounded-md border border-border bg-background px-3 py-2 text-sm text-ink placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-secondary"
          />

          {media && (
            <div className="relative mt-3 w-fit">
              {media.type === "image" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={media.url} alt="Attachment preview" className="max-h-52 rounded-md border border-border" />
              ) : (
                <video src={media.url} controls className="max-h-52 rounded-md border border-border" />
              )}
              <button
                onClick={() => setMedia(null)}
                className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-white"
              >
                <X size={12} />
              </button>
            </div>
          )}

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <input ref={fileRef} type="file" accept="image/*,video/*" className="hidden" onChange={onFile} />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground hover:border-primary hover:text-primary"
              >
                <ImageIcon size={14} /> Photo/<Video size={14} className="ml-0.5" />
              </button>

              {myPets.length > 0 && (
                <select
                  value={petId}
                  onChange={(e) => setPetId(e.target.value)}
                  className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-ink"
                >
                  <option value="">Tag a pet (optional)</option>
                  {myPets.map((p) => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              )}
            </div>

            <Button size="sm" onClick={submit} disabled={busy || (!content.trim() && !media)}>
              <Send size={14} /> Post
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

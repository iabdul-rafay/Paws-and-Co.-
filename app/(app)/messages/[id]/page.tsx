"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { Send } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Avatar } from "@/components/shared/avatar";
import { useAuthStore } from "@/lib/store/auth-store";
import { useChatStore } from "@/lib/store/chat-store";
import { PawLoader } from "@/components/shared/paw-loader";

export default function ChatThreadPage() {
  const { id } = useParams<{ id: string }>();
  const user = useAuthStore((s) => s.currentUser());
  const users = useAuthStore((s) => s.users);
  const thread = useChatStore((s) => s.threads.find((t) => t.id === id));
  const messages = useChatStore((s) => s.messagesForThread(id));
  const sendMessage = useChatStore((s) => s.sendMessage);
  const [draft, setDraft] = useState("");

  if (!user || !thread) return <PawLoader label="Opening chat..." />;

  const otherId = thread.participantIds.find((pid) => pid !== user.id);
  const other = users.find((u) => u.id === otherId);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    sendMessage(thread.id, user.id, draft.trim());
    setDraft("");
  };

  return (
    <Container className="flex h-[calc(100vh-64px)] max-w-2xl flex-col py-6">
      {other && (
        <div className="flex items-center gap-3 border-b border-border pb-4">
          <Avatar src={other.avatarUrl} name={other.name} size={40} />
          <div>
            <p className="font-heading text-sm font-semibold text-ink">{other.name}</p>
            <p className="text-xs text-muted-foreground">@{other.username}</p>
          </div>
        </div>
      )}

      <div className="flex-1 space-y-3 overflow-y-auto py-4">
        {messages.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-foreground">
            Say hi to {other?.name.split(" ")[0]}! 🐾
          </p>
        )}
        {messages.map((m) => {
          const mine = m.senderId === user.id;
          return (
            <div key={m.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[75%] rounded-lg px-4 py-2 text-sm ${
                  mine ? "bg-primary text-white" : "bg-muted text-ink"
                }`}
              >
                {m.content}
              </div>
            </div>
          );
        })}
      </div>

      <form onSubmit={submit} className="flex items-center gap-2 border-t border-border pt-4">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 rounded-full border border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
        />
        <button type="submit" className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
          <Send size={16} />
        </button>
      </form>
    </Container>
  );
}

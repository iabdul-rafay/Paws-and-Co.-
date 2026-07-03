"use client";

import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Avatar } from "@/components/shared/avatar";
import { useAuthStore } from "@/lib/store/auth-store";
import { useChatStore } from "@/lib/store/chat-store";

export default function MessagesListPage() {
  const user = useAuthStore((s) => s.currentUser());
  const users = useAuthStore((s) => s.users);
  const threads = useChatStore((s) => (user ? s.threadsForUser(user.id) : []));
  const messages = useChatStore((s) => s.messages);

  return (
    <Container className="max-w-2xl py-8">
      <h1 className="font-display text-2xl font-semibold text-ink">Messages</h1>

      <div className="mt-5 space-y-2">
        {threads.map((t) => {
          const otherId = t.participantIds.find((id) => id !== user?.id);
          const other = users.find((u) => u.id === otherId);
          const threadMessages = messages.filter((m) => m.threadId === t.id);
          const last = threadMessages[threadMessages.length - 1];
          if (!other) return null;
          return (
            <Link
              key={t.id}
              href={`/messages/${t.id}`}
              className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3.5 shadow-soft transition-colors hover:bg-muted"
            >
              <Avatar src={other.avatarUrl} name={other.name} size={44} />
              <div className="min-w-0 flex-1">
                <p className="font-heading text-sm font-semibold text-ink">{other.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {last ? last.content : "Say hello 👋"}
                </p>
              </div>
            </Link>
          );
        })}
        {threads.length === 0 && (
          <div className="rounded-lg border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
            No conversations yet — match with a pet on Playdates to start chatting!
          </div>
        )}
      </div>
    </Container>
  );
}

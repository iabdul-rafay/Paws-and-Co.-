"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ChatThread, ChatMessage } from "@/types";

interface ChatState {
  threads: ChatThread[];
  messages: ChatMessage[];
  getOrCreateThread: (participantIds: string[], matchId?: string) => ChatThread;
  sendMessage: (threadId: string, senderId: string, content: string) => void;
  messagesForThread: (threadId: string) => ChatMessage[];
  threadsForUser: (userId: string) => ChatThread[];
}

export const useChatStore = create<ChatState>()(
  persist(
    (set, get) => ({
      threads: [],
      messages: [],
      getOrCreateThread: (participantIds, matchId) => {
        const sorted = [...participantIds].sort();
        const existing = get().threads.find(
          (t) => [...t.participantIds].sort().join(",") === sorted.join(",")
        );
        if (existing) return existing;
        const thread: ChatThread = { id: crypto.randomUUID(), participantIds, matchId };
        set((s) => ({ threads: [...s.threads, thread] }));
        return thread;
      },
      sendMessage: (threadId, senderId, content) =>
        set((s) => ({
          messages: [
            ...s.messages,
            { id: crypto.randomUUID(), threadId, senderId, content, createdAt: new Date().toISOString() },
          ],
        })),
      messagesForThread: (threadId) =>
        get()
          .messages.filter((m) => m.threadId === threadId)
          .sort((a, b) => +new Date(a.createdAt) - +new Date(b.createdAt)),
      threadsForUser: (userId) => get().threads.filter((t) => t.participantIds.includes(userId)),
    }),
    { name: "petpal-chat" }
  )
);

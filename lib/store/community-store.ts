"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Group, Post, Comment, Story } from "@/types";
import { seedGroups, seedPosts } from "@/lib/data/seed";

interface CommunityState {
  groups: Group[];
  posts: Post[];
  comments: Comment[];
  stories: Story[];

  createGroup: (g: Omit<Group, "id" | "slug" | "createdAt" | "memberIds">) => Group;
  joinGroup: (groupId: string, userId: string) => void;
  leaveGroup: (groupId: string, userId: string) => void;
  getGroupBySlug: (slug: string) => Group | undefined;

  createPost: (p: Omit<Post, "id" | "createdAt" | "likedBy">) => Post;
  toggleLike: (postId: string, userId: string) => void;
  postsForGroup: (groupId: string) => Post[];
  feedForUser: (joinedGroupIds: string[]) => Post[];

  addComment: (postId: string, authorId: string, content: string) => void;
  commentsForPost: (postId: string) => Comment[];

  addStory: (s: Omit<Story, "id" | "createdAt">) => void;
  activeStories: () => Story[];
}

function slugify(name: string) {
  return name.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export const useCommunityStore = create<CommunityState>()(
  persist(
    (set, get) => ({
      groups: seedGroups,
      posts: seedPosts,
      comments: [],
      stories: [],

      createGroup: (g) => {
        const newGroup: Group = {
          ...g,
          id: crypto.randomUUID(),
          slug: slugify(g.name) + "-" + Math.floor(Math.random() * 1000),
          memberIds: [g.createdBy],
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ groups: [...s.groups, newGroup] }));
        return newGroup;
      },

      joinGroup: (groupId, userId) =>
        set((s) => ({
          groups: s.groups.map((g) =>
            g.id === groupId && !g.memberIds.includes(userId)
              ? { ...g, memberIds: [...g.memberIds, userId] }
              : g
          ),
        })),

      leaveGroup: (groupId, userId) =>
        set((s) => ({
          groups: s.groups.map((g) =>
            g.id === groupId ? { ...g, memberIds: g.memberIds.filter((id) => id !== userId) } : g
          ),
        })),

      getGroupBySlug: (slug) => get().groups.find((g) => g.slug === slug),

      createPost: (p) => {
        const newPost: Post = { ...p, id: crypto.randomUUID(), likedBy: [], createdAt: new Date().toISOString() };
        set((s) => ({ posts: [newPost, ...s.posts] }));
        return newPost;
      },

      toggleLike: (postId, userId) =>
        set((s) => ({
          posts: s.posts.map((p) =>
            p.id === postId
              ? {
                  ...p,
                  likedBy: p.likedBy.includes(userId)
                    ? p.likedBy.filter((id) => id !== userId)
                    : [...p.likedBy, userId],
                }
              : p
          ),
        })),

      postsForGroup: (groupId) =>
        get()
          .posts.filter((p) => p.groupId === groupId)
          .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)),

      feedForUser: (joinedGroupIds) =>
        get()
          .posts.filter((p) => !p.groupId || joinedGroupIds.includes(p.groupId))
          .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)),

      addComment: (postId, authorId, content) =>
        set((s) => ({
          comments: [
            ...s.comments,
            { id: crypto.randomUUID(), postId, authorId, content, createdAt: new Date().toISOString() },
          ],
        })),

      commentsForPost: (postId) =>
        get()
          .comments.filter((c) => c.postId === postId)
          .sort((a, b) => +new Date(a.createdAt) - +new Date(b.createdAt)),

      addStory: (s) =>
        set((st) => ({
          stories: [...st.stories, { ...s, id: crypto.randomUUID(), createdAt: new Date().toISOString() }],
        })),

      activeStories: () => {
        const dayAgo = Date.now() - 24 * 60 * 60 * 1000;
        return get().stories.filter((s) => +new Date(s.createdAt) > dayAgo);
      },
    }),
    { name: "petpal-community" }
  )
);

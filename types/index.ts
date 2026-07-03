export type Species = "dog" | "cat" | "other";

export interface User {
  id: string;
  name: string;
  username: string;
  email?: string;
  phone?: string;
  avatarUrl?: string; // data URL or remote URL
  bio?: string;
  city?: string;
  createdAt: string;
}

export interface Pet {
  id: string;
  ownerId: string;
  name: string;
  species: Species;
  breed?: string;
  ageYears?: number;
  energyLevel: number; // 1-5
  bio?: string;
  traits: string[];
  favorites: string[];
  photos: string[]; // data URLs
  vaccinated?: boolean;
  createdAt: string;
}

export type PlaceCategory = "vet" | "pet_store" | "groomer" | "dog_park" | "cafe";

export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  lat: number;
  lng: number;
  address: string;
  rating: number;
}

export interface Group {
  id: string;
  slug: string;
  name: string;
  description: string;
  type: "neighborhood" | "breed" | "interest";
  emoji: string;
  coverUrl?: string;
  city?: string;
  memberIds: string[];
  createdBy: string;
  createdAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  createdAt: string;
}

export interface Post {
  id: string;
  authorId: string;
  groupId?: string;
  petId?: string;
  content: string;
  mediaUrl?: string;
  mediaType?: "image" | "video";
  milestoneTag?: string;
  likedBy: string[];
  createdAt: string;
}

export interface Story {
  id: string;
  authorId: string;
  mediaUrl: string;
  mediaType: "image" | "video";
  createdAt: string;
}

export interface Match {
  id: string;
  petAId: string;
  petBId: string;
  matchedAt: string;
}

export interface ChatMessage {
  id: string;
  threadId: string;
  senderId: string;
  content: string;
  createdAt: string;
}

export interface ChatThread {
  id: string;
  participantIds: string[];
  matchId?: string;
}

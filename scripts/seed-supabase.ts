// @ts-nocheck
import { createClient } from "@supabase/supabase-js";
import { seedUsers, seedPets, seedGroups, seedPosts } from "../lib/data/seed";
import * as dotenv from "dotenv";

dotenv.config({ path: ".env" });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function seed() {
  console.log("Seeding users...");
  for (const user of seedUsers) {
    const { error } = await supabase.from("users").upsert({
      id: user.id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone,
      avatar_url: user.avatarUrl,
      bio: user.bio,
      city: user.city,
      created_at: user.createdAt,
    });
    if (error) console.error("Error inserting user:", error);
  }

  console.log("Seeding pets...");
  for (const pet of seedPets) {
    const { error } = await supabase.from("pets").upsert({
      id: pet.id,
      owner_id: pet.ownerId,
      name: pet.name,
      species: pet.species,
      breed: pet.breed,
      age_years: pet.ageYears,
      energy_level: pet.energyLevel,
      bio: pet.bio,
      traits: pet.traits,
      favorites: pet.favorites,
      photos: pet.photos,
      vaccinated: pet.vaccinated,
      created_at: pet.createdAt,
    });
    if (error) console.error("Error inserting pet:", error);
  }

  console.log("Seeding groups...");
  for (const group of seedGroups) {
    const { error } = await supabase.from("groups").upsert({
      id: group.id,
      slug: group.slug,
      name: group.name,
      description: group.description,
      type: group.type,
      emoji: group.emoji,
      cover_url: group.coverUrl,
      city: group.city,
      member_ids: group.memberIds,
      created_by: group.createdBy,
      created_at: group.createdAt,
    });
    if (error) console.error("Error inserting group:", error);
  }

  console.log("Seeding posts...");
  for (const post of seedPosts) {
    const { error } = await supabase.from("posts").upsert({
      id: post.id,
      author_id: post.authorId,
      group_id: post.groupId,
      pet_id: post.petId,
      content: post.content,
      media_url: post.mediaUrl,
      media_type: post.mediaType,
      milestone_tag: post.milestoneTag,
      liked_by: post.likedBy,
      created_at: post.createdAt,
    });
    if (error) console.error("Error inserting post:", error);
  }

  console.log("Seeding complete!");
}

seed().catch(console.error);

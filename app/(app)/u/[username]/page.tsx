"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ProfileView } from "@/components/profile/profile-view";
import { useAuthStore } from "@/lib/store/auth-store";
import { PawLoader } from "@/components/shared/paw-loader";

export default function UserProfilePage() {
  const { username } = useParams<{ username: string }>();
  const router = useRouter();
  const me = useAuthStore((s) => s.currentUser());
  const user = useAuthStore((s) => s.users.find((u) => u.username === username));

  useEffect(() => {
    if (me && user && me.id === user.id) router.replace("/profile");
  }, [me, user, router]);

  if (!user) return <PawLoader label="Looking for that pet parent..." />;
  if (me && me.id === user.id) return <PawLoader />;

  return <ProfileView user={user} isOwn={false} />;
}

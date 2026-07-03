"use client";

import { ProfileView } from "@/components/profile/profile-view";
import { useAuthStore } from "@/lib/store/auth-store";
import { PawLoader } from "@/components/shared/paw-loader";
import { useMounted } from "@/hooks/use-mounted";

export default function MyProfilePage() {
  const user = useAuthStore((s) => s.currentUser());
  const mounted = useMounted();
  if (!mounted || !user) return <PawLoader />;
  return <ProfileView user={user} isOwn />;
}

"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/auth-store";
import { PawLoader } from "@/components/shared/paw-loader";

export function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const hasHydrated = useAuthStore((s) => s.hasHydrated);
  const currentUserId = useAuthStore((s) => s.currentUserId);

  useEffect(() => {
    if (hasHydrated && !currentUserId) {
      router.replace("/auth/sign-in");
    }
  }, [hasHydrated, currentUserId, router]);

  if (!hasHydrated || !currentUserId) {
    return <PawLoader label="Fetching your pack..." />;
  }

  return <>{children}</>;
}

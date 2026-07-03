"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/shared/avatar";
import { useAuthStore } from "@/lib/store/auth-store";
import { fileToDataUrl } from "@/lib/file-to-data-url";
import { PawLoader } from "@/components/shared/paw-loader";

export default function EditProfilePage() {
  const router = useRouter();
  const user = useAuthStore((s) => s.currentUser());
  const updateProfile = useAuthStore((s) => s.updateProfile);
  const fileRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(user?.name ?? "");
  const [username, setUsername] = useState(user?.username ?? "");
  const [bio, setBio] = useState(user?.bio ?? "");
  const [city, setCity] = useState(user?.city ?? "");
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl ?? "");

  if (!user) return <PawLoader />;

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarUrl(await fileToDataUrl(file));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: name.trim(), username: username.trim(), bio: bio.trim(), city: city.trim(), avatarUrl });
    router.push("/profile");
  };

  return (
    <Container className="max-w-lg py-10">
      <h1 className="font-display text-2xl font-semibold text-ink">Edit profile</h1>

      <form onSubmit={submit} className="mt-6 space-y-4 rounded-lg border border-border bg-surface p-6 shadow-soft">
        <div className="flex flex-col items-center gap-2">
          <div className="relative">
            <Avatar src={avatarUrl} name={name || "?"} size={84} />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white shadow-soft"
            >
              <Camera size={14} />
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onFile} />
          </div>
          <span className="text-xs text-muted-foreground">Tap to change photo</span>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">Full name</span>
          <input required value={name} onChange={(e) => setName(e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">Username</span>
          <input required value={username} onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">City</span>
          <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Islamabad"
            className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">Bio</span>
          <textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Tell other pet parents about you..."
            className="w-full resize-none rounded-md border border-border bg-background px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-secondary" />
        </label>

        <Button type="submit" size="lg" className="w-full">Save changes</Button>
      </form>
    </Container>
  );
}

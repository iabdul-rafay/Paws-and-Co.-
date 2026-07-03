"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, MapPinned, Users, PawPrint, MessageCircle, Plus, LogOut, ChevronDown } from "lucide-react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { Avatar } from "@/components/shared/avatar";
import { useAuthStore } from "@/lib/store/auth-store";

const tabs = [
  { href: "/home", label: "Home", icon: Home },
  { href: "/map", label: "Map", icon: MapPinned },
  { href: "/playdates", label: "Playdates", icon: PawPrint },
  { href: "/community", label: "Community", icon: Users },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const user = useAuthStore((s) => s.currentUser());
  const signOut = useAuthStore((s) => s.signOut);
  const [createOpen, setCreateOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
          <Logo />

          <nav className="hidden items-center gap-1 md:flex">
            {tabs.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 font-heading text-sm font-medium transition-colors ${
                  isActive(t.href) ? "bg-primary/15 text-primary" : "text-ink/70 hover:bg-muted"
                }`}
              >
                <t.icon size={16} /> {t.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => setCreateOpen((v) => !v)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white shadow-soft transition-transform hover:scale-105"
                aria-label="Create"
              >
                <Plus size={20} />
              </button>
              {createOpen && (
                <div
                  className="absolute right-0 mt-2 w-48 overflow-hidden rounded-md border border-border bg-surface py-1 shadow-deep"
                  onMouseLeave={() => setCreateOpen(false)}
                >
                  <CreateLink href="/community" label="✏️ New Post" onClick={() => setCreateOpen(false)} />
                  <CreateLink href="/pets/new" label="🐾 Add a Pet" onClick={() => setCreateOpen(false)} />
                  <CreateLink href="/community/new" label="👥 Create Group" onClick={() => setCreateOpen(false)} />
                </div>
              )}
            </div>

            <Link
              href="/messages"
              className={`hidden h-10 w-10 items-center justify-center rounded-full border border-border sm:flex ${isActive("/messages") ? "text-primary border-primary" : "text-ink"}`}
              aria-label="Messages"
            >
              <MessageCircle size={18} />
            </Link>

            <div className="hidden sm:block">
              <ThemeToggle />
            </div>

            <div className="relative">
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-1.5 rounded-full border border-border py-1 pl-1 pr-2"
              >
                <Avatar src={user?.avatarUrl} name={user?.name ?? "?"} size={32} />
                <ChevronDown size={14} className="text-muted-foreground" />
              </button>
              {menuOpen && (
                <div
                  className="absolute right-0 mt-2 w-44 overflow-hidden rounded-md border border-border bg-surface py-1 shadow-deep"
                  onMouseLeave={() => setMenuOpen(false)}
                >
                  <CreateLink href="/profile" label="My Profile" onClick={() => setMenuOpen(false)} />
                  <CreateLink href="/profile/edit" label="Edit Profile" onClick={() => setMenuOpen(false)} />
                  <button
                    className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-danger hover:bg-danger/10"
                    onClick={() => {
                      signOut();
                      router.push("/");
                    }}
                  >
                    <LogOut size={14} /> Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-surface/95 backdrop-blur-md md:hidden">
        {tabs.map((t) => {
          const active = isActive(t.href);
          return (
            <Link
              key={t.href}
              href={t.href}
              className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${active ? "text-primary" : "text-muted-foreground"}`}
            >
              <t.icon size={20} />
              {t.label}
            </Link>
          );
        })}
        <Link
          href="/profile"
          className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium ${isActive("/profile") ? "text-primary" : "text-muted-foreground"}`}
        >
          <Avatar src={user?.avatarUrl} name={user?.name ?? "?"} size={20} />
          Profile
        </Link>
      </nav>
    </div>
  );
}

function CreateLink({ href, label, onClick }: { href: string; label: string; onClick: () => void }) {
  return (
    <Link href={href} onClick={onClick} className="block px-4 py-2 text-sm text-ink hover:bg-muted">
      {label}
    </Link>
  );
}

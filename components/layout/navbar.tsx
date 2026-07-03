"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/lib/store/auth-store";

const links = [
  { href: "#discover", label: "Discover" },
  { href: "#map", label: "Map" },
  { href: "#community", label: "Community" },
  { href: "#lostfound", label: "Lost & Found" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const hasHydrated = useAuthStore((s) => s.hasHydrated);
  const isSignedIn = useAuthStore((s) => !!s.currentUserId);

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8">
        <Logo />

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="font-heading text-sm font-medium text-ink/80 transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          {hasHydrated && isSignedIn ? (
            <Link href="/home"><Button variant="primary" size="sm">Go to App</Button></Link>
          ) : (
            <>
              <Link href="/auth/sign-in"><Button variant="ghost" size="sm">Sign in</Button></Link>
              <Link href="/auth/sign-up"><Button variant="primary" size="sm">Get Started</Button></Link>
            </>
          )}
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-surface px-5 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-heading text-base font-medium text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-3">
            <ThemeToggle />
            {hasHydrated && isSignedIn ? (
              <Link href="/home" className="flex-1"><Button className="w-full">Go to App</Button></Link>
            ) : (
              <>
                <Link href="/auth/sign-in" className="flex-1"><Button variant="outline" size="sm" className="w-full">Sign in</Button></Link>
                <Link href="/auth/sign-up" className="flex-1"><Button variant="primary" size="sm" className="w-full">Get Started</Button></Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

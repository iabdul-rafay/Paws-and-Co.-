import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2 group ${className}`} aria-label="PetPal Connect home">
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" className="transition-transform group-hover:-rotate-6">
        <circle cx="17" cy="17" r="17" fill="var(--color-primary)" />
        <path
          d="M17 24c-3.5 0-6.2-2.1-6.2-4.8 0-2.2 2-3.3 3.4-4.6 1-1 1.6-2 2.8-2s1.8 1 2.8 2c1.4 1.3 3.4 2.4 3.4 4.6 0 2.7-2.7 4.8-6.2 4.8Z"
          fill="white"
        />
        <ellipse cx="11.8" cy="12.4" rx="1.6" ry="2" fill="white" />
        <ellipse cx="22.2" cy="12.4" rx="1.6" ry="2" fill="white" />
        <ellipse cx="15" cy="9.4" rx="1.4" ry="1.8" fill="white" />
        <ellipse cx="19" cy="9.4" rx="1.4" ry="1.8" fill="white" />
      </svg>
      <span className="font-display text-xl font-semibold text-ink">PetPal</span>
    </Link>
  );
}

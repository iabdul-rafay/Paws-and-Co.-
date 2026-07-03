// Plain <img> is used intentionally instead of next/image: avatars/pet photos
// here are user-uploaded data URLs (client-side FileReader), which the
// built-in Image Optimizer doesn't handle. Swap to next/image once photos
// are uploaded to Supabase Storage and served from a real URL.

export function Avatar({
  src,
  name,
  size = 40,
  className = "",
}: {
  src?: string;
  name: string;
  size?: number;
  className?: string;
}) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return (
      <img
        src={src}
        alt={name}
        className={`rounded-full object-cover ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full bg-primary/20 font-heading font-semibold text-primary ${className}`}
      style={{ width: size, height: size, fontSize: size * 0.38 }}
    >
      {initials}
    </div>
  );
}

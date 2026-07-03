export function PawLoader({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3">
      <span className="animate-bounce text-4xl">🐾</span>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

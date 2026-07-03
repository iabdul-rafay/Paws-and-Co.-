"use client";

const ALL_TRAITS = [
  "Playful", "Cuddly", "Shy", "Independent", "Vocal", "Gentle",
  "Good with kids", "High energy", "Low energy", "Protective",
];

export function TraitChips({ selected, onChange }: { selected: string[]; onChange: (v: string[]) => void }) {
  const toggle = (t: string) => {
    onChange(selected.includes(t) ? selected.filter((x) => x !== t) : [...selected, t]);
  };
  return (
    <div className="flex flex-wrap gap-2">
      {ALL_TRAITS.map((t) => {
        const on = selected.includes(t);
        return (
          <button
            type="button"
            key={t}
            onClick={() => toggle(t)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              on ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground hover:border-primary/50"
            }`}
          >
            {t}
          </button>
        );
      })}
    </div>
  );
}

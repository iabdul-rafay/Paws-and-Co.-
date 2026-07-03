"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const suggestions = [
  "Dog parks near me",
  "Cat-friendly cafés",
  "Vets open now",
  "Puppy playdates this weekend",
  "Groomers near me",
];

export function HeroSearch() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % suggestions.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex items-center gap-2 rounded-full border border-border bg-surface p-2 shadow-soft"
      >
        <Search className="ml-3 shrink-0 text-muted-foreground" size={20} />
        <input
          type="text"
          placeholder={suggestions[index]}
          className="w-full bg-transparent py-2 text-sm text-ink placeholder:text-muted-foreground focus:outline-none sm:text-base"
        />
        <Button type="submit" size="sm" className="shrink-0">
          Search
        </Button>
      </form>
      <div className="mt-3 flex flex-wrap gap-2">
        {suggestions.slice(0, 3).map((s) => (
          <button
            key={s}
            className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

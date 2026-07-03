"use client";

import { motion } from "framer-motion";
import { PawPrint, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";

const traits = ["Playful", "Cuddly", "Good with kids", "High energy"];
const favorites = ["Tennis balls", "Peanut butter", "Beach runs"];

export function PetProfilePreview() {
  return (
    <section className="py-20">
      <Container className="grid items-center gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-balance font-display text-3xl font-semibold text-ink sm:text-4xl">
            Every pet deserves a great profile.
          </h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            Photos, personality, favorite treats, and health records — all in
            one beautiful page you&apos;ll actually enjoy filling out.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-ink">
            <li>🖼️ A photo gallery worth showing off</li>
            <li>💬 Personality chips that help matching feel human</li>
            <li>💉 Vaccination & allergy records, private by default</li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mx-auto w-full max-w-sm overflow-hidden rounded-xl border border-border bg-surface shadow-deep"
        >
          <div className="relative flex h-44 items-center justify-center bg-gradient-to-br from-primary/25 via-accent/20 to-secondary/25">
            <PawPrint size={56} className="text-primary/60" />
            <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-surface/90 px-2.5 py-1 text-xs font-medium text-success">
              <ShieldCheck size={14} /> Vaccinated
            </span>
          </div>
          <div className="p-5">
            <div className="flex items-baseline justify-between">
              <h3 className="font-heading text-xl font-semibold text-ink">Milo</h3>
              <span className="text-sm text-muted-foreground">Golden Retriever · 2y</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Beach-loving goofball who thinks every stranger is a new best friend.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {traits.map((t) => (
                <Badge key={t} variant="primary" size="sm">{t}</Badge>
              ))}
            </div>
            <div className="mt-4 border-t border-border pt-4">
              <p className="text-xs font-heading font-semibold uppercase tracking-wide text-muted-foreground">
                Favorites
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {favorites.map((f) => (
                  <Badge key={f} variant="muted" size="sm">{f}</Badge>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

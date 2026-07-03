"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";

const stats = [
  { value: "12,482", label: "playdates matched this month" },
  { value: "3,120", label: "lost pets reunited with family" },
  { value: "48", label: "cities and growing" },
  { value: "50K+", label: "pet parents in the community" },
];

export function StatsBand() {
  return (
    <section className="py-12">
      <Container>
        <div className="grid grid-cols-2 gap-6 rounded-xl bg-ink px-6 py-10 sm:grid-cols-4 sm:px-10">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center"
            >
              <p className="font-display text-3xl font-semibold text-accent sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-xs text-background/70 sm:text-sm">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

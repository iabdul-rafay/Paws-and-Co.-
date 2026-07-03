"use client";

import { motion } from "framer-motion";
import { PawPrint, MapPinned, Users } from "lucide-react";
import { Container } from "@/components/ui/container";

const features = [
  {
    icon: PawPrint,
    title: "Playdates that click",
    description:
      "Smart matching finds pets your pet will actually vibe with — by energy, age, and personality, not just distance.",
    color: "var(--color-primary)",
  },
  {
    icon: MapPinned,
    title: "Discover your city, pet-first",
    description:
      "Dog parks, cafés, vets, and groomers — all mapped and reviewed by real pet parents nearby.",
    color: "var(--color-secondary)",
  },
  {
    icon: Users,
    title: "A community that shows up",
    description:
      "Neighborhood groups, events, and — when it matters most — a lost-pet network that moves fast.",
    color: "var(--color-accent)",
  },
];

export function FeatureGrid() {
  return (
    <section id="discover" className="py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-display text-3xl font-semibold text-ink sm:text-4xl">
            More than an app — a neighborhood for pet parents
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.1, ease: "easeOut" }}
              className="rounded-lg border border-border bg-surface p-7 shadow-soft transition-transform hover:-translate-y-1"
            >
              <div
                className="flex h-12 w-12 items-center justify-center rounded-md"
                style={{ backgroundColor: `${f.color}22` }}
              >
                <f.icon size={24} color={f.color} />
              </div>
              <h3 className="mt-5 font-heading text-lg font-semibold text-ink">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {f.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

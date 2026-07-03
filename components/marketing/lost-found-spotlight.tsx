"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, Camera, BellRing, Heart } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

const steps = [
  { icon: Camera, label: "Upload a photo — AI fills in breed, color & size" },
  { icon: BellRing, label: "Nearby pet parents get notified instantly" },
  { icon: Heart, label: "Community drops sightings until they're home" },
];

export function LostFoundSpotlight() {
  return (
    <section id="lost-found" className="py-20">
      <Container>
        <div className="overflow-hidden rounded-xl border border-danger/20 bg-gradient-to-br from-danger/[0.06] via-surface to-accent/[0.08] p-8 sm:p-12">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-danger/10 px-3 py-1 text-xs font-heading font-semibold text-danger">
                Lost & Found · Community powered
              </span>
              <h2 className="mt-4 text-balance font-display text-3xl font-semibold text-ink sm:text-4xl">
                When the unthinkable happens, you&apos;re not alone.
              </h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                One tap creates a shareable alert, notifies pet parents nearby,
                and turns your whole community into a search party.
              </p>

              <p className="mt-6 font-heading text-4xl font-bold text-danger">
                94%
                <span className="ml-2 text-base font-medium text-muted-foreground">
                  of alerts resolved within 48 hours
                </span>
              </p>

              <ul className="mt-6 space-y-3">
                {steps.map((s) => (
                  <li key={s.label} className="flex items-center gap-3 text-sm text-ink">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface shadow-soft">
                      <s.icon size={16} className="text-danger" />
                    </span>
                    {s.label}
                  </li>
                ))}
              </ul>

              <Link href="/auth/sign-up">
                <Button variant="danger" size="lg" className="mt-7">
                  Learn how it works
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80"
            >
              <span className="absolute h-24 w-24 rounded-full border-4 border-danger/40 animate-radar-pulse" />
              <span
                className="absolute h-24 w-24 rounded-full border-4 border-danger/40 animate-radar-pulse"
                style={{ animationDelay: "0.8s" }}
              />
              <span
                className="absolute h-24 w-24 rounded-full border-4 border-danger/40 animate-radar-pulse"
                style={{ animationDelay: "1.6s" }}
              />
              <span className="relative flex h-20 w-20 items-center justify-center rounded-full bg-danger text-white shadow-deep">
                <MapPin size={32} />
              </span>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}

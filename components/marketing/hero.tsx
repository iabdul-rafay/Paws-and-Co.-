"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { HeroSearch } from "./hero-search";
import { ParkScene } from "./park-scene";
import { PlayCircle } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-14 sm:pt-20">
      <Container className="grid items-center gap-12 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Badge variant="accent" size="sm">🐾 Loved by 50,000+ pet parents</Badge>

          <h1 className="mt-5 text-balance font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl lg:text-hero">
            Find your pet&apos;s best friends —{" "}
            <span className="text-primary">and yours too.</span>
          </h1>

          <p className="mt-5 max-w-md text-balance text-lg text-muted-foreground">
            PetPal Connect is where pet parents discover playdates, pet-friendly
            spots, and a community that gets it — all in one joyful app.
          </p>

          <div className="mt-7 max-w-md">
            <HeroSearch />
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link href="/auth/sign-up"><Button size="lg">Get Started Free</Button></Link>
            <a href="#discover">
              <Button variant="ghost" size="lg" className="gap-2">
                <PlayCircle size={20} /> See it in action
              </Button>
            </a>
          </div>

          <div className="mt-9 flex items-center gap-3">
            <div className="flex -space-x-3">
              {["#FF8A65", "#4ECDC4", "#FFCC5C", "#EB5757"].map((c, i) => (
                <span
                  key={i}
                  className="h-9 w-9 rounded-full border-2 border-background"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Loved by 50,000+ pet parents and their very good dogs (and cats).
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
        >
          <ParkScene />
        </motion.div>
      </Container>
    </section>
  );
}

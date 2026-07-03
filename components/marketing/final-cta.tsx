"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="py-20">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-xl bg-primary px-8 py-16 text-center"
        >
          <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-white/10" />

          <h2 className="relative text-balance font-display text-3xl font-semibold text-white sm:text-4xl">
            Your pet&apos;s next best friend is nearby.
          </h2>
          <p className="relative mx-auto mt-3 max-w-md text-white/85">
            Join thousands of pet parents finding playdates, places, and community.
          </p>
          <Link href="/auth/sign-up">
            <Button
              size="lg"
              variant="secondary"
              className="relative mt-8 !bg-white !text-primary hover:!brightness-95"
            >
              Join PetPal Connect — it&apos;s free
            </Button>
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/container";

const quotes = [
  {
    quote:
      "Milo found his best friend Biscuit at the dog park down the street. We now do Saturday morning playdates every single week.",
    name: "Sarah & Milo",
    detail: "Golden Retriever, Islamabad",
  },
  {
    quote:
      "Our cat Luna went missing for six hours. The Lost & Found alert brought four neighbors out looking — she was home before dinner.",
    name: "Ahmed & Luna",
    detail: "Domestic Shorthair, Lahore",
  },
  {
    quote:
      "I moved to a new city and didn't know a soul. The Golden Retriever group became my whole social life, honestly.",
    name: "Priya & Cooper",
    detail: "Golden Retriever, Karachi",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % quotes.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="community" className="py-20">
      <Container>
        <div className="mx-auto max-w-2xl rounded-xl border border-border bg-surface p-10 text-center shadow-soft sm:p-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-balance font-heading text-xl leading-relaxed text-ink sm:text-2xl">
                “{quotes[index].quote}”
              </p>
              <p className="mt-6 font-heading font-semibold text-primary">
                {quotes[index].name}
              </p>
              <p className="text-sm text-muted-foreground">{quotes[index].detail}</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex justify-center gap-2">
            {quotes.map((_, i) => (
              <button
                key={i}
                aria-label={`Show testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className="h-2 rounded-full transition-all"
                style={{
                  width: i === index ? "24px" : "8px",
                  backgroundColor: i === index ? "var(--color-primary)" : "var(--color-border)",
                }}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

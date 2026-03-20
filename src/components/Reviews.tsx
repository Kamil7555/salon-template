"use client";

import { useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { salon } from "@/data/salon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

export function Reviews() {
  const [active, setActive] = useState(0);
  const reviews = salon.reviews;

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % reviews.length);
  }, [reviews.length]);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + reviews.length) % reviews.length);
  }, [reviews.length]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const review = reviews[active];

  return (
    <section id="recenze" className="py-20 md:py-28 bg-bg">
      <div className="max-w-3xl mx-auto px-6">
        <ScrollReveal width="100%">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-dark mb-4">
              Co říkají klientky
            </h2>
            <div className="w-16 h-0.5 bg-accent mx-auto" />
          </div>
        </ScrollReveal>

        <div className="text-center">
          {/* Large decorative quote mark */}
          <div className="text-7xl text-accent/15 font-serif leading-none mb-2 select-none">
            &ldquo;
          </div>

          {/* Animated testimonial */}
          <div className="min-h-[200px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Stars */}
                <div className="flex gap-1 justify-center mb-6">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-accent-warm text-accent-warm" />
                  ))}
                </div>

                <blockquote className="text-xl md:text-2xl text-dark leading-relaxed italic mb-8 max-w-2xl mx-auto">
                  {review.quote}
                </blockquote>

                <div className="font-display font-bold text-dark text-sm">
                  {review.author}
                </div>
                <div className="text-accent text-xs font-medium mt-1">
                  {review.service}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation controls */}
          <div className="flex items-center justify-center gap-6 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-text-muted hover:text-accent hover:border-accent transition-colors"
              aria-label="Předchozí recenze"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Recenze ${i + 1}`}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    i === active ? "bg-accent w-6" : "bg-border w-2 hover:bg-text-muted"
                  )}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-text-muted hover:text-accent hover:border-accent transition-colors"
              aria-label="Další recenze"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

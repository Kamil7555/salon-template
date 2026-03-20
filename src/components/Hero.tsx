"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Phone, ChevronDown } from "lucide-react";
import { salon } from "@/data/salon";

function CountUp({ target, duration = 3 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration]);

  const digits = String(target).length;
  return (
    <span
      ref={ref}
      style={{
        display: "inline-block",
        minWidth: `${digits}ch`,
        textAlign: "right",
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {count}
    </span>
  );
}

function parseStatValue(value: string): { num: number; suffix: string } | null {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return null;
  return { num: parseInt(match[1], 10), suffix: match[2] };
}

export function Hero() {
  const { name, tagline, heroImage, contact, about } = salon;

  return (
    <section className="min-h-[100dvh] bg-bg relative overflow-hidden flex items-center">
      {/* Decorative floating circles */}
      <div className="absolute top-16 right-[12%] w-80 h-80 rounded-full bg-accent/[0.04]" />
      <div className="absolute bottom-24 left-[3%] w-52 h-52 rounded-full bg-accent-warm/[0.07]" />
      <div className="absolute top-[40%] right-[4%] w-20 h-20 rounded-full bg-accent/[0.06]" />
      <div className="absolute top-[10%] left-[20%] w-12 h-12 rounded-full bg-accent/[0.05]" />

      <div className="max-w-7xl mx-auto px-6 w-full py-24 lg:py-0">
        <div className="grid lg:grid-cols-2 items-center gap-12 lg:gap-20">
          {/* Text — left on desktop, below image on mobile */}
          <div className="order-2 lg:order-1">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-accent font-semibold tracking-[0.2em] uppercase text-xs mb-6"
            >
              Kadeřnictví Břeclav
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-bold text-dark leading-[0.9] mb-6"
            >
              {name.split(" ").map((word, i) => (
                <span key={i} className={i === 0 ? "block" : "block text-accent"}>
                  {word}
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-text-secondary text-lg md:text-xl mb-10 max-w-md"
            >
              {tagline}
            </motion.p>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex items-start gap-8 mb-10"
            >
              {about.stats.map((stat, i) => {
                const parsed = parseStatValue(stat.value);
                return (
                  <span key={stat.label} className="flex items-start gap-8">
                    {i > 0 && <span className="w-px h-12 bg-border -ml-4" />}
                    <span>
                      <span className="text-3xl md:text-4xl font-bold text-accent block">
                        {parsed ? (
                          <><CountUp target={parsed.num} />{parsed.suffix}</>
                        ) : (
                          stat.value
                        )}
                      </span>
                      <span className="text-text-muted text-xs uppercase tracking-wider mt-1 block">
                        {stat.label}
                      </span>
                    </span>
                  </span>
                );
              })}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="#sluzby"
                className="border-2 border-dark text-dark px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-dark hover:text-white transition-all duration-300"
              >
                Naše služby
              </a>
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className="bg-accent text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:bg-accent-hover transition-all duration-300 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Objednat se
              </a>
            </motion.div>
          </div>

          {/* Image — right on desktop, above text on mobile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden aspect-[3/4] max-w-lg mx-auto shadow-2xl shadow-accent/10">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                unoptimized
              />
            </div>
            {/* Decorative accents behind image */}
            <div className="absolute -bottom-6 -left-6 w-28 h-28 rounded-full bg-accent/10 -z-10" />
            <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-accent-warm/15 -z-10" />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a href="#sluzby" className="text-text-muted hover:text-accent transition-colors">
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </motion.div>
    </section>
  );
}

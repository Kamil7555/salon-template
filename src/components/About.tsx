"use client";

import Image from "next/image";
import { salon } from "@/data/salon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function About() {
  const { about } = salon;

  return (
    <section id="o-mne" className="py-20 md:py-28 bg-surface">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Circular portrait */}
          <ScrollReveal className="flex-shrink-0">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden shadow-xl shadow-accent/10">
                <Image
                  src={about.image.src}
                  alt={about.image.alt}
                  width={about.image.width}
                  height={about.image.height}
                  className="w-full h-full object-cover"
                  sizes="320px"
                  unoptimized
                />
              </div>
              {/* Decorative ring */}
              <div className="absolute inset-0 -m-3 rounded-full border-2 border-accent/20" />
              <div className="absolute -bottom-2 -right-2 w-14 h-14 rounded-full bg-accent/10" />
            </div>
          </ScrollReveal>

          {/* Text */}
          <div>
            <ScrollReveal width="100%">
              <h2 className="font-display text-4xl md:text-5xl font-bold text-dark mb-2">
                {salon.name.split(" ").pop()}
              </h2>
              <div className="w-12 h-0.5 bg-accent mb-8" />
            </ScrollReveal>

            {about.bio.split("\n\n").map((p, i) => (
              <ScrollReveal key={i} delay={0.1 * (i + 1)} width="100%">
                <p className="text-text-secondary leading-relaxed mb-4">{p}</p>
              </ScrollReveal>
            ))}

            <ScrollReveal delay={0.4} width="100%">
              <div className="flex gap-10 mt-8 pt-8 border-t border-border">
                {about.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-2xl md:text-3xl font-bold text-accent">{stat.value}</div>
                    <div className="text-xs text-text-muted uppercase tracking-wider font-medium mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

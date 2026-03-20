"use client";

import { Scissors, Palette, Sparkles, Heart, Droplets, Star } from "lucide-react";
import { salon } from "@/data/salon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const iconMap: Record<string, React.ElementType> = {
  scissors: Scissors,
  palette: Palette,
  sparkles: Sparkles,
  heart: Heart,
  droplets: Droplets,
  star: Star,
};

export function Services() {
  return (
    <section id="sluzby" className="py-20 md:py-28 bg-surface">
      <div className="max-w-3xl mx-auto px-6">
        <ScrollReveal width="100%">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-dark mb-4">
              Služby a ceník
            </h2>
            <div className="w-16 h-0.5 bg-accent mx-auto" />
          </div>
        </ScrollReveal>

        <div className="divide-y divide-border">
          {salon.services.map((service, i) => {
            const Icon = iconMap[service.icon] || Scissors;
            return (
              <ScrollReveal key={service.title} delay={i * 0.06} width="100%">
                <div className="group py-7 flex items-start gap-5 -mx-4 px-4 rounded-xl hover:bg-bg/60 transition-colors duration-300">
                  <div className="w-11 h-11 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-accent/20 transition-colors">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-4 mb-1">
                      <h3 className="font-display text-lg font-bold text-dark">
                        {service.title}
                      </h3>
                      <span className="flex-shrink-0 text-right">
                        <span className="text-xs text-text-muted">od </span>
                        <span className="text-xl font-bold text-accent">
                          {service.price.replace("od ", "")}
                        </span>
                      </span>
                    </div>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

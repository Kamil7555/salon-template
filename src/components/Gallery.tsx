"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { salon } from "@/data/salon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { cn } from "@/lib/utils";

const gridClasses = [
  "col-span-2 row-span-2",              // 0: large featured
  "col-span-1 row-span-1",              // 1: small
  "col-span-1 row-span-1",              // 2: small
  "col-span-1 row-span-1",              // 3: small
  "col-span-1 row-span-1",              // 4: small
  "col-span-2 md:col-span-1 row-span-1", // 5: full-width on mobile, small on desktop
];

export function Gallery() {
  return (
    <section id="galerie" className="py-20 md:py-28 bg-bg">
      <div className="max-w-6xl mx-auto px-6">
        <ScrollReveal width="100%">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-dark mb-4">
              Moje práce
            </h2>
            <div className="w-16 h-0.5 bg-accent mx-auto" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 auto-rows-[180px] md:auto-rows-[220px]">
          {salon.gallery.map((item, i) => (
            <motion.div
              key={item.caption || i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={cn(
                "group relative overflow-hidden rounded-2xl",
                gridClasses[i]
              )}
            >
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes={i === 0 ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 50vw, 33vw"}
                unoptimized
              />
              {item.caption && (
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white text-sm font-medium">{item.caption}</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

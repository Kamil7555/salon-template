"use client";

import { useState } from "react";
import { Phone, X, Menu } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { salon } from "@/data/salon";
import { useScrollNavbar } from "@/hooks/useScrollNavbar";
import { cn } from "@/lib/utils";

const links = [
  { label: "Služby", href: "#sluzby" },
  { label: "Galerie", href: "#galerie" },
  { label: "O mně", href: "#o-mne" },
  { label: "Recenze", href: "#recenze" },
  { label: "Kontakt", href: "#kontakt" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrollNavbar();

  return (
    <>
      <nav
        className={cn(
          "fixed top-14 sm:top-10 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-surface/95 backdrop-blur-md shadow-sm py-3"
            : "bg-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#" className="font-display text-xl font-bold text-dark">
            {salon.name}
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-text-secondary hover:text-accent transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href={`tel:${salon.contact.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-white text-sm font-semibold rounded-full hover:bg-accent-hover transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              Objednat se
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={cn("md:hidden p-2 text-dark", mobileOpen && "relative z-[70]")}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay — outside nav to avoid fixed-in-fixed issues with transforms */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-surface z-[60] flex flex-col items-center justify-center gap-8 md:hidden"
          >
            <motion.button
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              onClick={() => setMobileOpen(false)}
              className="absolute top-5 right-6 p-2 text-dark"
              aria-label="Zavřít menu"
            >
              <X className="w-6 h-6" />
            </motion.button>
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.05 + i * 0.06 }}
                className="text-2xl font-display font-bold text-dark hover:text-accent transition-colors"
              >
                {l.label}
              </motion.a>
            ))}
            <motion.a
              href={`tel:${salon.contact.phone.replace(/\s/g, "")}`}
              onClick={() => setMobileOpen(false)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 + links.length * 0.06 }}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-white text-lg font-semibold rounded-full hover:bg-accent-hover transition-colors mt-4"
            >
              <Phone className="w-5 h-5" />
              Objednat se
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

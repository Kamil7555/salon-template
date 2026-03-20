"use client";

import { Phone, Mail, MapPin, Clock, Instagram } from "lucide-react";
import { salon } from "@/data/salon";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function Contact() {
  const { contact } = salon;

  return (
    <section id="kontakt" className="py-20 md:py-28 bg-surface">
      <div className="max-w-3xl mx-auto px-6">
        <ScrollReveal width="100%">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-dark mb-4">
              Objednejte se
            </h2>
            <div className="w-12 h-0.5 bg-accent mx-auto" />
          </div>
        </ScrollReveal>

        {/* Compact info grid */}
        <div className="space-y-6">
          {/* Phone + Email row */}
          <ScrollReveal width="100%" delay={0.1}>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={`tel:${contact.phone.replace(/\s/g, "")}`}
                className="flex-1 flex items-center gap-4 p-4 border border-border rounded-xl hover:border-accent/30 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/15 transition-colors">
                  <Phone className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-text-muted uppercase tracking-wider mb-0.5">Telefon</p>
                  <p className="text-dark font-semibold text-sm">{contact.phone}</p>
                </div>
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="flex-1 flex items-center gap-4 p-4 border border-border rounded-xl hover:border-accent/30 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/15 transition-colors">
                  <Mail className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-text-muted uppercase tracking-wider mb-0.5">E-mail</p>
                  <p className="text-dark font-semibold text-sm">{contact.email}</p>
                </div>
              </a>
            </div>
          </ScrollReveal>

          {/* Hours + Address row */}
          <ScrollReveal width="100%" delay={0.15}>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 flex items-start gap-4 p-4 border border-border rounded-xl">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Otevírací doba</p>
                  {contact.hours.map((h) => (
                    <p key={h.days} className="text-dark text-sm">
                      <span className="text-text-muted">{h.days}:</span> {h.time}
                    </p>
                  ))}
                </div>
              </div>
              <div className="flex-1 flex items-start gap-4 p-4 border border-border rounded-xl">
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Adresa</p>
                  <p className="text-dark text-sm">{contact.address}</p>
                  {contact.instagram && (
                    <a
                      href={contact.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-accent text-xs font-medium mt-2 hover:text-accent-hover transition-colors"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      Instagram
                    </a>
                  )}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

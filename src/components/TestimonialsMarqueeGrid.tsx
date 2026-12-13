"use client";

import React from "react";

interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  initials: string;
  service: string;
}

const ROW_ONE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "The first salon I have visited where the consultation actually shapes the cut. Six weeks later, my hair still falls into place without fighting it.",
    author: "Claire M.",
    initials: "CM",
    service: "Architectural Cut & Blow-Dry",
  },
  {
    id: "t2",
    quote:
      "Calm, punctual, and deeply professional. No loud music, no rushed upselling—just thoughtful colour work that looks completely natural in daylight.",
    author: "Rohan S.",
    initials: "RS",
    service: "Bespoke Dimensional Balayage",
  },
  {
    id: "t3",
    quote:
      "The quiet wash lounge alone makes this studio worth the appointment. My scalp health and hair texture transformed after two micro-mist sessions.",
    author: "Nadia K.",
    initials: "NK",
    service: "Japanese Micro-Mist Scalp Therapy",
  },
  {
    id: "t4",
    quote:
      "My nanoplastia treatment left my hair smooth and manageable through humid weather while keeping all of its natural body and movement.",
    author: "Meera V.",
    initials: "MV",
    service: "Formaldehyde-Free Nanoplastia",
  },
];

const ROW_TWO_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t5",
    quote:
      "Amara's barrier facial calmed weeks of travel sensitivity in a single hour. The studio feels more like an architectural gallery than a salon.",
    author: "Priya D.",
    initials: "PD",
    service: "Cellular Barrier Renewal Facial",
  },
  {
    id: "t6",
    quote:
      "Marcus matched my undertone on the first formula. Eight weeks on, there is zero brassiness and no harsh regrowth line at the root.",
    author: "Elena T.",
    initials: "ET",
    service: "Ammonia-Free Global Colour & Gloss",
  },
  {
    id: "t7",
    quote:
      "Consistent precision every four weeks. Appointments start on the minute, and the warm towel finish is a welcome reset between meetings.",
    author: "Arjun N.",
    initials: "AN",
    service: "Tailored Barbering & Restyle",
  },
  {
    id: "t8",
    quote:
      "Transparent pricing, unhurried specialists, and an atmosphere where you can genuinely relax. Easily the most composed salon experience in the city.",
    author: "Sophia L.",
    initials: "SL",
    service: "Signature Silk Blow-Dry",
  },
];

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <figure className="flex w-[340px] shrink-0 flex-col justify-between rounded-sm border border-white/12 bg-[#1e1c14] p-6 transition-colors hover:border-[var(--s-gold-on-dark)]/50 sm:w-[390px]">
      <blockquote className="text-sm leading-relaxed text-[#f0e8d7]/90">
        &ldquo;{item.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-white/15 bg-[#16150f] font-serif text-xs font-medium text-[var(--s-gold-on-dark)]">
          {item.initials}
        </span>
        <div className="min-w-0">
          <div className="truncate text-xs font-medium tracking-[0.08em] text-[var(--s-card)] uppercase">
            {item.author}
          </div>
          <div className="truncate text-[11px] text-[#b8ae9e]">
            {item.service}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}

export function TestimonialsMarqueeGrid() {
  return (
    <section
      id="testimonials"
      className="overflow-hidden bg-[var(--s-ink)] py-20 text-[var(--s-ground)] lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-[var(--s-gold-on-dark)] uppercase">
              Client Reflections
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--s-card)] sm:text-5xl">
              Words from{" "}
              <span className="italic text-[#b8ae9e]">the chair.</span>
            </h2>
          </div>
          <div className="text-left md:text-right">
            <div className="font-serif text-2xl font-medium text-[var(--s-card)]">
              4.9 / 5 Average Rating
            </div>
            <p className="mt-1 text-xs text-[#b8ae9e]">
              Hover any row to pause · Across 340+ studio appointments
            </p>
          </div>
        </div>
      </div>

      {/* Dual Marquee Grid with Edge Fade */}
      <div className="relative mt-12 space-y-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {/* Row 1 — Scrolls Left */}
        <div className="group flex overflow-hidden">
          <div className="animate-marquee-left flex gap-6 pr-6 group-hover:[animation-play-state:paused]">
            {[...ROW_ONE_TESTIMONIALS, ...ROW_ONE_TESTIMONIALS].map(
              (item, idx) => (
                <TestimonialCard key={`${item.id}-${idx}`} item={item} />
              )
            )}
          </div>
        </div>

        {/* Row 2 — Scrolls Right */}
        <div className="group flex overflow-hidden">
          <div className="animate-marquee-right flex gap-6 pr-6 group-hover:[animation-play-state:paused]">
            {[...ROW_TWO_TESTIMONIALS, ...ROW_TWO_TESTIMONIALS].map(
              (item, idx) => (
                <TestimonialCard key={`${item.id}-${idx}`} item={item} />
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

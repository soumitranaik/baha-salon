"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface UnifiedServiceCard {
  id: string;
  title: string;
  description: string;
  priceFrom: string;
  tag: string;
  defaultImage: string;
  hoverImage: string;
}

const UNIFIED_SERVICES: UnifiedServiceCard[] = [
  {
    id: "haircuts",
    title: "Precision Haircuts",
    description:
      "Tailored cuts and restyling for men and women, shaped around bone structure and daily styling.",
    priceFrom: "From ₹75",
    tag: "Men & Women",
    defaultImage: "/images/salon/styling-floor.jpg",
    hoverImage: "/images/salon/styling-chairs.jpg",
  },
  {
    id: "hair-colouring",
    title: "Hair Colouring & Balayage",
    description:
      "Ammonia-free L'Oréal INOA, Majirel, root touch-ups, and dimensional colour applied by hand.",
    priceFrom: "From ₹150",
    tag: "Colour Studio",
    defaultImage: "/images/salon/formulation-bar.jpg",
    hoverImage: "/images/salon/apothecary-shelf.jpg",
  },
  {
    id: "permanent-smoothing",
    title: "Nanoplastia & Keratin",
    description:
      "Long-lasting formaldehyde-free smoothing and cysteine repair for frizz-free movement.",
    priceFrom: "From ₹2,500",
    tag: "Permanent Care",
    defaultImage: "/images/salon/styling-chairs.jpg",
    hoverImage: "/images/salon/styling-mirrors.jpg",
  },
  {
    id: "hair-spa-scalp",
    title: "Hair Spa & Scalp Therapy",
    description:
      "Deep-conditioning botanical infusions and relaxing wash-lounge scalp rituals.",
    priceFrom: "From ₹800",
    tag: "Wash Lounge",
    defaultImage: "/images/salon/wash-lounge.jpg",
    hoverImage: "/images/salon/hero-wash.jpg",
  },
  {
    id: "facials",
    title: "Signature Facials",
    description:
      "Deep cleanse, ultrasonic exfoliation, and glow facials tailored to your skin barrier.",
    priceFrom: "From ₹699",
    tag: "Skin Care",
    defaultImage: "/images/salon/hero-steamer.jpg",
    hoverImage: "/images/gallery/gallery-1.jpg",
  },
  {
    id: "d-tan",
    title: "D-Tan & Brightening",
    description:
      "Targeted de-tan treatments to lift sun dullness, even tone, and refresh tired skin.",
    priceFrom: "From ₹250",
    tag: "Men & Women",
    defaultImage: "/images/gallery/gallery-1.jpg",
    hoverImage: "/images/salon/hero-steamer.jpg",
  },
  {
    id: "beard-grooming",
    title: "Beard Styling & Grooming",
    description:
      "Sharp beard sculpting, clean tapers, and warm-towel grooming with precision clippers.",
    priceFrom: "From ₹100",
    tag: "Men's Grooming",
    defaultImage: "/images/gallery/gallery-5.jpg",
    hoverImage: "/images/salon/styling-mirrors.jpg",
  },
  {
    id: "threading-waxing",
    title: "Threading & Facial Wax",
    description:
      "Gentle, precise brow shaping, threading, and soothing facial waxing for a clean finish.",
    priceFrom: "From ₹40",
    tag: "Detail Care",
    defaultImage: "/images/salon/hero-lounge.jpg",
    hoverImage: "/images/salon/about-welcome.jpg",
  },
];

interface UnifiedServicesCardsProps {
  onBookService?: () => void;
}

export function UnifiedServicesCards({
  onBookService,
}: UnifiedServicesCardsProps) {
  return (
    <section
      id="services"
      className="border-t border-[var(--s-gold)]/30 bg-gradient-to-b from-[#1b160a] via-[#100d07] to-[#09090b] py-20 text-[#f5f2eb] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--s-gold)]/20 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[var(--s-gold)] uppercase">
              Unisex Hair, Skin &amp; Grooming
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[#f5f2eb] sm:text-5xl">
              Services
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#b8b3a8]">
            Curated treatments for men and women—combining precision cutting,
            ammonia-free colour, smoothing, and restorative skin care.
          </p>
        </div>

        {/* 4-Column Background Overlay Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {UNIFIED_SERVICES.map((service) => (
            <div key={service.id} className="w-full">
              <div
                role="button"
                tabIndex={0}
                onClick={onBookService}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onBookService?.();
                  }
                }}
                style={
                  {
                    "--card-bg": `url('${service.defaultImage}')`,
                    "--card-hover-bg": `url('${service.hoverImage}')`,
                  } as React.CSSProperties
                }
                className={cn(
                  "group relative card mx-auto flex h-96 w-full cursor-pointer flex-col justify-between overflow-hidden rounded-sm border border-[var(--s-gold)]/25 p-5 shadow-lg shadow-black/50",
                  "bg-[image:var(--card-bg)] bg-cover bg-center",
                  "before:fixed before:inset-0 before:z-[-1] before:bg-[image:var(--card-hover-bg)] before:opacity-0",
                  "hover:bg-[image:var(--card-hover-bg)]",
                  "after:pointer-events-none after:absolute after:inset-0 after:bg-[#09090b] after:opacity-30 after:transition-opacity after:duration-300 hover:after:opacity-70",
                  "transition-all duration-500"
                )}
              >
                {/* Persistent bottom readability scrim */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#09090b]/95 via-[#09090b]/55 to-transparent" />

                {/* Top Price & Tag Pill */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-sm border border-[var(--s-gold)]/35 bg-[#09090b]/80 px-2.5 py-1 text-[11px] font-medium tracking-[0.08em] text-[#f5f2eb] backdrop-blur-xs">
                    {service.priceFrom}
                  </span>
                  <span className="text-[11px] font-medium tracking-[0.1em] text-[#f5f2eb]/90 uppercase drop-shadow-xs">
                    {service.tag}
                  </span>
                </div>

                {/* Bottom Title & Description */}
                <div className="text relative z-10">
                  <h3 className="font-serif text-2xl leading-snug font-medium text-[#f5f2eb]">
                    {service.title}
                  </h3>
                  <p className="my-3 text-sm leading-relaxed text-[#f5f2eb]/85">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-[var(--s-gold-on-dark)] uppercase transition-transform duration-300 group-hover:translate-x-1">
                    Book <span>→</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Action */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={onBookService}
            className="inline-flex items-center gap-2 rounded-sm border border-[var(--s-gold)] bg-[var(--s-gold)] px-7 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#09090b] uppercase transition-colors hover:border-[var(--s-gold-soft)] hover:bg-[var(--s-gold-soft)] cursor-pointer"
          >
            <span>Book an Appointment</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}

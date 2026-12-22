"use client";

import React from "react";
import Image from "next/image";

interface UnifiedServiceCard {
  id: string;
  title: string;
  description: string;
  priceFrom: string;
  tag: string;
  image: string;
}

const UNIFIED_SERVICES: UnifiedServiceCard[] = [
  {
    id: "haircuts",
    title: "Precision Haircuts",
    description:
      "Tailored cuts and restyling for men and women, shaped around bone structure.",
    priceFrom: "From ₹75",
    tag: "Men & Women",
    image: "/images/salon/styling-floor.jpg",
  },
  {
    id: "hair-colouring",
    title: "Hair Colouring & Balayage",
    description:
      "Ammonia-free L'Oréal INOA, Majirel, and dimensional colour applied by hand.",
    priceFrom: "From ₹150",
    tag: "Colour Studio",
    image: "/images/salon/formulation-bar.jpg",
  },
  {
    id: "permanent-smoothing",
    title: "Nanoplastia & Keratin",
    description:
      "Long-lasting formaldehyde-free smoothing and cysteine repair for sleek movement.",
    priceFrom: "From ₹2,500",
    tag: "Permanent Care",
    image: "/images/salon/styling-chairs.jpg",
  },
  {
    id: "hair-spa-scalp",
    title: "Hair Spa & Scalp Therapy",
    description:
      "Deep-conditioning botanical infusions and relaxing wash-lounge scalp rituals.",
    priceFrom: "From ₹800",
    tag: "Wash Lounge",
    image: "/images/salon/wash-lounge.jpg",
  },
  {
    id: "facials",
    title: "Signature Facials",
    description:
      "Deep cleanse, ultrasonic exfoliation, and glow facials tailored to your skin.",
    priceFrom: "From ₹699",
    tag: "Skin Care",
    image: "/images/salon/hero-steamer.jpg",
  },
  {
    id: "d-tan",
    title: "D-Tan & Brightening",
    description:
      "Targeted de-tan treatments to lift sun dullness, even tone, and refresh skin.",
    priceFrom: "From ₹250",
    tag: "Men & Women",
    image: "/images/gallery/gallery-1.jpg",
  },
  {
    id: "beard-grooming",
    title: "Beard Styling & Grooming",
    description:
      "Sharp beard sculpting, clean tapers, and warm-towel grooming with precision tools.",
    priceFrom: "From ₹100",
    tag: "Men's Grooming",
    image: "/images/gallery/gallery-5.jpg",
  },
  {
    id: "threading-waxing",
    title: "Threading & Facial Wax",
    description:
      "Gentle, precise brow shaping, threading, and soothing facial waxing.",
    priceFrom: "From ₹40",
    tag: "Detail Care",
    image: "/images/salon/hero-lounge.jpg",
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

        {/* 4-Column Classic Image + Gold Card Grid (2-Column on Mobile) */}
        <div className="mt-12 grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-4">
          {UNIFIED_SERVICES.map((service) => (
            <article
              key={service.id}
              role="button"
              tabIndex={0}
              onClick={onBookService}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onBookService?.();
                }
              }}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-sm border border-[var(--s-gold)]/40 bg-[var(--s-gold)] text-[#09090b] shadow-xl shadow-black/50 transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Top Photo */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111114]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Bottom Gold Content */}
              <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
                <div>
                  <h3 className="font-serif text-base leading-snug font-medium tracking-tight text-[#0c0b08] sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 hidden text-xs leading-relaxed text-[#221a08] sm:block">
                    {service.description}
                  </p>
                </div>

                {/* Footer Row */}
                <div className="mt-3.5 flex items-end justify-between border-t border-[#0c0b08]/15 pt-2.5 sm:mt-5 sm:pt-3.5">
                  <div>
                    <div className="font-serif text-sm font-semibold text-[#0c0b08] sm:text-base">
                      {service.priceFrom}
                    </div>
                    <div className="text-[9px] font-medium tracking-[0.1em] text-[#2c2208] uppercase sm:text-[10px] sm:tracking-[0.12em]">
                      {service.tag}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold tracking-[0.06em] text-[#0c0b08] transition-transform duration-300 group-hover:translate-x-1 sm:text-xs">
                    Book <span aria-hidden="true">→</span>
                  </span>
                </div>
              </div>
            </article>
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

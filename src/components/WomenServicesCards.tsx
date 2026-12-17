"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface WomenServiceCard {
  id: string;
  title: string;
  description: string;
  priceFrom: string;
  countLabel: string;
  defaultImage: string;
  hoverImage: string;
}

const WOMEN_SERVICES: WomenServiceCard[] = [
  {
    id: "haircut",
    title: "Haircut",
    description:
      "Tailored cuts and silhouette shaping by senior stylists for effortless daily movement.",
    priceFrom: "From ₹250",
    countLabel: "10 services",
    defaultImage: "/images/salon/styling-chairs.jpg",
    hoverImage: "/images/hero-salon.jpg",
  },
  {
    id: "hair-colouring",
    title: "Hair Colouring",
    description: "Professional-grade colour applied by hand.",
    priceFrom: "From ₹300",
    countLabel: "5 services",
    defaultImage: "/images/salon/apothecary-shelf.jpg",
    hoverImage: "/images/craft-ritual.jpg",
  },
  {
    id: "hair-treatment-permanent",
    title: "Hair Treatment — Permanent",
    description: "Long-lasting smoothening and repair.",
    priceFrom: "From ₹4,999",
    countLabel: "6 services",
    defaultImage: "/images/hero-salon.jpg",
    hoverImage: "/images/atelier-lounge.jpg",
  },
  {
    id: "facial",
    title: "Facial",
    description: "Deep cleanse and glow facial.",
    priceFrom: "From ₹699",
    countLabel: "12 services",
    defaultImage: "/images/atelier-lounge.jpg",
    hoverImage: "/images/craft-ritual.jpg",
  },
  {
    id: "d-tan",
    title: "D-Tan",
    description: "De-tan treatment to even out and brighten.",
    priceFrom: "From ₹250",
    countLabel: "24 services",
    defaultImage: "/images/craft-ritual.jpg",
    hoverImage: "/images/salon/pedicure-wash.jpg",
  },
  {
    id: "face-wax",
    title: "Face Wax",
    description: "Gentle, precise facial waxing.",
    priceFrom: "From ₹40",
    countLabel: "10 services",
    defaultImage: "/images/salon/pedicure-wash.jpg",
    hoverImage: "/images/salon/reception-lounge.jpg",
  },
  {
    id: "hair-spa-scalp",
    title: "Hair Spa & Scalp Therapy",
    description: "Deep-conditioning botanical spa and relaxing scalp massage.",
    priceFrom: "From ₹800",
    countLabel: "4 services",
    defaultImage: "/images/salon/wash-lounge.jpg",
    hoverImage: "/images/salon/hero-wash.jpg",
  },
  {
    id: "threading-brows",
    title: "Threading & Brow Shaping",
    description: "Clean, symmetrical brow and facial threading with a soothing finish.",
    priceFrom: "From ₹50",
    countLabel: "6 services",
    defaultImage: "/images/salon/styling-mirrors.jpg",
    hoverImage: "/images/salon/styling-floor.jpg",
  },
];

interface WomenServicesCardsProps {
  onBookService?: () => void;
}

export function WomenServicesCards({ onBookService }: WomenServicesCardsProps) {
  return (
    <section
      id="women-services"
      className="border-t border-[var(--s-gold)]/30 bg-[#f6f6f7] py-20 text-[#111114] lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#111114]/12 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.22em] text-[#9a7b1c] uppercase">
              Women&rsquo;s Beauty · 77 Services
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[#111114] sm:text-5xl">
              Women&rsquo;s{" "}
              <span className="italic text-[#52525b]">Services.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#52525b]">
            All bookable online in under a minute. Transparent pricing, settled
            at the salon following your appointment.
          </p>
        </div>

        {/* 4-Column Background Overlay Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WOMEN_SERVICES.map((service) => (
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
                  "group relative card mx-auto flex h-96 w-full cursor-pointer flex-col justify-between overflow-hidden rounded-sm border border-[var(--s-line)] p-5 shadow-sm",
                  "bg-[image:var(--card-bg)] bg-cover bg-center",
                  // Preload hover image via off-screen pseudo-element
                  "before:fixed before:inset-0 before:z-[-1] before:bg-[image:var(--card-hover-bg)] before:opacity-0",
                  "hover:bg-[image:var(--card-hover-bg)]",
                  // Espresso/Obsidian overlay on hover (Aceternity BackgroundOverlayCard pattern)
                  "after:pointer-events-none after:absolute after:inset-0 after:bg-[#09090b] after:opacity-30 after:transition-opacity after:duration-300 hover:after:opacity-70",
                  "transition-all duration-500"
                )}
              >
                {/* Persistent bottom readability scrim */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#09090b]/95 via-[#09090b]/55 to-transparent" />

                {/* Top Price & Count Pill */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-sm border border-[var(--s-gold)]/35 bg-[#09090b]/80 px-2.5 py-1 text-[11px] font-medium tracking-[0.08em] text-[#f5f2eb] backdrop-blur-xs">
                    {service.priceFrom}
                  </span>
                  <span className="text-[11px] font-medium tracking-[0.1em] text-[#f5f2eb]/90 uppercase drop-shadow-xs">
                    {service.countLabel}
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

        {/* View All Services CTA */}
        <div className="mt-12 flex justify-center">
          <a
            href="#services"
            className="inline-flex items-center gap-2 rounded-sm border border-[#0c0b08] bg-[#0c0b08] px-7 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#e6c86e] uppercase transition-colors hover:bg-[#1c1a12]"
          >
            <span>View All Women&rsquo;s Services</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

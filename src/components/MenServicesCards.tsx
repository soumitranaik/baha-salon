"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface MenServiceCard {
  id: string;
  title: string;
  description: string;
  priceFrom: string;
  countLabel: string;
  defaultImage: string;
  hoverImage: string;
}

const MEN_SERVICES: MenServiceCard[] = [
  {
    id: "men-haircut",
    title: "Haircut",
    description:
      "Clean, tailored haircuts and styling by experienced barbers.",
    priceFrom: "From ₹75",
    countLabel: "7 services",
    defaultImage: "/images/salon/styling-floor.jpg",
    hoverImage: "/images/salon/styling-chairs.jpg",
  },
  {
    id: "men-hair-colouring",
    title: "Hair Colouring",
    description: "Professional-grade colour applied by hand.",
    priceFrom: "From ₹150",
    countLabel: "5 services",
    defaultImage: "/images/salon/formulation-bar.jpg",
    hoverImage: "/images/salon/apothecary-shelf.jpg",
  },
  {
    id: "men-hair-treatment-temp",
    title: "Hair Treatment — Temporary",
    description: "Deep-conditioning spa and scalp therapy.",
    priceFrom: "From ₹800",
    countLabel: "4 services",
    defaultImage: "/images/salon/wash-lounge.jpg",
    hoverImage: "/images/salon/hero-wash.jpg",
  },
  {
    id: "men-hair-treatment-perm",
    title: "Hair Treatment — Permanent",
    description: "Long-lasting smoothening and repair.",
    priceFrom: "From ₹2,500",
    countLabel: "4 services",
    defaultImage: "/images/salon/styling-chairs.jpg",
    hoverImage: "/images/salon/styling-mirrors.jpg",
  },
  {
    id: "men-facial",
    title: "Facial",
    description: "Deep cleanse and glow facial.",
    priceFrom: "From ₹699",
    countLabel: "7 services",
    defaultImage: "/images/salon/hero-steamer.jpg",
    hoverImage: "/images/gallery/gallery-1.jpg",
  },
  {
    id: "men-threading",
    title: "Threading",
    description: "Precise threading with a clean finish.",
    priceFrom: "From ₹50",
    countLabel: "4 services",
    defaultImage: "/images/gallery/gallery-5.jpg",
    hoverImage: "/images/salon/styling-mirrors.jpg",
  },
  {
    id: "men-face-waxing",
    title: "Face Waxing",
    description: "Gentle, precise facial waxing.",
    priceFrom: "From ₹100",
    countLabel: "6 services",
    defaultImage: "/images/salon/hero-lounge.jpg",
    hoverImage: "/images/salon/about-welcome.jpg",
  },
  {
    id: "men-dtan",
    title: "D-Tan",
    description: "De-tan treatment to even out and brighten.",
    priceFrom: "From ₹250",
    countLabel: "24 services",
    defaultImage: "/images/salon/pedicure-wash.jpg",
    hoverImage: "/images/salon/wash-lounge.jpg",
  },
  {
    id: "men-body-waxing",
    title: "Body Waxing",
    description: "Smooth, careful body waxing.",
    priceFrom: "From ₹250",
    countLabel: "14 services",
    defaultImage: "/images/salon/about-welcome.jpg",
    hoverImage: "/images/salon/hero-feature.jpg",
  },
];

interface MenServicesCardsProps {
  onBookService?: () => void;
}

export function MenServicesCards({ onBookService }: MenServicesCardsProps) {
  return (
    <section
      id="men-services"
      className="border-t border-[var(--s-line)] bg-[var(--s-ground)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--s-line)] pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-[var(--s-gold)] uppercase">
              Men&rsquo;s Grooming · 75 Services
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--s-ink)] sm:text-5xl">
              Men&rsquo;s{" "}
              <span className="italic text-[var(--s-ink2)]">Services.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--s-ink2)]">
            Hair Treatment — Permanent books online; for everyday haircuts and
            grooming, book ahead or simply drop in.
          </p>
        </div>

        {/* 4-Column Background Overlay Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MEN_SERVICES.map((service) => (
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
                  // Espresso overlay on hover
                  "after:pointer-events-none after:absolute after:inset-0 after:bg-[#16150f] after:opacity-25 after:transition-opacity after:duration-300 hover:after:opacity-65",
                  "transition-all duration-500"
                )}
              >
                {/* Persistent bottom readability scrim */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#16150f]/90 via-[#16150f]/45 to-transparent" />

                {/* Top Price & Count Pill */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-sm border border-white/20 bg-[#16150f]/75 px-2.5 py-1 text-[11px] font-medium tracking-[0.08em] text-[var(--s-card)] backdrop-blur-xs">
                    {service.priceFrom}
                  </span>
                  <span className="text-[11px] font-medium tracking-[0.1em] text-[var(--s-card)]/90 uppercase drop-shadow-xs">
                    {service.countLabel}
                  </span>
                </div>

                {/* Bottom Title & Description */}
                <div className="text relative z-10">
                  <h3 className="font-serif text-2xl leading-snug font-medium text-[var(--s-card)]">
                    {service.title}
                  </h3>
                  <p className="my-3 text-sm leading-relaxed text-[#f0e8d7]/90">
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
            className="inline-flex items-center gap-2 rounded-sm border border-[var(--s-ink)] bg-transparent px-7 py-3.5 text-xs font-medium tracking-[0.12em] text-[var(--s-ink)] uppercase transition-colors hover:bg-[var(--s-ink)] hover:text-[var(--s-card)]"
          >
            <span>View All Men&rsquo;s Services</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

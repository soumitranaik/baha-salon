"use client";

import React from "react";

interface HighlightCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  variant: "dark" | "gold";
  icon: React.ReactNode;
}

const HIGHLIGHTS: HighlightCard[] = [
  {
    id: "salon-tools",
    eyebrow: "Precision Instruments",
    title: "PRECISION CRAFT",
    description:
      "Precision Japanese shears, cordless trimmers, and ultrasonic steamers maintained for clean, consistent results.",
    variant: "dark",
    icon: (
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="6" cy="18" r="2.5" />
        <path d="M20 4L8.12 15.88" />
        <path d="M14.47 14.48L20 20" />
        <path d="M8.12 8.12L12 12" />
      </svg>
    ),
  },
  {
    id: "open-daily",
    eyebrow: "09:00 AM – 08:00 PM",
    title: "OPEN ALL WEEK",
    description:
      "Open Monday through Sunday in Nandini Layout—book ahead online or walk in for everyday cuts and grooming.",
    variant: "gold",
    icon: (
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3L5 9h14l-7-6z" />
        <rect x="4" y="9" width="16" height="10" rx="1.5" />
        <path d="M8.5 14h7" />
      </svg>
    ),
  },
  {
    id: "interior",
    eyebrow: "Wash & Styling Lounge",
    title: "STUDIO AMBIENCE",
    description:
      "Spacious styling stations, illuminated mirrors, and a quiet reclining wash lounge built for unhurried care.",
    variant: "dark",
    icon: (
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M6 4v9a2 2 0 0 0 2 2h8" />
        <path d="M16 11v4" />
        <path d="M12 15v5" />
        <path d="M8 20h8" />
        <path d="M6 7h4" />
      </svg>
    ),
  },
  {
    id: "pro-products",
    eyebrow: "Ammonia-Free Care",
    title: "CURATED FORMULAS",
    description:
      "Formulated exclusively with L'Oréal INOA, Majirel, Matrix care, and formaldehyde-free smoothing systems.",
    variant: "gold",
    icon: (
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5 13h14a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5z" />
        <path d="M14 13l4-7" />
        <path d="M16.5 4.5l2 2" />
      </svg>
    ),
  },
  {
    id: "hygienic-care",
    eyebrow: "Sanitised Stations",
    title: "HYGIENIC RITUALS",
    description:
      "Fresh linens, sterilised instruments, and calm attention to detail from consultation through blow-dry.",
    variant: "dark",
    icon: (
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 10h9a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4H9l-1 3H5l1-3H3v-8z" />
        <path d="M19 10l2-1" />
        <path d="M19 14h2.5" />
        <path d="M19 18l2 1" />
      </svg>
    ),
  },
  {
    id: "hair-experts",
    eyebrow: "Senior Practitioners",
    title: "MASTER STYLISTS",
    description:
      "Experienced stylists, colourists, and skin therapists dedicated to results that hold effortlessly every day.",
    variant: "gold",
    icon: (
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="8" r="4.5" />
        <path d="M9.5 12L8 21l4-2.5L16 21l-1.5-9" />
      </svg>
    ),
  },
];

export function SalonHighlightsGrid() {
  return (
    <section
      aria-label="Why choose BAHA Unisex Salon"
      className="border-t border-[var(--s-line)] bg-[#09090b] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((card) => {
            const isGold = card.variant === "gold";
            return (
              <article
                key={card.id}
                className={`flex min-h-[290px] flex-col justify-between rounded-xs border p-8 transition-transform duration-300 hover:-translate-y-1 ${
                  isGold
                    ? "border-[#e6c86e]/40 bg-gradient-to-br from-[#d8bc6d] to-[#c4a14a] text-[#0c0b08] shadow-xl shadow-black/40"
                    : "border-[var(--s-gold)]/20 bg-[#121215] text-[#f5f2eb] shadow-xl shadow-black/50"
                }`}
              >
                {/* Top Eyebrow + Line Icon */}
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`text-xs font-medium tracking-[0.04em] ${
                      isGold ? "text-[#2c2208]" : "text-[#b8b3a8]"
                    }`}
                  >
                    {card.eyebrow}
                  </span>
                  <span
                    className={
                      isGold ? "text-[#0c0b08]" : "text-[var(--s-gold)]"
                    }
                  >
                    {card.icon}
                  </span>
                </div>

                {/* Bottom Title + Divider + Description */}
                <div className="mt-12">
                  <h3
                    className={`font-serif text-2xl font-normal tracking-[0.04em] uppercase ${
                      isGold ? "text-[#0c0b08]" : "text-[#f5f2eb]"
                    }`}
                  >
                    {card.title}
                  </h3>
                  <div
                    className={`my-4 border-t ${
                      isGold
                        ? "border-[#0c0b08]/20"
                        : "border-[var(--s-gold)]/20"
                    }`}
                  />
                  <p
                    className={`text-sm leading-relaxed ${
                      isGold ? "text-[#1e1808]" : "text-[#b8b3a8]"
                    }`}
                  >
                    {card.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

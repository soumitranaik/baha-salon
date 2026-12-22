"use client";

import { SALON_INFO } from "@/data/salon";
import Image from "next/image";

interface AboutSpotlightSectionProps {
  onBookVisit: () => void;
}

export function AboutSpotlightSection({
  onBookVisit,
}: AboutSpotlightSectionProps) {
  return (
    <section
      id="about"
      aria-label="About BAHA Unisex Salon"
      className="border-b border-[var(--s-line)] bg-[#09090b] py-20 text-[#f5f2eb] lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Vertical Pill/Arch Framed Salon Photo (semicircular top/bottom, straight sides) */}
          <div className="flex justify-center lg:col-span-6">
            <div className="relative aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-full bg-[#111114] shadow-2xl shadow-black/70">
              <Image
                src="/images/salon/about-welcome.jpg"
                alt="BAHA Unisex Salon reception and studio interior in Nandini Layout"
                fill
                sizes="(max-width: 1024px) 90vw, 460px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: Circular Stamp + Editorial About Copy */}
          <div className="lg:col-span-6">
            {/* Circular Stamp Emblem */}
            <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full border border-[var(--s-gold)]/40 bg-[#111114] p-1">
              <svg
                viewBox="0 0 100 100"
                className="h-full w-full text-[#f5f2eb]"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="baha-circle-text"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text
                  fill="currentColor"
                  fontSize="8.5"
                  fontWeight="600"
                  letterSpacing="2.8"
                >
                  <textPath href="#baha-circle-text" startOffset="0%">
                    • HAIR • SKIN • BEAUTY • BAHA
                  </textPath>
                </text>
                <circle
                  cx="50"
                  cy="50"
                  r="18"
                  fill="none"
                  stroke="#d4af37"
                  strokeWidth="0.9"
                />
                <text
                  x="50"
                  y="54"
                  textAnchor="middle"
                  fill="#d4af37"
                  fontSize="14"
                  fontFamily="serif"
                  fontStyle="italic"
                >
                  B
                </text>
              </svg>
            </div>

            <p className="font-serif text-2xl italic text-[var(--s-gold)]">
              about us
            </p>

            <h2 className="mt-2 font-serif text-4xl leading-[1.1] font-normal tracking-wide text-[#f5f2eb] uppercase sm:text-5xl">
              Welcome to BAHA Unisex Salon
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#b8b3a8] sm:text-base">
              At BAHA Unisex Salon, we believe your hair and skin deserve
              thoughtful artistry and care. Our team in Nandini Layout blends
              precision cutting, ammonia-free colour, and restorative treatments
              to craft looks that enhance your natural style.
            </p>

            {/* CTA & Studio Info Row */}
            <div className="mt-9 flex flex-wrap items-center gap-7">
              <button
                type="button"
                onClick={onBookVisit}
                className="border border-[var(--s-gold)]/70 bg-transparent px-7 py-3.5 text-xs font-medium tracking-[0.16em] text-[#f5f2eb] uppercase transition-colors hover:bg-[var(--s-gold)] hover:text-[#09090b] cursor-pointer"
              >
                Book a Visit
              </button>

              <a
                href={SALON_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 text-left"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-sm border border-[var(--s-gold)]/45 text-[var(--s-gold)] transition-colors group-hover:border-[var(--s-gold)] group-hover:bg-[var(--s-gold)]/10">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div>
                  <div className="text-[11px] font-semibold tracking-[0.16em] text-[#f5f2eb] uppercase">
                    Nandini Layout
                  </div>
                  <div className="mt-0.5 text-xs text-[#b8b3a8] transition-colors group-hover:text-[var(--s-gold)]">
                    Open Daily · 09:00 AM – 08:00 PM
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

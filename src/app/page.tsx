"use client";

import { useState } from "react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { CoiffeurHeroSlider } from "@/components/CoiffeurHeroSlider";
import { GoldStatsStrip } from "@/components/GoldStatsStrip";
import { AboutSpotlightSection } from "@/components/AboutSpotlightSection";
import { SalonVideoShowcase } from "@/components/SalonVideoShowcase";
import { UnifiedServicesCards } from "@/components/UnifiedServicesCards";
import { SalonHighlightsGrid } from "@/components/SalonHighlightsGrid";
import { PricingTabsSection } from "@/components/PricingTabsSection";
import { FaqDashedSection } from "@/components/FaqDashedSection";
import { TestimonialsMarqueeGrid } from "@/components/TestimonialsMarqueeGrid";
import { BookingModal } from "@/components/BookingModal";
import { SALON_INFO, STUDIO_HOURS } from "@/data/salon";

export default function RootHomePage() {
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([
    "architectural-cut",
  ]);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  function toggleService(id: string) {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--s-ground)] text-[var(--s-ink)]">
      <Navbar
        selectedCount={selectedServiceIds.length}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      <main className="flex-1">
        {/* COIFFEUR-STYLE HERO SLIDER */}
        <CoiffeurHeroSlider onBookVisit={() => setIsBookingOpen(true)} />

        {/* GOLDEN STATS STRIP */}
        <GoldStatsStrip />

        {/* WIDESCREEN SALON VIDEO SHOWCASE */}
        <SalonVideoShowcase />

        {/* ABOUT SPOTLIGHT SECTION */}
        <AboutSpotlightSection onBookVisit={() => setIsBookingOpen(true)} />

        {/* UNIFIED SERVICES (WOMEN & MEN) */}
        <UnifiedServicesCards onBookService={() => setIsBookingOpen(true)} />

        {/* BLACK & GOLD HIGHLIGHTS CHECKERBOARD */}
        <SalonHighlightsGrid />

        {/* SERVICES & PRICING TABS */}
        <PricingTabsSection
          selectedIds={selectedServiceIds}
          onToggleService={toggleService}
          onReserveSelected={() => setIsBookingOpen(true)}
        />

        {/* FREQUENTLY ASKED QUESTIONS */}
        <FaqDashedSection theme="dark" />

        {/* CLIENT REFLECTIONS (MARQUEE GRID) */}
        <TestimonialsMarqueeGrid />
      </main>

      {/* VISIT & BUSINESS FOOTER */}
      <footer
        id="visit"
        className="border-t border-[var(--s-line)] bg-[var(--s-ground)] pt-16 pb-12"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-12 border-b border-[var(--s-line)] pb-14 md:grid-cols-12">
            {/* Brand & Address */}
            <div className="md:col-span-5">
              <div className="inline-block rounded-sm border border-[var(--s-line-strong)] bg-[var(--s-card)] px-4 py-2.5">
                <Image
                  src="/images/baha-logo.png?v=2"
                  alt={SALON_INFO.name}
                  width={200}
                  height={60}
                  className="h-14 w-auto object-contain"
                />
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--s-ink2)]">
                {SALON_INFO.addressLine1}
                <br />
                {SALON_INFO.addressLine2}
                <br />
                {SALON_INFO.city}
              </p>
              <div className="mt-5 space-y-2 text-sm text-[var(--s-ink)]">
                <p>
                  <span className="text-[var(--s-mute)]">Hours:</span>{" "}
                  {SALON_INFO.hoursShort}
                </p>
                <p>
                  <a
                    href={SALON_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--s-gold)] underline underline-offset-4 transition-colors hover:text-[var(--s-ink)]"
                  >
                    View on Google Maps →
                  </a>
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="md:col-span-4">
              <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[var(--s-gold)] uppercase">
                Studio Hours
              </h3>
              <dl className="mt-4 space-y-2 text-sm">
                {STUDIO_HOURS.map((item) => (
                  <div
                    key={item.day}
                    className="flex justify-between border-b border-[var(--s-line)] pb-1.5"
                  >
                    <dt className="text-[var(--s-ink2)]">{item.day}</dt>
                    <dd className="font-medium text-[var(--s-ink)]">
                      {item.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Direct Action */}
            <div className="flex flex-col justify-between md:col-span-3">
              <div>
                <h3 className="text-[11px] font-semibold tracking-[0.18em] text-[var(--s-gold)] uppercase">
                  Appointments
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--s-ink2)]">
                  Walk-ins are accommodated when chair time permits; advance
                  booking is advised for colour and scalp rituals.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsBookingOpen(true)}
                className="group/modal-btn relative mt-6 inline-flex w-full items-center justify-center overflow-hidden rounded-sm bg-[var(--s-gold)] px-5 py-3 text-xs font-semibold tracking-[0.12em] text-[#09090b] uppercase transition-colors hover:bg-[var(--s-gold-soft)] cursor-pointer"
              >
                <span className="transition duration-500 group-hover/modal-btn:translate-x-[300%]">
                  Book Visit
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 z-20 flex -translate-x-full items-center justify-center transition duration-500 group-hover/modal-btn:translate-x-0"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </span>
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-3 text-xs text-[var(--s-mute)] sm:flex-row sm:items-center">
            <p>© 2026 {SALON_INFO.name}. All rights reserved.</p>
            <p>{SALON_INFO.tagline}</p>
          </div>
        </div>
      </footer>

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedServiceIds={selectedServiceIds}
        onToggleService={toggleService}
      />
    </div>
  );
}

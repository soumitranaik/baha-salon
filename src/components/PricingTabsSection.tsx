"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { SERVICES, type ServiceCategory, type ServiceItem } from "@/data/salon";

interface PricingTabsSectionProps {
  selectedIds: string[];
  onToggleService: (id: string) => void;
  onReserveSelected: () => void;
}

const PRICING_TABS: ServiceCategory[] = [
  "Precision Hair",
  "Colour & Gloss",
  "Scalp & Keratin",
  "Skin & Grooming",
];

function formatDuration(minutes: number): string {
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hrs === 0) return `${mins} min`;
  if (mins === 0) return `${hrs} hr`;
  return `${hrs} hr ${mins} min`;
}

export function PricingTabsSection({
  selectedIds,
  onToggleService,
  onReserveSelected,
}: PricingTabsSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<ServiceCategory>("Precision Hair");
  const prefersReducedMotion = useReducedMotion();

  const categoryServices = SERVICES.filter(
    (s) => s.category === activeCategory
  );

  const selectedServices: ServiceItem[] = SERVICES.filter((s) =>
    selectedIds.includes(s.id)
  );
  const totalMinutes = selectedServices.reduce(
    (sum, s) => sum + s.durationMinutes,
    0
  );
  const totalPrice = selectedServices.reduce((sum, s) => sum + s.price, 0);

  return (
    <section
      id="services"
      className="border-t border-[var(--s-line)] bg-[var(--s-card)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Centered Editorial Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[var(--s-gold)] uppercase">
            Services &amp; Transparent Pricing
          </p>
          <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--s-ink)] sm:text-5xl">
            Curated treatments,{" "}
            <span className="italic text-[var(--s-ink2)]">
              priced with clarity.
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--s-ink2)]">
            Switch between service categories below to compare tiers, included
            protocols, and durations—or add treatments to build your visit.
          </p>

          {/* Animated Pill Switcher (replaces Monthly/Yearly toggle) */}
          <div
            role="tablist"
            aria-label="Service categories"
            className="mt-8 inline-flex flex-wrap justify-center gap-0.5 rounded-sm border border-[var(--s-line-strong)] bg-[var(--s-card)] p-0.5 shadow-xs"
          >
            {PRICING_TABS.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-xs px-4 py-2 text-xs font-medium tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                    isActive
                      ? "text-[var(--s-card)]"
                      : "text-[var(--s-ink2)] hover:text-[var(--s-ink)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pricing-category-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 32 }
                      }
                      className="absolute inset-0 rounded-xs bg-[var(--s-ink)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Pricing Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 8, filter: "blur(4px)" }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, filter: "blur(0px)" }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -8, filter: "blur(4px)" }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {categoryServices.map((service) => {
              const isSelected = selectedIds.includes(service.id);
              const isFeatured = Boolean(service.featured);

              return (
                <div
                  key={service.id}
                  className={`flex flex-col justify-between rounded-sm border p-7 transition-all ${
                    isFeatured
                      ? "border-[var(--s-ink)] bg-[var(--s-ink)] text-[var(--s-ground)] shadow-lg"
                      : "border-[var(--s-line-strong)] bg-[var(--s-card)] text-[var(--s-ink)] shadow-xs"
                  }`}
                >
                  <div>
                    {/* Top Meta Row */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-medium tracking-[0.16em] uppercase ${
                          isFeatured
                            ? "text-[var(--s-gold-on-dark)]"
                            : "text-[var(--s-gold)]"
                        }`}
                      >
                        {isFeatured ? "Most Requested" : service.category}
                      </span>
                      <span
                        className={`rounded-sm border px-2 py-0.5 text-[11px] ${
                          isFeatured
                            ? "border-white/15 text-[#d4cbbd]"
                            : "border-[var(--s-line)] text-[var(--s-mute)]"
                        }`}
                      >
                        {formatDuration(service.durationMinutes)}
                      </span>
                    </div>

                    {/* Title & Price */}
                    <h3
                      className={`mt-4 font-serif text-2xl font-medium ${
                        isFeatured ? "text-[var(--s-card)]" : "text-[var(--s-ink)]"
                      }`}
                    >
                      {service.name}
                    </h3>

                    <div className="mt-4 flex items-baseline gap-2">
                      <span
                        className={`font-serif text-4xl font-medium ${
                          isFeatured
                            ? "text-[var(--s-card)]"
                            : "text-[var(--s-ink)]"
                        }`}
                      >
                        ₹{service.price.toLocaleString("en-IN")}
                      </span>
                      <span
                        className={`text-xs ${
                          isFeatured ? "text-[#b8ae9e]" : "text-[var(--s-mute)]"
                        }`}
                      >
                        · {service.cadence}
                      </span>
                    </div>

                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        isFeatured ? "text-[#e4dccb]" : "text-[var(--s-ink2)]"
                      }`}
                    >
                      {service.summary}
                    </p>

                    {/* Divider */}
                    <div
                      className={`my-6 border-t ${
                        isFeatured ? "border-white/15" : "border-[var(--s-line)]"
                      }`}
                    />

                    {/* Included Protocol Steps */}
                    <ul className="space-y-3">
                      {service.included.map((step) => (
                        <li
                          key={step}
                          className={`flex items-start gap-2.5 text-sm ${
                            isFeatured
                              ? "text-[#f0e8d7]/90"
                              : "text-[var(--s-ink2)]"
                          }`}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                            className={`mt-0.5 shrink-0 ${
                              isFeatured
                                ? "text-[var(--s-gold-on-dark)]"
                                : "text-[var(--s-gold)]"
                            }`}
                          >
                            <path
                              d="M3.5 8.5L6.5 11.5L12.5 4.5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card CTA */}
                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => onToggleService(service.id)}
                      className={`w-full rounded-sm border py-3 text-xs font-medium tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                        isSelected
                          ? "border-[var(--s-gold)] bg-[var(--s-gold)] text-[var(--s-card)]"
                          : isFeatured
                            ? "border-[var(--s-card)] bg-[var(--s-card)] text-[var(--s-ink)] hover:border-[var(--s-gold-on-dark)] hover:bg-[var(--s-gold-on-dark)]"
                            : "border-[var(--s-ink)] bg-transparent text-[var(--s-ink)] hover:bg-[var(--s-ink)] hover:text-[var(--s-card)]"
                      }`}
                    >
                      {isSelected ? "Added to Visit ✓" : "+ Add to Visit"}
                    </button>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Planned Visit Estimator Bar */}
        <div
          className={`mt-10 rounded-sm border transition-all ${
            selectedServices.length > 0
              ? "border-[var(--s-gold)] bg-[var(--s-card)] p-5 sm:p-6 shadow-xs"
              : "border-[var(--s-line)] bg-[var(--s-card)]/60 p-5"
          }`}
        >
          {selectedServices.length > 0 ? (
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-[var(--s-gold)] uppercase">
                  Your Planned Visit ({selectedServices.length}{" "}
                  {selectedServices.length === 1 ? "Treatment" : "Treatments"})
                </p>
                <p className="mt-1 text-sm text-[var(--s-ink)]">
                  {selectedServices.map((s) => s.name).join(" · ")}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <span className="block text-[11px] tracking-[0.12em] text-[var(--s-mute)] uppercase">
                    Est. Time
                  </span>
                  <span className="font-serif text-xl text-[var(--s-ink)]">
                    {formatDuration(totalMinutes)}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] tracking-[0.12em] text-[var(--s-mute)] uppercase">
                    Est. Total
                  </span>
                  <span className="font-serif text-xl font-medium text-[var(--s-ink)]">
                    ₹{totalPrice.toLocaleString("en-IN")}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onReserveSelected}
                  className="rounded-sm bg-[var(--s-ink)] px-5 py-3 text-xs font-medium tracking-[0.1em] text-[var(--s-card)] uppercase transition-colors hover:bg-[var(--s-gold)] cursor-pointer"
                >
                  Reserve This Visit →
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <p className="text-sm text-[var(--s-ink2)]">
                <span className="font-medium text-[var(--s-ink)]">
                  Visit Estimator:
                </span>{" "}
                Select any treatment tier above to preview combined duration and
                pricing.
              </p>
              <span className="text-xs text-[var(--s-mute)]">
                Pay at the salon following your service
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

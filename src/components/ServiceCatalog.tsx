"use client";

import { useState } from "react";
import {
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategory,
  type ServiceItem,
} from "@/data/salon";

interface ServiceCatalogProps {
  selectedIds: string[];
  onToggleService: (id: string) => void;
  onReserveSelected: () => void;
}

function formatDuration(minutes: number): string {
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hrs === 0) return `${mins} min`;
  if (mins === 0) return `${hrs} hr`;
  return `${hrs} hr ${mins} min`;
}

export function ServiceCatalog({
  selectedIds,
  onToggleService,
  onReserveSelected,
}: ServiceCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | ServiceCategory>(
    "All"
  );
  const [expandedId, setExpandedId] = useState<string | null>(
    "architectural-cut"
  );

  const filteredServices =
    activeCategory === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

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
      className="border-y border-[var(--s-line)] bg-[var(--s-card)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--s-line)] pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-[var(--s-gold)] uppercase">
              Service Menu & Visit Estimator
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--s-ink)] sm:text-5xl">
              Curated treatments,{" "}
              <span className="italic text-[var(--s-ink2)]">
                priced with clarity.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--s-ink2)]">
            Select any treatment to inspect its diagnostic protocol, or add
            multiple services to calculate your visit duration and estimate
            before requesting an appointment.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="mt-8 flex flex-wrap gap-2"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-sm border px-4 py-2 text-xs font-medium tracking-[0.08em] uppercase transition-all cursor-pointer ${
                  isActive
                    ? "border-[var(--s-ink)] bg-[var(--s-ink)] text-[var(--s-card)]"
                    : "border-[var(--s-line)] bg-transparent text-[var(--s-ink2)] hover:border-[var(--s-ink)] hover:text-[var(--s-ink)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Service Ledger */}
        <div className="mt-8 divide-y divide-[var(--s-line)] border-t border-b border-[var(--s-line)]">
          {filteredServices.map((service) => {
            const isExpanded = expandedId === service.id;
            const isSelected = selectedIds.includes(service.id);

            return (
              <div
                key={service.id}
                className={`transition-colors ${
                  isSelected ? "bg-[#f0e8d7]/45" : "hover:bg-[#f0e8d7]/25"
                }`}
              >
                <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-3">
                  {/* Left: Title & Summary */}
                  <div className="flex-1 pr-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : service.id)
                        }
                        aria-expanded={isExpanded}
                        className="text-left font-serif text-2xl font-medium text-[var(--s-ink)] transition-colors hover:text-[var(--s-gold)] cursor-pointer"
                      >
                        {service.name}
                      </button>
                      <span className="text-[11px] font-medium tracking-[0.12em] text-[var(--s-mute)] uppercase">
                        {service.category}
                      </span>
                    </div>
                    <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--s-ink2)]">
                      {service.summary}
                    </p>
                  </div>

                  {/* Right: Meta + Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
                    <div className="text-left sm:text-right">
                      <div className="font-serif text-2xl font-medium text-[var(--s-ink)]">
                        ₹{service.price.toLocaleString("en-IN")}
                      </div>
                      <div className="text-xs text-[var(--s-mute)]">
                        {formatDuration(service.durationMinutes)}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : service.id)
                        }
                        aria-expanded={isExpanded}
                        className="rounded-sm border border-[var(--s-line)] px-3 py-2 text-xs font-medium text-[var(--s-ink2)] transition-colors hover:border-[var(--s-ink)] hover:text-[var(--s-ink)] cursor-pointer"
                      >
                        {isExpanded ? "Hide Brief" : "Protocol"}
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleService(service.id)}
                        className={`min-w-[116px] rounded-sm border px-3.5 py-2 text-xs font-medium tracking-[0.06em] uppercase transition-all cursor-pointer ${
                          isSelected
                            ? "border-[var(--s-gold)] bg-[var(--s-gold)] text-[var(--s-card)]"
                            : "border-[var(--s-ink)] bg-transparent text-[var(--s-ink)] hover:bg-[var(--s-ink)] hover:text-[var(--s-card)]"
                        }`}
                      >
                        {isSelected ? "Selected ✓" : "+ Add to Visit"}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expanded Protocol Brief */}
                {isExpanded && (
                  <div className="animate-fade-slide border-t border-[var(--s-line)] bg-[#f0e8d7]/35 px-4 py-5 sm:px-6">
                    <div className="grid gap-6 md:grid-cols-3">
                      <div className="md:col-span-2">
                        <h4 className="text-[11px] font-semibold tracking-[0.16em] text-[var(--s-gold)] uppercase">
                          What Your Appointment Includes
                        </h4>
                        <ul className="mt-2.5 space-y-1.5">
                          {service.included.map((step) => (
                            <li
                              key={step}
                              className="flex items-start gap-2.5 text-sm text-[var(--s-ink2)]"
                            >
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--s-gold)]" />
                              <span>{step}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex flex-col justify-between border-t border-[var(--s-line)] pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6">
                        <div>
                          <h4 className="text-[11px] font-semibold tracking-[0.16em] text-[var(--s-mute)] uppercase">
                            Recommended Cadence
                          </h4>
                          <p className="mt-1.5 font-serif text-lg text-[var(--s-ink)]">
                            {service.cadence}
                          </p>
                        </div>
                        <p className="mt-3 text-xs text-[var(--s-mute)]">
                          All treatments include a thorough consultation prior
                          to any formulation or cutting.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Interactive Visit Estimator Bar */}
        <div
          className={`mt-8 rounded-sm border transition-all ${
            selectedServices.length > 0
              ? "border-[var(--s-gold)] bg-[#f0e8d7] p-5 sm:p-6"
              : "border-[var(--s-line)] bg-[#f0e8d7]/40 p-5"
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
                Select one or more treatments above to preview combined time and
                pricing.
              </p>
              <span className="text-xs text-[var(--s-mute)]">
                Pay at the studio following your service
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

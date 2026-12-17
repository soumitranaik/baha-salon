"use client";

import { useState } from "react";
import { STUDIO_SPACES } from "@/data/salon";

const PILLARS = [
  {
    number: "01",
    title: "Inclusive Unisex Care",
    body: "Thoughtful hair, skin, and beauty services for men, women, and families—delivered under one welcoming roof in Nandini Layout.",
  },
  {
    number: "02",
    title: "Certified Craftsmanship",
    body: "Our stylists and therapists pair years of chair experience with trusted formulations like L'Oréal INOA, Majirel, and formaldehyde-free smoothers.",
  },
  {
    number: "03",
    title: "Honest & Unhurried",
    body: "Clear consultation advice, transparent pricing before we begin, and a clean, relaxed environment where every appointment feels personal.",
  },
];

export function StudioSpaces() {
  const [activeSpaceId, setActiveSpaceId] = useState(STUDIO_SPACES[0].id);
  const activeSpace =
    STUDIO_SPACES.find((space) => space.id === activeSpaceId) ??
    STUDIO_SPACES[0];

  return (
    <section id="philosophy" className="border-t border-[var(--s-line)] bg-[#040406] py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left: Philosophy Pillars */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[var(--s-gold)] uppercase">
              About Us
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--s-ink)]">
              Crafted care for{" "}
              <span className="italic text-[var(--s-ink2)]">
                every guest.
              </span>
            </h2>

            <div className="mt-10 divide-y divide-[var(--s-line)] border-t border-b border-[var(--s-line)]">
              {PILLARS.map((pillar) => (
                <div key={pillar.number} className="py-5">
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-lg text-[var(--s-gold)]">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-[var(--s-ink)]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--s-ink2)]">
                        {pillar.body}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Interactive Studio Space Switcher */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[var(--s-line)] bg-[var(--s-card)] p-4 sm:p-6">
              {/* Space Tabs */}
              <div
                role="tablist"
                aria-label="About BAHA Unisex Salon"
                className="flex flex-wrap gap-2 border-b border-[var(--s-line)] pb-4"
              >
                {STUDIO_SPACES.map((space) => {
                  const isActive = space.id === activeSpace.id;
                  return (
                    <button
                      key={space.id}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setActiveSpaceId(space.id)}
                      className={`rounded-sm px-3.5 py-2 text-xs font-medium tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[var(--s-gold)] font-semibold text-[#09090b]"
                          : "text-[var(--s-ink2)] hover:bg-white/5 hover:text-[var(--s-ink)]"
                      }`}
                    >
                      {space.tabLabel}
                    </button>
                  );
                })}
              </div>

              {/* Active Space Visual */}
              <div key={activeSpace.id} className="animate-fade-slide mt-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#09090b]">
                  <img
                    src={activeSpace.image}
                    alt={activeSpace.alt}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="max-w-md">
                    <h3 className="font-serif text-2xl font-medium text-[var(--s-ink)]">
                      {activeSpace.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--s-ink2)]">
                      {activeSpace.description}
                    </p>
                  </div>
                  <ul className="space-y-1.5 border-t border-[var(--s-line)] pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5">
                    {activeSpace.details.map((detail) => (
                      <li
                        key={detail}
                        className="text-xs font-medium text-[var(--s-mute)]"
                      >
                        — {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

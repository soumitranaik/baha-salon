"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  src: string;
  alt: string;
  aspectClass: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Private Treatment & Steamer Suite",
    category: "Skin & Scalp",
    src: "/images/gallery/gallery-1.jpg",
    alt: "Arched mirror treatment chair with facial steamer at BAHA Unisex Salon",
    aspectClass: "aspect-[3/4]",
  },
  {
    id: "g2",
    title: "L'Oréal INOA & Majirel Colour Bar",
    category: "Colour Studio",
    src: "/images/gallery/gallery-2.jpg",
    alt: "Professional ammonia-free hair colour and care formulations shelf",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "g3",
    title: "Client Waiting Lounge",
    category: "Hospitality",
    src: "/images/gallery/gallery-3.jpg",
    alt: "Comfortable upholstered lounge seating in the salon reception area",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "g4",
    title: "Main Styling Floor",
    category: "Hair Design",
    src: "/images/gallery/gallery-4.jpg",
    alt: "Spacious styling stations with arched mirrors and salon trolleys",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "g5",
    title: "Precision Grooming Instruments",
    category: "Men's Grooming",
    src: "/images/gallery/gallery-5.jpg",
    alt: "Precision cordless clippers and detail trimmers at the grooming station",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "g6",
    title: "Wash & Pedicure Sanctuary",
    category: "Restorative Care",
    src: "/images/gallery/gallery-6.jpg",
    alt: "Reclining wash basin and pedicure chairs in a quiet corner",
    aspectClass: "aspect-[4/3]",
  },
  {
    id: "g7",
    title: "Calm Studio Details",
    category: "Atmosphere",
    src: "/images/gallery/gallery-7.jpg",
    alt: "Serene decorative accents inside BAHA Unisex Salon",
    aspectClass: "aspect-[5/4]",
  },
  {
    id: "g8",
    title: "Reception & Welcome Desk",
    category: "Front of House",
    src: "/images/gallery/gallery-8.jpg",
    alt: "Warm wooden slatted reception desk and arched feature wall",
    aspectClass: "aspect-[3/4]",
  },
];

export function MasonryBentoGallery() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="gallery"
      className="border-t border-[var(--s-line)] bg-[var(--s-card)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--s-line)] pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-[var(--s-gold)] uppercase">
              Inside BAHA Unisex Salon
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--s-ink)] sm:text-5xl">
              A look around{" "}
              <span className="italic text-[var(--s-ink2)]">the studio.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--s-ink2)]">
            Clean, sunlit stations, dedicated skin and wash suites, and
            professional-grade colour formulations in Nandini Layout.
          </p>
        </div>

        {/* 4-Column Masonry Bento Grid */}
        <div className="mt-12 columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-4">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.35,
                delay: prefersReducedMotion ? 0 : (idx % 4) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative break-inside-avoid overflow-hidden rounded-sm border border-[var(--s-line)] bg-[var(--s-ground)] p-1.5 shadow-xs"
            >
              <div
                className={`relative w-full overflow-hidden rounded-xs bg-[#e6dbc5] ${item.aspectClass}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {/* Hover Espresso Overlay + Caption */}
                <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#16150f]/85 via-[#16150f]/30 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="text-[10px] font-medium tracking-[0.18em] text-[var(--s-gold-on-dark)] uppercase">
                    {item.category}
                  </span>
                  <figcaption className="mt-1 font-serif text-lg leading-snug text-[var(--s-card)]">
                    {item.title}
                  </figcaption>
                </div>
              </div>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

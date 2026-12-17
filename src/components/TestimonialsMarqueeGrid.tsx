"use client";

import React from "react";

interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  initials: string;
  service: string;
}

const ROW_ONE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    quote:
      "Had a wonderful experience at the salon! I got a facial, waxing, and skincare service, and everything was done with so much care and attention to detail. A special thanks to Ms. Shyamala and Ms. Nithya for their professionalism, patience, and warm service.",
    author: "Sushmitha G",
    initials: "SG",
    service: "5.0 ★ · Facial & Skincare · Google Review",
  },
  {
    id: "t2",
    quote:
      "Had a great experience! Mohit did an amazing job with both the haircut and beard styling. His attention to detail, skills, and professionalism were excellent. Really happy with the overall look and service.",
    author: "SA Creations",
    initials: "SA",
    service: "5.0 ★ · Haircut & Beard Styling · Google Review",
  },
  {
    id: "t3",
    quote:
      "One of the best salon experiences I've had. Excellent haircut, professional approach, and great attention to detail. The staff are friendly and understand customer preferences very well. The place is hygienic and well-maintained.",
    author: "Chethan Naik",
    initials: "CN",
    service: "5.0 ★ · Precision Haircut · Google Review",
  },
  {
    id: "t4",
    quote:
      "I was nervous about cutting my long hair. Thankfully, the stylist understood my concern and kept the length. The layers turned out really pretty.",
    author: "Veenasubash",
    initials: "VS",
    service: "5.0 ★ · Layered Haircut · Google Review",
  },
];

const ROW_TWO_TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t5",
    quote:
      "I went for hair colouring and hair spa, and honestly came with a lot of fear because I wasn't sure how the colour would turn out. After seeing the final result, I was so happy! The colour looks gorgeous and the hair spa made my hair feel so nice.",
    author: "Thanuja Buddu",
    initials: "TB",
    service: "5.0 ★ · Hair Colouring & Spa · Google Review",
  },
  {
    id: "t6",
    quote:
      "Had a facial—very nice and relaxing, very nice ambience, and well-behaved, experienced staff. All the services are very affordable and totally worth it. I will definitely visit for my next sitting.",
    author: "Nikhita Roka",
    initials: "NR",
    service: "5.0 ★ · Facial & Ambience · Google Review",
  },
  {
    id: "t7",
    quote:
      "Visited BAHA for the first time and had a head massage—it was really relaxing. The salon was well maintained, the staff were welcoming, and I was very happy with the service.",
    author: "Nagaraju Yadav",
    initials: "NY",
    service: "5.0 ★ · Head Massage · Google Review",
  },
  {
    id: "t8",
    quote:
      "The atmosphere was relaxing, energetic, and welcoming, and the salon was exceptionally clean and well-maintained. The staff were friendly, professional, and attentive throughout my visit. Everything was handled with great care.",
    author: "Anish Bandi",
    initials: "AB",
    service: "5.0 ★ · Full Salon Experience · Google Review",
  },
];

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <figure className="flex w-[340px] shrink-0 flex-col justify-between rounded-sm border border-[var(--s-line)] bg-[var(--s-card)] p-6 transition-colors hover:border-[var(--s-gold)]/60 sm:w-[390px]">
      <blockquote className="text-sm leading-relaxed text-[var(--s-ink)]/90">
        &ldquo;{item.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-[var(--s-line)] pt-4">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[var(--s-line-strong)] bg-[#09090b] font-serif text-xs font-medium text-[var(--s-gold)]">
          {item.initials}
        </span>
        <div className="min-w-0">
          <div className="truncate text-xs font-medium tracking-[0.08em] text-[var(--s-ink)] uppercase">
            {item.author}
          </div>
          <div className="truncate text-[11px] text-[var(--s-ink2)]">
            {item.service}
          </div>
        </div>
      </figcaption>
    </figure>
  );
}

export function TestimonialsMarqueeGrid() {
  return (
    <section
      id="testimonials"
      className="overflow-hidden border-t border-[var(--s-line)] bg-[#040406] py-20 text-[var(--s-ink)] lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--s-line)] pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.22em] text-[var(--s-gold)] uppercase">
              Client Reflections
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--s-ink)] sm:text-5xl">
              Words from{" "}
              <span className="italic text-[var(--s-ink2)]">the chair.</span>
            </h2>
          </div>
          <div className="text-left md:text-right">
            <div className="font-serif text-2xl font-medium text-[var(--s-ink)]">
              5.0 / 5 Google Rating
            </div>
            <p className="mt-1 text-xs text-[var(--s-ink2)]">
              Hover any row to pause · Based on 101 Google reviews
            </p>
          </div>
        </div>
      </div>

      {/* Dual Marquee Grid with Edge Fade */}
      <div className="relative mt-12 space-y-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {/* Row 1 — Scrolls Left */}
        <div className="group flex overflow-hidden">
          <div className="animate-marquee-left flex gap-6 pr-6 group-hover:[animation-play-state:paused]">
            {[...ROW_ONE_TESTIMONIALS, ...ROW_ONE_TESTIMONIALS].map(
              (item, idx) => (
                <TestimonialCard key={`${item.id}-${idx}`} item={item} />
              )
            )}
          </div>
        </div>

        {/* Row 2 — Scrolls Right */}
        <div className="group flex overflow-hidden">
          <div className="animate-marquee-right flex gap-6 pr-6 group-hover:[animation-play-state:paused]">
            {[...ROW_TWO_TESTIMONIALS, ...ROW_TWO_TESTIMONIALS].map(
              (item, idx) => (
                <TestimonialCard key={`${item.id}-${idx}`} item={item} />
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

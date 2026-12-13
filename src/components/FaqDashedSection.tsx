"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const SALON_FAQS: FaqItem[] = [
  {
    id: "walk-ins",
    question: "Do I need a prior appointment, or do you accept walk-ins?",
    answer:
      "Walk-ins are welcome daily between 09:00 AM and 08:00 PM for haircuts, threading, and express grooming. For hair colouring, Nanoplastia, keratin smoothing, or bridal consultations, we recommend booking in advance so a senior specialist is reserved exclusively for your session.",
  },
  {
    id: "location",
    question: "Where is BAHA Unisex Salon located in Nandini Layout?",
    answer:
      "We are situated on the 2nd Floor of Hotel Prashanth Building, No. 8, Saraswathipuram Main Road, Javgal Siddeshwara Nagar (JS Nagar), Nandini Layout, Bengaluru 560096. You can open direct Google Maps navigation from the Visit section below.",
  },
  {
    id: "permanent-treatments",
    question: "How should I choose between Nanoplastia, Keratin, and Cysteine?",
    answer:
      "Every smoothing or repair appointment begins with a 10-minute strand porosity and scalp check. Nanoplastia is ideal for deep frizz reduction and long-lasting sleekness without formaldehyde, while Cysteine and Keratin offer softer volume retention depending on your curl pattern and colour history.",
  },
  {
    id: "payment",
    question: "Do I pay online when requesting an appointment?",
    answer:
      "No advance payment or deposit is required to reserve a slot. Transparent pricing is shared upfront during your consultation, and all payments are settled at the salon reception following your service.",
  },
  {
    id: "unisex-bridal",
    question: "Are services available for both men and women, including bridal?",
    answer:
      "Yes. BAHA Unisex Salon provides full hair, scalp, skin, and grooming services for men, women, and children—as well as private pre-bridal skin prep, party makeup, and special-occasion styling.",
  },
];

export function FaqDashedSection() {
  const [openId, setOpenId] = useState<string | null>(SALON_FAQS[0].id);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="faqs"
      className="border-t border-dashed border-[var(--s-line-strong)] bg-[var(--s-ground)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        {/* Header framed with dashed rules */}
        <div className="border-b border-dashed border-[var(--s-line-strong)] pb-10 text-center">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[var(--s-gold)] uppercase">
            Frequently Asked Questions
          </p>
          <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--s-ink)] sm:text-5xl">
            Clarity before{" "}
            <span className="italic text-[var(--s-ink2)]">your visit.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--s-ink2)]">
            Answers to common questions about appointments, hair treatments,
            pricing, and visiting BAHA Unisex Salon in Nandini Layout.
          </p>
        </div>

        {/* Dashed-Line Accordion Container */}
        <div className="border-x border-dashed border-[var(--s-line-strong)] bg-[var(--s-card)]/55">
          {SALON_FAQS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`border-b border-dashed border-[var(--s-line-strong)] transition-colors ${
                  isOpen ? "bg-[var(--s-card)]" : "hover:bg-[var(--s-card)]/70"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left cursor-pointer sm:px-8"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-sm text-[var(--s-gold)]">
                      0{idx + 1}
                    </span>
                    <span className="font-serif text-xl font-medium text-[var(--s-ink)] sm:text-2xl">
                      {item.question}
                    </span>
                  </div>

                  {/* Animated + / - indicator */}
                  <span
                    aria-hidden="true"
                    className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-dashed border-[var(--s-line-strong)] text-[var(--s-ink)]"
                  >
                    <span className="h-px w-3 bg-current" />
                    <span
                      className={`absolute h-3 w-px bg-current transition-transform duration-200 ${
                        isOpen ? "scale-y-0" : "scale-y-100"
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: "auto", opacity: 1 }
                      }
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-dashed border-[var(--s-line)] px-6 pt-4 pb-6 sm:px-8 sm:pl-16">
                        <p className="max-w-3xl text-sm leading-relaxed text-[var(--s-ink2)]">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

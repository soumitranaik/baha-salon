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

interface FaqDashedSectionProps {
  theme?: "light" | "dark";
}

export function FaqDashedSection({ theme = "light" }: FaqDashedSectionProps) {
  const [openId, setOpenId] = useState<string | null>(SALON_FAQS[0].id);
  const prefersReducedMotion = useReducedMotion();
  const isDark = theme === "dark";

  return (
    <section
      id="faqs"
      className={
        isDark
          ? "border-t border-dashed border-[var(--s-gold)]/30 bg-gradient-to-b from-[#241c0b] via-[#1a1408] to-[#110d05] py-20 text-[var(--s-ink)] lg:py-28"
          : "border-t border-dashed border-[#111114]/20 bg-[#f6f6f7] py-20 text-[#111114] lg:py-28"
      }
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        {/* Header framed with dashed rules */}
        <div
          className={
            isDark
              ? "border-b border-dashed border-[var(--s-gold)]/25 pb-10 text-center"
              : "border-b border-dashed border-[#111114]/20 pb-10 text-center"
          }
        >
          <p
            className={
              isDark
                ? "text-[11px] font-semibold tracking-[0.22em] text-[var(--s-gold)] uppercase"
                : "text-[11px] font-semibold tracking-[0.22em] text-[#9a7b1c] uppercase"
            }
          >
            Frequently Asked Questions
          </p>
          <h2
            className={
              isDark
                ? "mt-3 font-serif text-4xl font-normal tracking-tight text-[var(--s-ink)] sm:text-5xl"
                : "mt-3 font-serif text-4xl font-normal tracking-tight text-[#111114] sm:text-5xl"
            }
          >
            Clarity before{" "}
            <span
              className={
                isDark ? "italic text-[var(--s-ink2)]" : "italic text-[#52525b]"
              }
            >
              your visit.
            </span>
          </h2>
          <p
            className={
              isDark
                ? "mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--s-ink2)]"
                : "mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#52525b]"
            }
          >
            Answers to common questions about appointments, hair treatments,
            pricing, and visiting BAHA Unisex Salon in Nandini Layout.
          </p>
        </div>

        {/* Dashed-Line Accordion Container */}
        <div
          className={
            isDark
              ? "border-x border-dashed border-[var(--s-gold)]/30 bg-[#120e06]/65"
              : "border-x border-dashed border-[#111114]/20 bg-white/60"
          }
        >
          {SALON_FAQS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={
                  isDark
                    ? `border-b border-dashed border-[var(--s-gold)]/25 transition-colors ${
                        isOpen ? "bg-[#1a1409]/95" : "hover:bg-[#1a1409]/70"
                      }`
                    : `border-b border-dashed border-[#111114]/20 transition-colors ${
                        isOpen ? "bg-white" : "hover:bg-white/80"
                      }`
                }
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left cursor-pointer sm:px-8"
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={
                        isDark
                          ? "font-serif text-sm font-medium text-[var(--s-gold)]"
                          : "font-serif text-sm font-medium text-[#9a7b1c]"
                      }
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={
                        isDark
                          ? "font-serif text-xl font-medium text-[var(--s-ink)] sm:text-2xl"
                          : "font-serif text-xl font-medium text-[#111114] sm:text-2xl"
                      }
                    >
                      {item.question}
                    </span>
                  </div>

                  {/* Animated + / - indicator */}
                  <span
                    aria-hidden="true"
                    className={
                      isDark
                        ? "relative flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-dashed border-[var(--s-gold)]/40 text-[var(--s-gold)]"
                        : "relative flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-dashed border-[#111114]/30 text-[#111114]"
                    }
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
                      <div
                        className={
                          isDark
                            ? "border-t border-dashed border-[var(--s-gold)]/15 px-6 pt-4 pb-6 sm:px-8 sm:pl-16"
                            : "border-t border-dashed border-[#111114]/15 px-6 pt-4 pb-6 sm:px-8 sm:pl-16"
                        }
                      >
                        <p
                          className={
                            isDark
                              ? "max-w-3xl text-sm leading-relaxed text-[var(--s-ink2)]"
                              : "max-w-3xl text-sm leading-relaxed text-[#52525b]"
                          }
                        >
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

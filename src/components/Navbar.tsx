"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface NavbarProps {
  selectedCount: number;
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: "Services", href: "#women-services" },
  { label: "About Us", href: "#philosophy" },
  // { label: "Specialists", href: "#specialists" },
  { label: "FAQs", href: "#faqs" },
  { label: "Visit", href: "#visit" },
];

export function Navbar({ selectedCount, onOpenBooking }: NavbarProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <header className="sticky top-4 z-40 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        {/* Floating Pill Navbar */}
        <div className="relative flex items-center justify-between rounded-full border border-[var(--s-line-strong)] bg-[#111114]/90 px-4 py-2.5 shadow-lg shadow-black/40 backdrop-blur-md sm:px-6">
          {/* Brand Logo */}
          <a
            href="/home"
            className="inline-flex items-center px-1 py-0.5 transition-opacity hover:opacity-90 focus:outline-none"
          >
            <Image
              src="/images/baha-logo.png?v=2"
              alt="BAHA Unisex Salon"
              width={160}
              height={48}
              preload
              className="h-8 w-auto object-contain sm:h-9"
            />
          </a>

          {/* Desktop Links with Sliding Hover Pill */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredIndex(null)}
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHoveredIndex(idx)}
                className="relative px-3.5 py-2 text-xs font-medium tracking-[0.08em] text-[var(--s-ink2)] uppercase transition-colors hover:text-[var(--s-ink)]"
              >
                <AnimatePresence>
                  {hoveredIndex === idx && (
                    <motion.span
                      layoutId="navbar-hover-pill"
                      initial={
                        prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }
                      }
                      animate={{
                        opacity: 1,
                        transition: { duration: prefersReducedMotion ? 0 : 0.15 },
                      }}
                      exit={{
                        opacity: 0,
                        transition: {
                          duration: prefersReducedMotion ? 0 : 0.15,
                          delay: prefersReducedMotion ? 0 : 0.05,
                        },
                      }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 30 }
                      }
                      className="absolute inset-0 rounded-full bg-[var(--s-gold)]/15"
                    />
                  )}
                </AnimatePresence>
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenBooking}
              className="group/modal-btn relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[var(--s-gold)] bg-[var(--s-gold)] px-4 py-2 text-xs font-semibold tracking-[0.1em] text-[#09090b] uppercase transition-colors hover:border-[var(--s-gold-soft)] hover:bg-[var(--s-gold-soft)] cursor-pointer sm:px-5"
            >
              <span className="inline-flex items-center gap-2 transition duration-500 group-hover/modal-btn:translate-x-[200%]">
                <span>Book Visit</span>
                {selectedCount > 0 && (
                  <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#09090b] px-1 text-[10px] font-semibold text-[var(--s-gold)]">
                    {selectedCount}
                  </span>
                )}
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-0 z-20 flex -translate-x-full items-center justify-center transition duration-500 group-hover/modal-btn:translate-x-0"
              >
                <svg
                  width="15"
                  height="15"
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

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--s-line)] text-[var(--s-ink)] md:hidden cursor-pointer"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                {mobileOpen ? (
                  <path d="M3 3L13 13M13 3L3 13" />
                ) : (
                  <path d="M2 4.5H14M2 8H14M2 11.5H14" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: -6 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -6 }
              }
              transition={{ duration: 0.18 }}
              className="mt-2 rounded-2xl border border-[var(--s-line-strong)] bg-[var(--s-card)]/95 px-6 py-4 shadow-md backdrop-blur-md md:hidden"
            >
              <nav className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-medium tracking-[0.06em] text-[var(--s-ink)] uppercase transition-colors hover:bg-[var(--s-ground)]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

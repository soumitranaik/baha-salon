"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";

interface InteriorSlide {
  kind: "interior";
  id: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  image: string;
  alt: string;
  panX: number;
  panY: number;
}

interface EditorialSlide {
  kind: "editorial";
  id: string;
  modelImage: string;
  modelAlt: string;
  modelContainerClass?: string;
  leftLine1: string;
  leftHighlight: string;
  leftLine3: string;
  rightLines: [string, string, string];
  rightCtaLabel: string;
  rightCtaHref: string;
}

type HeroSlide = EditorialSlide | InteriorSlide;

const SLIDES: HeroSlide[] = [
  {
    kind: "editorial",
    id: "slide-coiffeur-men",
    modelImage: "/images/salon/hero-man.png",
    modelAlt: "Editorial men's grooming model at BAHA Unisex Salon",
    leftLine1: "PRECISION",
    leftHighlight: "GROOMING",
    leftLine3: "AND BARBERING",
    rightLines: ["TAILORED CUTS", "BEARD STYLING", "SCALP CARE"],
    rightCtaLabel: "Men's Grooming",
    rightCtaHref: "#visit",
  },
  {
    kind: "editorial",
    id: "slide-coiffeur-women",
    modelImage: "/images/salon/hero-model.png?v=10",
    modelAlt: "Editorial women's hair styling model at BAHA Unisex Salon",
    modelContainerClass: "w-[250px] sm:w-[310px] lg:w-[360px]",
    leftLine1: "FIND OUT OUR",
    leftHighlight: "SERVICES",
    leftLine3: "AND TREATMENTS",
    rightLines: ["VISIT OUR", "NANDINI LAYOUT", "SALON"],
    rightCtaLabel: "Salon Openings",
    rightCtaHref: "#visit",
  },
  {
    kind: "editorial",
    id: "slide-coiffeur-blonde",
    modelImage: "/images/salon/hero-lady-blonde.png",
    modelAlt: "Editorial blonde colour and smoothing model at BAHA Unisex Salon",
    modelContainerClass: "w-[250px] sm:w-[310px] lg:w-[360px]",
    leftLine1: "SIGNATURE",
    leftHighlight: "COLOUR",
    leftLine3: "AND SMOOTHING",
    rightLines: ["WOMEN'S BEAUTY", "BALAYAGE", "NANOPLASTIA"],
    rightCtaLabel: "Women's Beauty",
    rightCtaHref: "#visit",
  },
];

const SLIDE_DURATION_MS = 7000;

interface CoiffeurHeroSliderProps {
  onBookVisit: () => void;
}

export function CoiffeurHeroSlider({ onBookVisit }: CoiffeurHeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Subtle multi-depth mouse parallax for Slide 1 (Slider Revolution feel)
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothX = useSpring(rawMouseX, { stiffness: 90, damping: 24 });
  const smoothY = useSpring(rawMouseY, { stiffness: 90, damping: 24 });

  const wordX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const wordY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const modelX = useTransform(smoothX, [-1, 1], [-18, 18]);
  const modelY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const calloutX = useTransform(smoothX, [-1, 1], [14, -14]);
  const calloutY = useTransform(smoothY, [-1, 1], [8, -8]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [activeIndex, prefersReducedMotion]);

  const activeSlide = SLIDES[activeIndex];

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawMouseX.set(nx);
    rawMouseY.set(ny);
  }

  function handleMouseLeave() {
    rawMouseX.set(0);
    rawMouseY.set(0);
  }

  function goPrev() {
    setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }

  function goNext() {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }

  function handleTouchStart(e: React.TouchEvent<HTMLElement>) {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  }

  function handleTouchEnd(e: React.TouchEvent<HTMLElement>) {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || e.changedTouches.length === 0) return;

    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;

    // Require an intentional horizontal swipe so vertical page scrolling isn't hijacked
    if (Math.abs(dx) < 45 || Math.abs(dx) <= Math.abs(dy) * 1.2) return;

    if (dx < 0) {
      goNext();
    } else {
      goPrev();
    }
  }

  return (
    <section
      aria-label="Featured salon showcase"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative -mt-20 flex min-h-[92vh] w-full touch-pan-y flex-col justify-between overflow-hidden bg-[#09090b] pt-24 pb-8"
    >
      {/* Background: Subtle studio radial glow for editorial slide, or Ken Burns photo for interior slides */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {activeSlide.kind === "editorial" ? (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,#1d1a14_0%,#09090b_70%)]" />
        ) : (
          <AnimatePresence mode="sync">
            <motion.div
              key={activeSlide.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.03, x: 0, y: 0 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 1,
                      scale: 1.14,
                      x: activeSlide.panX,
                      y: activeSlide.panY,
                    }
              }
              exit={{ opacity: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.35 }
                  : {
                      opacity: { duration: 0.9, ease: "easeInOut" },
                      scale: { duration: 7.5, ease: "linear" },
                      x: { duration: 7.5, ease: "linear" },
                      y: { duration: 7.5, ease: "linear" },
                    }
              }
              className="absolute inset-0"
            >
              <Image
                src={activeSlide.image}
                alt={activeSlide.alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#09090b]/92 via-[#09090b]/68 to-[#09090b]/35" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-[#09090b]/55" />
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Main Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {activeSlide.kind === "editorial" ? (
            <div
              key={activeSlide.id}
              className="relative flex min-h-[68vh] w-full flex-col items-center justify-center lg:min-h-[74vh]"
            >
              {/* Layer 1 (z-10): Giant BAHA Gold Logo behind the model */}
              <motion.div
                style={prefersReducedMotion ? undefined : { x: wordX, y: wordY }}
                className="pointer-events-none relative z-10 mt-2 select-none sm:mt-0 lg:-mt-48"
              >
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -48, scale: 0.92 }
                  }
                  animate={{ opacity: 0.92, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -24 }
                  }
                  transition={{
                    duration: 0.75,
                    delay: 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Image
                    src="/images/baha-logo.png?v=2"
                    alt="BAHA Unisex Salon"
                    width={540}
                    height={240}
                    preload
                    className="mx-auto h-auto w-[300px] object-contain sm:w-[440px] lg:w-[540px]"
                  />
                </motion.div>
              </motion.div>

              {/* Layer 2: Center Model Cutout (on mobile: stacked above text at z-30; on lg+: absolute bottom-center at z-20) */}
              <motion.div
                style={
                  prefersReducedMotion ? undefined : { x: modelX, y: modelY }
                }
                className={`pointer-events-none relative z-30 -mt-14 mx-auto lg:absolute lg:bottom-0 lg:left-1/2 lg:z-20 lg:mt-0 lg:-translate-x-1/2 ${
                  activeSlide.modelContainerClass ??
                  "w-[260px] sm:w-[320px] lg:w-[440px]"
                }`}
              >
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 75, scale: 0.96 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 40 }
                  }
                  transition={{
                    duration: 0.9,
                    delay: 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative h-[320px] sm:h-[380px] lg:h-auto"
                >
                  <Image
                    src={activeSlide.modelImage}
                    alt={activeSlide.modelAlt}
                    width={500}
                    height={650}
                    preload
                    className="h-full w-full object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_68%,transparent_98%)] lg:h-auto"
                  />
                </motion.div>
              </motion.div>

              {/* Layer 3: Left Callout + Book Visit Button (slides from left) */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { x: calloutX, y: calloutY }
                }
                className="relative z-20 mt-4 self-start lg:absolute lg:top-1/2 lg:left-0 lg:z-30 lg:mt-0 lg:-translate-y-1/4"
              >
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: -75 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: -40 }
                  }
                  transition={{
                    duration: 0.65,
                    delay: 0.32,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="leading-[1.08]"
                >
                  <div className="text-lg font-semibold tracking-[0.06em] text-[#f5f2eb] uppercase sm:text-xl">
                    {activeSlide.leftLine1}
                  </div>
                  <div className="text-3xl font-bold tracking-[0.04em] text-[var(--s-gold)] uppercase sm:text-4xl">
                    {activeSlide.leftHighlight}
                  </div>
                  <div className="text-lg font-semibold tracking-[0.06em] text-[#f5f2eb] uppercase sm:text-xl">
                    {activeSlide.leftLine3}
                  </div>
                </motion.div>

                <motion.div
                  initial={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-5"
                >
                  <button
                    type="button"
                    onClick={onBookVisit}
                    className="group/modal-btn relative inline-flex items-center justify-center overflow-hidden rounded-xs bg-[var(--s-gold)] px-7 py-3 text-xs font-semibold tracking-[0.18em] text-[#09090b] uppercase transition-colors hover:bg-[var(--s-gold-soft)] cursor-pointer"
                  >
                    <span className="transition duration-500 group-hover/modal-btn:translate-x-[250%]">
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
                </motion.div>
              </motion.div>

              {/* Layer 4: Right Boxed Callout + Secondary Button (slides from right) */}
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { x: calloutX, y: calloutY }
                }
                className="relative z-20 mt-6 self-end lg:absolute lg:top-1/2 lg:right-0 lg:z-30 lg:mt-0 lg:-translate-y-1/4"
              >
                <motion.a
                  href={activeSlide.rightCtaHref}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: 75 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: 40 }
                  }
                  transition={{
                    duration: 0.75,
                    delay: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative block w-64 border border-[var(--s-gold)] bg-[#09090b]/75 p-5 backdrop-blur-xs transition-colors hover:bg-[#111114]"
                >
                  <div className="space-y-1 text-sm font-medium tracking-[0.26em] text-[#f5f2eb] uppercase">
                    {activeSlide.rightLines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 flex h-7 w-7 items-center justify-center bg-[var(--s-gold)] text-sm font-bold text-[#09090b] transition-transform duration-300 group-hover:scale-110"
                  >
                    +
                  </span>
                </motion.a>

                <motion.div
                  initial={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.58,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-3"
                >
                  <a
                    href={activeSlide.rightCtaHref}
                    className="block w-64 border border-[var(--s-gold)]/70 bg-[#09090b]/60 py-2.5 text-center text-[11px] font-medium tracking-[0.22em] text-[#f5f2eb] uppercase transition-colors hover:border-[var(--s-gold)] hover:bg-[var(--s-gold)] hover:text-[#09090b]"
                  >
                    {activeSlide.rightCtaLabel}
                  </a>
                </motion.div>
              </motion.div>
            </div>
          ) : (
            <div key={activeSlide.id} className="max-w-3xl py-12">
              <div className="flex items-center gap-3">
                <motion.span
                  initial={prefersReducedMotion ? { width: 40 } : { width: 0 }}
                  animate={{ width: 40 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { width: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="h-px bg-[var(--s-gold)]"
                />
                <motion.span
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, delay: 0.08 }}
                  className="text-[11px] font-medium tracking-[0.22em] text-[var(--s-gold)] uppercase"
                >
                  {activeSlide.eyebrow}
                </motion.span>
              </div>

              <div className="mt-6 overflow-hidden">
                <motion.h1
                  initial={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 40 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -20 }
                  }
                  transition={{
                    duration: 0.65,
                    delay: 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-serif text-5xl leading-[1.05] font-normal tracking-tight text-[#f5f2eb] sm:text-6xl lg:text-7xl"
                >
                  {activeSlide.titleLine1} <br />
                  <span className="italic text-[var(--s-gold-soft)]">
                    {activeSlide.titleLine2}
                  </span>
                </motion.h1>
              </div>

              <motion.p
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.32,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-6 max-w-xl text-base leading-relaxed text-[#d4cfc4] sm:text-lg"
              >
                {activeSlide.subtitle}
              </motion.p>

              <motion.div
                initial={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.44,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <button
                  type="button"
                  onClick={onBookVisit}
                  className="group/modal-btn relative inline-flex items-center justify-center overflow-hidden rounded-sm bg-[var(--s-gold)] px-7 py-3.5 text-xs font-semibold tracking-[0.12em] text-[#09090b] uppercase transition-colors hover:bg-[var(--s-gold-soft)] cursor-pointer"
                >
                  <span className="transition duration-500 group-hover/modal-btn:translate-x-[250%]">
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

                <a
                  href="#women-services"
                  className="rounded-sm border border-[var(--s-gold)]/45 bg-[#09090b]/50 px-7 py-3.5 text-xs font-medium tracking-[0.12em] text-[#f5f2eb] uppercase backdrop-blur-xs transition-colors hover:border-[var(--s-gold)] hover:text-[var(--s-gold)]"
                >
                  Explore Services
                </a>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Slider Controls & Progress Bar */}
      <div className="relative z-30 mx-auto w-full max-w-6xl px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-5">
          <div className="flex items-center gap-3">
            <span className="font-serif text-sm tracking-wider text-[var(--s-gold)]">
              0{activeIndex + 1} / 0{SLIDES.length}
            </span>
            <div className="flex items-center gap-2">
              {SLIDES.map((slide, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className="relative h-1 w-10 overflow-hidden rounded-full bg-white/20 cursor-pointer sm:w-14"
                  >
                    {isCurrent && (
                      <motion.span
                        key={slide.id}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: prefersReducedMotion
                            ? 0
                            : SLIDE_DURATION_MS / 1000,
                          ease: "linear",
                        }}
                        className="absolute inset-0 origin-left bg-[var(--s-gold)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--s-gold)]/40 bg-[#09090b]/60 text-[#f5f2eb] transition-colors hover:border-[var(--s-gold)] hover:bg-[var(--s-gold)] hover:text-[#09090b] cursor-pointer"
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
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--s-gold)]/40 bg-[#09090b]/60 text-[#f5f2eb] transition-colors hover:border-[var(--s-gold)] hover:bg-[var(--s-gold)] hover:text-[#09090b] cursor-pointer"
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
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

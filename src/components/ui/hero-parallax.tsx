"use client";
import React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  MotionValue,
} from "motion/react";

export const HeroParallax = ({
  products,
  onReserveClick,
}: {
  products: {
    title: string;
    link: string;
    thumbnail: string;
  }[];
  onReserveClick?: () => void;
}) => {
  const firstRow = products.slice(0, 5);
  const secondRow = products.slice(5, 10);
  const thirdRow = products.slice(10, 15);
  const ref = React.useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  const translateX = useSpring(
    useTransform(
      scrollYProgress,
      [0, 1],
      prefersReducedMotion ? [0, 0] : [0, 1000]
    ),
    springConfig
  );
  const translateXReverse = useSpring(
    useTransform(
      scrollYProgress,
      [0, 1],
      prefersReducedMotion ? [0, 0] : [0, -1000]
    ),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(
      scrollYProgress,
      [0, 0.2],
      prefersReducedMotion ? [0, 0] : [15, 0]
    ),
    springConfig
  );
  const opacity = useSpring(
    useTransform(
      scrollYProgress,
      [0, 0.2],
      prefersReducedMotion ? [1, 1] : [0.2, 1]
    ),
    springConfig
  );
  const rotateZ = useSpring(
    useTransform(
      scrollYProgress,
      [0, 0.2],
      prefersReducedMotion ? [0, 0] : [20, 0]
    ),
    springConfig
  );
  const translateY = useSpring(
    useTransform(
      scrollYProgress,
      [0, 0.25],
      prefersReducedMotion ? [0, 0] : [-420, 0]
    ),
    springConfig
  );

  return (
    <div
      ref={ref}
      className="pt-12 md:pt-16 pb-24 overflow-hidden bg-[var(--s-ground)] antialiased relative flex flex-col self-auto [perspective:1000px] [transform-style:preserve-3d]"
    >
      <Header
        onReserveClick={onReserveClick}
        scrollYProgress={scrollYProgress}
      />
      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
        className=""
      >
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-20 mb-20">
          {firstRow.map((product, idx) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={`${product.title}-r1-${idx}`}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row mb-20 space-x-20">
          {secondRow.map((product, idx) => (
            <ProductCard
              product={product}
              translate={translateXReverse}
              key={`${product.title}-r2-${idx}`}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row-reverse space-x-reverse space-x-20">
          {thirdRow.map((product, idx) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={`${product.title}-r3-${idx}`}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export const Header = ({
  onReserveClick,
  scrollYProgress,
}: {
  onReserveClick?: () => void;
  scrollYProgress?: MotionValue<number>;
}) => {
  const prefersReducedMotion = useReducedMotion();
  const fallbackProgress = React.useRef<MotionValue<number> | null>(null);
  const { scrollYProgress: defaultProgress } = useScroll();
  const progress = scrollYProgress ?? fallbackProgress.current ?? defaultProgress;

  const featureOpacity = useTransform(
    progress,
    [0, 0.15],
    prefersReducedMotion ? [1, 1] : [1, 0]
  );
  const featureY = useTransform(
    progress,
    [0, 0.15],
    prefersReducedMotion ? [0, 0] : [0, -24]
  );

  return (
    <div className="max-w-7xl relative mx-auto pt-8 pb-16 md:pt-12 md:pb-24 px-6 lg:px-8 w-full left-0 top-0 z-10">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-8 bg-[var(--s-gold)]" />
            <span className="text-[11px] font-medium tracking-[0.22em] text-[var(--s-gold)] uppercase">
              Nandini Layout, Bengaluru · Open 09:00 – 20:00
            </span>
          </div>
          <h1 className="font-serif text-4xl md:text-7xl font-normal tracking-tight text-[var(--s-ink)]">
            Quiet precision for <br />
            <span className="italic text-[var(--s-ink2)]">
              hair, scalp, and skin.
            </span>
          </h1>
          <p className="max-w-2xl text-base md:text-xl mt-8 leading-relaxed text-[var(--s-ink2)]">
            BAHA Unisex Salon is a contemporary hair, skin, and beauty studio in
            Nandini Layout—combining diagnostic consultations, measured botanical
            chemistry, and unhurried craftsmanship for men and women.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            {onReserveClick && (
              <button
                type="button"
                onClick={onReserveClick}
                className="group/modal-btn relative inline-flex items-center justify-center overflow-hidden rounded-sm bg-[var(--s-ink)] px-7 py-3.5 text-xs font-medium tracking-[0.12em] text-[var(--s-card)] uppercase transition-colors hover:bg-[var(--s-gold)] cursor-pointer"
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
            )}
            <a
              href="#services"
              className="rounded-sm border border-[var(--s-line-strong)] bg-[var(--s-card)]/80 px-7 py-3.5 text-xs font-medium tracking-[0.12em] text-[var(--s-ink)] uppercase transition-colors hover:border-[var(--s-ink)] hover:bg-[var(--s-card)]"
            >
              Explore Service Menu
            </a>
          </div>
        </div>

        {/* Right Featured Salon Image (fades out on scroll) */}
        <motion.div
          style={{
            opacity: featureOpacity,
            y: featureY,
          }}
          className="pointer-events-none lg:col-span-5"
        >
          <div className="rounded-sm border border-[var(--s-line)] bg-[var(--s-card)] p-2.5 shadow-sm">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xs bg-[#e6dbc5]">
              <img
                src="/images/salon/hero-feature.jpg"
                alt="BAHA Unisex Salon reception desk with brand emblem and certification wall"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export const ProductCard = ({
  product,
  translate,
}: {
  product: {
    title: string;
    link: string;
    thumbnail: string;
  };
  translate: MotionValue<number>;
}) => {
  return (
    <motion.div
      style={{
        x: translate,
      }}
      whileHover={{
        y: -20,
      }}
      className="group/product h-96 w-[30rem] relative shrink-0 rounded-sm overflow-hidden border border-[var(--s-line)] bg-[var(--s-card)] p-2"
    >
      <a
        href={product.link}
        className="block relative h-full w-full overflow-hidden rounded-xs group-hover/product:shadow-2xl"
      >
        <img
          src={product.thumbnail}
          height="600"
          width="600"
          className="object-cover object-center absolute h-full w-full inset-0"
          alt={product.title}
        />
      </a>
      <div className="absolute inset-0 h-full w-full opacity-0 group-hover/product:opacity-80 bg-[var(--s-ink)] transition-opacity duration-300 pointer-events-none" />
      <h2 className="font-serif text-xl tracking-wide absolute bottom-5 left-5 opacity-0 group-hover/product:opacity-100 text-[var(--s-card)] transition-opacity duration-300 pointer-events-none">
        {product.title}
      </h2>
    </motion.div>
  );
};

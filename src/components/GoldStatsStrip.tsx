"use client";

const STATS = [
  {
    value: "101+",
    label: "Verified Reviews",
    sublabel: "5.0 ★ Google Rating",
  },
  {
    value: "138+",
    label: "Curated Services",
    sublabel: "Hair, Skin & Grooming",
  },
  {
    value: "7 Days",
    label: "Open Weekly",
    sublabel: "09:00 AM – 08:00 PM",
  },
];

export function GoldStatsStrip() {
  return (
    <section
      aria-label="BAHA Unisex Salon highlights"
      className="border-y border-[#e6c86e]/40 bg-gradient-to-r from-[#b8943e] via-[#cfb05c] to-[#b8943e] py-10 text-[#0c0b08] sm:py-12"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-3">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <div className="font-serif text-4xl font-normal tracking-tight text-[#0c0b08] sm:text-5xl">
                {stat.value}
              </div>
              <div className="mt-2 text-xs font-semibold tracking-[0.2em] text-[#0c0b08] uppercase">
                {stat.label}
              </div>
              <div className="mt-1 text-[10px] font-medium tracking-[0.14em] text-[#2a2109] uppercase">
                {stat.sublabel}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { CLIENT_NOTES } from "@/data/salon";

export function ClientReflections() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = CLIENT_NOTES[activeIndex];

  return (
    <section className="bg-[var(--s-ink)] py-20 text-[var(--s-ground)] lg:py-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="flex-1">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[var(--s-gold-on-dark)] uppercase">
              Client Reflections
            </p>

            <blockquote
              key={current.id}
              className="animate-fade-slide mt-6 font-serif text-2xl leading-snug font-normal text-[var(--s-card)] sm:text-3xl lg:text-[2rem]"
            >
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs tracking-[0.12em] uppercase">
              <span className="font-medium text-[var(--s-card)]">
                {current.author}
              </span>
              <span className="text-[var(--s-gold-on-dark)]">·</span>
              <span className="text-[#b8ae9e]">{current.service}</span>
            </div>
          </div>

          {/* Calm Numbered Selector */}
          <div className="flex items-center gap-2 border-t border-white/15 pt-6 lg:border-t-0 lg:pt-0">
            {CLIENT_NOTES.map((note, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Read reflection ${note.index}`}
                  aria-pressed={isActive}
                  className={`h-10 w-10 rounded-sm border text-xs font-medium tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? "border-[var(--s-gold-on-dark)] bg-[var(--s-gold-on-dark)] text-[var(--s-ink)]"
                      : "border-white/20 text-[#b8ae9e] hover:border-white/50 hover:text-[var(--s-card)]"
                  }`}
                >
                  {note.index}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

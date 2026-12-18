"use client";

import { useRef, useState } from "react";

export function SalonVideoShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  async function handlePlayClick() {
    const video = videoRef.current;
    if (!video) return;

    try {
      await video.play();
      setIsPlaying(true);
    } catch {
      // Video source not yet added
    }
  }

  return (
    <section
      aria-label="BAHA Unisex Salon showcase film"
      className="relative w-full overflow-hidden border-t border-[var(--s-line)] bg-[#09090b]"
    >
      <div className="relative aspect-[16/9] max-h-[82vh] w-full overflow-hidden bg-[#09090b]">
        <video
          ref={videoRef}
          src="/videos/salon-film.mp4"
          poster="/images/salon/styling-floor.jpg"
          playsInline
          controls={isPlaying}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          className="h-full w-full object-cover"
        />

        {/* Centered Play Overlay (hidden while playing) */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#09090b]/20 transition-colors">
            <button
              type="button"
              onClick={handlePlayClick}
              aria-label="Play salon showcase video"
              className="group flex h-20 w-20 items-center justify-center rounded-full border border-white/85 bg-[#09090b]/50 text-white backdrop-blur-xs transition-all duration-300 hover:scale-105 hover:border-[var(--s-gold)] hover:bg-[var(--s-gold)] hover:text-[#09090b] cursor-pointer sm:h-24 sm:w-24"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
                className="ml-1"
              >
                <polygon points="6 4 20 12 6 20 6 4" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

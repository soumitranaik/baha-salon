"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SERVICES } from "@/data/salon";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedServiceIds: string[];
  onToggleService: (id: string) => void;
}

const UPCOMING_DAYS = [
  { id: "wed", label: "Wed", date: "Dec 16" },
  { id: "thu", label: "Thu", date: "Dec 17" },
  { id: "fri", label: "Fri", date: "Dec 18" },
  { id: "sat", label: "Sat", date: "Dec 19" },
  { id: "sun", label: "Sun", date: "Dec 20" },
  { id: "mon", label: "Mon", date: "Dec 21" },
];

const TIME_SLOTS = ["09:30", "11:00", "13:00", "14:30", "16:00", "17:30"];

export function BookingModal({
  isOpen,
  onClose,
  selectedServiceIds,
  onToggleService,
}: BookingModalProps) {
  const [selectedDay, setSelectedDay] = useState(UPCOMING_DAYS[0].id);
  const [selectedTime, setSelectedTime] = useState("11:00");
  const [clientName, setClientName] = useState("");
  const [clientContact, setClientContact] = useState("");
  const [notes, setNotes] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const selectedServices = SERVICES.filter((s) =>
    selectedServiceIds.includes(s.id)
  );
  const totalMinutes = selectedServices.reduce(
    (sum, s) => sum + s.durationMinutes,
    0
  );
  const totalPrice = selectedServices.reduce((sum, s) => sum + s.price, 0);

  const chosenDay =
    UPCOMING_DAYS.find((d) => d.id === selectedDay) ?? UPCOMING_DAYS[0];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (selectedServices.length === 0) {
      setError("Please select at least one treatment for your visit.");
      return;
    }
    if (!clientName.trim() || !clientContact.trim()) {
      setError("Please enter your name and phone or email so we can confirm.");
      return;
    }
    setError(null);
    const refCode = `BAHA-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
  }

  function handleResetAndClose() {
    setSubmittedRef(null);
    setError(null);
    onClose();
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            backdropFilter: "blur(10px)",
          }}
          exit={{
            opacity: 0,
            backdropFilter: "blur(0px)",
          }}
          className="fixed inset-0 z-50 flex h-full w-full items-center justify-center p-4 [perspective:800px] [transform-style:preserve-3d]"
        >
          {/* Aceternity Animated Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, backdropFilter: "blur(10px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            onClick={handleResetAndClose}
            className="fixed inset-0 z-40 h-full w-full bg-black/75"
          />

          {/* Aceternity 3D Spring Modal Panel */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.5, rotateX: 40, y: 40 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, rotateX: 0, y: 0 }
            }
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.8, rotateX: 10 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.15 }
                : { type: "spring", stiffness: 260, damping: 15 }
            }
            className="relative z-50 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-[var(--s-line-strong)] bg-[var(--s-card)] p-6 shadow-2xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-[var(--s-line)] pb-5">
              <div>
                <p className="text-[11px] font-medium tracking-[0.2em] text-[var(--s-gold)] uppercase">
                  Appointment Concierge
                </p>
                <h2
                  id="booking-modal-title"
                  className="mt-1 font-serif text-3xl font-normal text-[var(--s-ink)]"
                >
                  {submittedRef ? "Request Received" : "Reserve Your Visit"}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close appointment dialog"
                className="group rounded-sm border border-[var(--s-line)] p-2 text-[var(--s-ink2)] transition-colors hover:border-[var(--s-ink)] hover:text-[var(--s-ink)] cursor-pointer"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 transition duration-200 group-hover:scale-125 group-hover:rotate-3"
                >
                  <path d="M18 6l-12 12" />
                  <path d="M6 6l12 12" />
                </svg>
              </button>
            </div>

            {submittedRef ? (
              <div className="py-8">
                <div className="rounded-sm border border-[var(--s-gold)] bg-[var(--s-gold)]/10 p-6">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--s-gold)] uppercase">
                    Reference · {submittedRef}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl text-[var(--s-ink)]">
                    Thank you, {clientName}.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--s-ink2)]">
                    We have noted your request for{" "}
                    <strong className="font-medium text-[var(--s-ink)]">
                      {chosenDay.label}, {chosenDay.date} at {selectedTime}
                    </strong>
                    . Our front desk will confirm your slot via {clientContact}{" "}
                    shortly.
                  </p>

                  <div className="mt-5 border-t border-[var(--s-line)] pt-4 text-xs text-[var(--s-ink2)]">
                    <div className="flex justify-between py-1">
                      <span>Selected Treatments</span>
                      <span className="font-medium text-[var(--s-ink)]">
                        {selectedServices.map((s) => s.name).join(", ")}
                      </span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span>Estimated Duration & Total</span>
                      <span className="font-medium text-[var(--s-ink)]">
                        {totalMinutes} min · ₹{totalPrice.toLocaleString("en-IN")} (settled at salon)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="rounded-sm bg-[var(--s-gold)] px-6 py-3 text-xs font-semibold tracking-[0.1em] text-[#09090b] uppercase transition-colors hover:bg-[var(--s-gold-soft)] cursor-pointer"
                  >
                    Return to BAHA Unisex Salon
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                {/* Step 1: Treatments */}
                <div>
                  <div className="flex items-baseline justify-between">
                    <label className="text-[11px] font-semibold tracking-[0.16em] text-[var(--s-ink)] uppercase">
                      1. Select Treatments
                    </label>
                    {selectedServices.length > 0 && (
                      <span className="text-xs text-[var(--s-gold)]">
                        {totalMinutes} min · Est. ₹
                        {totalPrice.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                  <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                    {SERVICES.map((service) => {
                      const active = selectedServiceIds.includes(service.id);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => onToggleService(service.id)}
                          className={`flex items-center justify-between rounded-sm border px-3 py-2.5 text-left text-xs transition-all cursor-pointer ${
                            active
                              ? "border-[var(--s-gold)] bg-[var(--s-gold)]/15 text-[var(--s-ink)]"
                              : "border-[var(--s-line)] bg-transparent text-[var(--s-ink2)] hover:border-[var(--s-gold)]/60"
                          }`}
                        >
                          <span className="pr-2 font-medium">{service.name}</span>
                          <span className="shrink-0 text-[var(--s-mute)]">
                            ₹{service.price.toLocaleString("en-IN")}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Date & Time */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <span className="block text-[11px] font-semibold tracking-[0.16em] text-[var(--s-ink)] uppercase">
                      2. Preferred Day
                    </span>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {UPCOMING_DAYS.map((day) => {
                        const active = selectedDay === day.id;
                        return (
                          <button
                            key={day.id}
                            type="button"
                            onClick={() => setSelectedDay(day.id)}
                            className={`rounded-sm border py-2 text-center text-xs transition-colors cursor-pointer ${
                              active
                                ? "border-[var(--s-gold)] bg-[var(--s-gold)] font-semibold text-[#09090b]"
                                : "border-[var(--s-line)] text-[var(--s-ink2)] hover:border-[var(--s-gold)]/60"
                            }`}
                          >
                            <span className="block font-medium">
                              {day.label}
                            </span>
                            <span className="block text-[10px] opacity-80">
                              {day.date}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="block text-[11px] font-semibold tracking-[0.16em] text-[var(--s-ink)] uppercase">
                      3. Arrival Window
                    </span>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const active = selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            className={`rounded-sm border py-2.5 text-center text-xs font-medium transition-colors cursor-pointer ${
                              active
                                ? "border-[var(--s-gold)] bg-[var(--s-gold)] font-semibold text-[#09090b]"
                                : "border-[var(--s-line)] text-[var(--s-ink2)] hover:border-[var(--s-gold)]/60"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Step 3: Client Details */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="client-name"
                      className="block text-[11px] font-semibold tracking-[0.16em] text-[var(--s-ink)] uppercase"
                    >
                      Full Name
                    </label>
                    <input
                      id="client-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Ananya Rao"
                      className="mt-1.5 w-full rounded-sm border border-[var(--s-line-strong)] bg-transparent px-3.5 py-2.5 text-sm text-[var(--s-ink)] placeholder:text-[var(--s-mute)]/70 focus:border-[var(--s-gold)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="client-contact"
                      className="block text-[11px] font-semibold tracking-[0.16em] text-[var(--s-ink)] uppercase"
                    >
                      Phone or Email
                    </label>
                    <input
                      id="client-contact"
                      type="text"
                      value={clientContact}
                      onChange={(e) => setClientContact(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="mt-1.5 w-full rounded-sm border border-[var(--s-line-strong)] bg-transparent px-3.5 py-2.5 text-sm text-[var(--s-ink)] placeholder:text-[var(--s-mute)]/70 focus:border-[var(--s-gold)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="client-notes"
                    className="block text-[11px] font-semibold tracking-[0.16em] text-[var(--s-ink)] uppercase"
                  >
                    Consultation Notes (Optional)
                  </label>
                  <textarea
                    id="client-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share any colour history, sensitivities, or styling goals..."
                    className="mt-1.5 w-full rounded-sm border border-[var(--s-line-strong)] bg-transparent px-3.5 py-2 text-sm text-[var(--s-ink)] placeholder:text-[var(--s-mute)]/70 focus:border-[var(--s-gold)] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#e57373]">
                    {error}
                  </p>
                )}

                <div className="flex justify-end border-t border-[var(--s-line)] pt-5">
                  <button
                    type="submit"
                    className="rounded-sm bg-[var(--s-gold)] px-6 py-3 text-xs font-semibold tracking-[0.12em] text-[#09090b] uppercase transition-colors hover:bg-[var(--s-gold-soft)] cursor-pointer"
                  >
                    Confirm Request
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

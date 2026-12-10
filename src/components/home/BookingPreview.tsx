"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarCheck, Users } from "lucide-react";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";
import { RevealBlock } from "@/components/ui/RevealBlock";

export function BookingPreview() {
  const router = useRouter();
  const [venue, setVenue] = useState("main-marriage-hall");
  const [eventType, setEventType] = useState("Marriage");
  const [date, setDate] = useState("2026-12-22");
  const [guests, setGuests] = useState("600");

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      venue,
      event: eventType,
      date,
      guests,
    });
    router.push(`/booking?${params.toString()}`);
  };

  return (
    <section className="bg-maroon text-ivory py-20 sm:py-24 border-b border-gold/30">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealBlock className="text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.28em] text-gold-light font-semibold">
            Plan Your Auspicious Date
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-white">
            Check Availability &amp; Enquire
          </h2>
          <OrnamentalDivider light className="mt-5" />
          <p className="mt-4 text-sm sm:text-base text-ivory/80">
            Select your preferred hall, event type, and date to explore our
            interactive availability calendar demo and generate a WhatsApp
            enquiry summary.
          </p>
        </RevealBlock>

        <RevealBlock delay={0.12}>
          <form
            onSubmit={handleContinue}
            className="mt-10 grid grid-cols-1 gap-4 rounded-sm border border-gold/40 bg-ivory p-5 sm:p-8 text-charcoal shadow-xl md:grid-cols-5 md:items-end"
          >
            <div>
              <label
                htmlFor="preview-venue"
                className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2"
              >
                Select Venue
              </label>
              <select
                id="preview-venue"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                className="w-full rounded-sm border border-gold/40 bg-white px-3 py-3 text-sm text-charcoal focus:border-maroon focus:outline-none"
              >
                <option value="main-marriage-hall">
                  Main Marriage Hall (850)
                </option>
                <option value="small-ac-hall">Small A/C Hall (200)</option>
                <option value="shankar-bhavan">Shankar Bhavan (150)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="preview-event"
                className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2"
              >
                Event Type
              </label>
              <select
                id="preview-event"
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="w-full rounded-sm border border-gold/40 bg-white px-3 py-3 text-sm text-charcoal focus:border-maroon focus:outline-none"
              >
                <option value="Marriage">Marriage</option>
                <option value="Reception">Reception</option>
                <option value="Betrothal">Betrothal</option>
                <option value="Puberty Function">Puberty Function</option>
                <option value="Meetings">Meetings</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="preview-date"
                className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2"
              >
                Preferred Date
              </label>
              <input
                id="preview-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-sm border border-gold/40 bg-white px-3 py-3 text-sm text-charcoal focus:border-maroon focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="preview-guests"
                className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2"
              >
                Guest Count
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                <input
                  id="preview-guests"
                  type="number"
                  min={20}
                  max={2000}
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full rounded-sm border border-gold/40 bg-white pl-9 pr-3 py-3 text-sm text-charcoal focus:border-maroon focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-maroon px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-maroon-dark"
            >
              <CalendarCheck className="h-4 w-4 text-gold-light" />
              Check Availability
            </button>
          </form>
        </RevealBlock>
      </div>
    </section>
  );
}

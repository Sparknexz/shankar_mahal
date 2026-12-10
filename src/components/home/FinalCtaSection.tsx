"use client";

import Image from "next/image";
import Link from "next/link";
import { CalendarCheck } from "lucide-react";
import { RevealBlock } from "@/components/ui/RevealBlock";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-28 sm:py-36 text-center text-white">
      <Image
        src="/images/conceptual/cta-evening-reception.jpg"
        alt="Conceptual evening wedding reception courtyard illuminated with brass lamps"
        fill
        sizes="100vw"
        className="object-cover opacity-55"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/55 to-charcoal/80"
        aria-hidden="true"
      />

      <RevealBlock className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8">
        <p className="text-xs uppercase tracking-[0.3em] text-gold-light">
          Shankar Mahal • Erode
        </p>
        <h2 className="mt-4 font-serif text-4xl sm:text-6xl font-semibold text-white">
          Your Forever Begins Here.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base sm:text-lg text-ivory/85">
          Explore venue availability, compare hall capacities, or schedule a
          guided campus tour on Perundurai Road.
        </p>
        <div className="mt-9">
          <Link
            href="/booking"
            className="inline-flex items-center gap-2.5 rounded-sm bg-maroon px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-xl transition-all hover:bg-maroon-dark hover:-translate-y-0.5 border border-gold/40"
          >
            <CalendarCheck className="h-4 w-4 text-gold-light" />
            Begin Your Booking Enquiry
          </Link>
        </div>
      </RevealBlock>
    </section>
  );
}

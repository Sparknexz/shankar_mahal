"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck, Check, Users } from "lucide-react";
import venues from "@/data/venues.json";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";

export function VenuesShowcase() {
  return (
    <section className="bg-sand-textured py-20 sm:py-28 border-b border-gold/25">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-5">
              <p className="text-xs uppercase tracking-[0.28em] text-gold font-semibold">
                Three Distinct Spaces
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold leading-[1.12] text-charcoal">
                Our Venues
              </h2>
              <OrnamentalDivider className="!justify-start" />
              <p className="text-base leading-relaxed text-muted">
                Whether hosting an 850-guest Muhurtham, an intimate 200-seat
                air-conditioned betrothal, or a 150-guest family luncheon at
                Shankar Bhavan, each space is tailored for comfort and flow.
              </p>
              <div className="pt-2">
                <Link
                  href="/venues"
                  className="inline-flex items-center gap-2 rounded-sm border border-maroon px-6 py-3 text-sm font-semibold uppercase tracking-wider text-maroon transition-colors hover:bg-maroon hover:text-white"
                >
                  Compare All Venues
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-12">
            {venues.map((venue, idx) => (
              <motion.article
                key={venue.slug}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: idx * 0.08 }}
                className="group overflow-hidden rounded-sm border border-gold/30 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={venue.heroImage}
                    alt={`${venue.name} conceptual preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-2 text-white">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.24em] text-gold-light">
                        {venue.subtitle}
                      </p>
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                        {venue.name}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-sm bg-charcoal/75 px-3 py-1.5 text-xs font-medium text-ivory border border-gold/40">
                      <Users className="h-3.5 w-3.5 text-gold-light" />
                      {venue.seatingCapacity}
                    </span>
                  </div>
                  <span className="absolute top-3 right-3 bg-charcoal/70 text-ivory text-[10px] px-2.5 py-1 rounded-sm">
                    Conceptual Visual
                  </span>
                </div>

                <div className="p-6 sm:p-8 space-y-5">
                  <p className="text-base leading-relaxed text-muted">
                    {venue.tagline}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-charcoal/85">
                    {venue.highlights.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-gold/20">
                    <Link
                      href={`/venues/${venue.slug}`}
                      className="inline-flex items-center gap-2 rounded-sm bg-maroon px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-maroon-dark"
                    >
                      Explore Venue
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={`/booking?venue=${venue.slug}`}
                      className="inline-flex items-center gap-2 rounded-sm border border-gold/50 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-charcoal transition-colors hover:border-maroon hover:text-maroon"
                    >
                      <CalendarCheck className="h-3.5 w-3.5 text-maroon" />
                      Booking Enquiry
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

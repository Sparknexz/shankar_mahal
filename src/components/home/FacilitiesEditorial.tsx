"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BedDouble, Car, Sparkles, UtensilsCrossed } from "lucide-react";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";
import { RevealBlock } from "@/components/ui/RevealBlock";

const EDITORIAL_FACILITIES = [
  {
    eyebrow: "Dining & Culinary Scale",
    title: "300-Seat Dining & 2,000-Guest Kitchen",
    description:
      "Host uninterrupted banana-leaf feasts with a 300-seat Main Dining Hall, cooking facilities equipped for 2,000 guests, a 120-seat Small A/C Dining Hall, and Shankar Bhavan’s daily afternoon dining and marriage food orders.",
    image: "/images/conceptual/shankar-bhavan-dining.jpg",
    alt: "Conceptual traditional South Indian banana-leaf dining hall",
    icon: UtensilsCrossed,
    reverse: false,
  },
  {
    eyebrow: "Guest Accommodation",
    title: "A/C Suites, Guest Rooms & 200-Member Dormitory",
    description:
      "Keep outstation relatives comfortable on-site with 3 A/C rooms featuring attached bathrooms and heaters, 4 ordinary rooms with common bathroom facilities, dedicated Bride & Groom A/C rooms, and a spacious 200-member dormitory hall.",
    image: "/images/conceptual/guest-suite.jpg",
    alt: "Conceptual heritage guest suite with teakwood furniture and brass lamp",
    icon: BedDouble,
    reverse: true,
  },
  {
    eyebrow: "Campus & Tradition",
    title: "Vinayagar Temple, Inside Parking & Generator Backup",
    description:
      "Every practical and spiritual detail is cared for: an auspicious Vinayagar temple within the premises, convenient car parking inside the campus, and reliable generator backup so celebrations proceed seamlessly.",
    image: "/images/conceptual/temple-courtyard.jpg",
    alt: "Conceptual on-premise Vinayagar temple and arrival courtyard",
    icon: Sparkles,
    reverse: false,
  },
];

export function FacilitiesEditorial() {
  return (
    <section className="bg-ivory py-20 sm:py-28 border-b border-gold/20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <RevealBlock className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-gold font-semibold">
            Verified Campus Amenities
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-charcoal">
            Thoughtful Facilities for Every Generation
          </h2>
          <OrnamentalDivider className="mt-5" />
        </RevealBlock>

        <div className="mt-16 space-y-20">
          {EDITORIAL_FACILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <RevealBlock
                  className={`lg:col-span-6 ${
                    item.reverse ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-gold/30 shadow-sm">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                    <span className="absolute bottom-2.5 left-2.5 bg-charcoal/70 text-ivory text-[10px] px-2.5 py-1 rounded-sm">
                      Conceptual Visual
                    </span>
                  </div>
                </RevealBlock>

                <RevealBlock
                  delay={0.1}
                  className={`lg:col-span-6 space-y-4 ${
                    item.reverse ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-gold font-semibold">
                    <Icon className="h-4 w-4 text-maroon" />
                    <span>{item.eyebrow}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-4xl font-semibold text-charcoal leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-base leading-relaxed text-muted">
                    {item.description}
                  </p>
                </RevealBlock>
              </div>
            );
          })}
        </div>

        <RevealBlock className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-sm border border-gold/30 bg-sand/60 px-6 py-6 sm:px-10">
          <div className="flex items-center gap-4">
            <Car className="h-7 w-7 text-maroon shrink-0" />
            <div>
              <p className="font-serif text-xl font-semibold text-charcoal">
                Central Erode Connectivity — 100m from Palayapalayam Bus Stop
              </p>
              <p className="text-sm text-muted">
                3.0 km from Erode Bus Stand • 4.1 km from Erode City Junction •
                On-premise Car Parking
              </p>
            </div>
          </div>
          <Link
            href="/facilities"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-maroon px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-maroon-dark"
          >
            View All Facilities
            <ArrowRight className="h-4 w-4" />
          </Link>
        </RevealBlock>
      </div>
    </section>
  );
}

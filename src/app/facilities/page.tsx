import type { Metadata } from "next";
import Link from "next/link";
import {
  BedDouble,
  Bus,
  Car,
  CalendarCheck,
  Plane,
  Sparkles,
  Train,
  UtensilsCrossed,
  Zap,
} from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { FacilitiesEditorial } from "@/components/home/FacilitiesEditorial";
import config from "@/data/venue-config.json";

export const metadata: Metadata = {
  title: "Facilities & Connectivity",
  description:
    "Verified facilities at Shankar Mahal, Erode: 3 A/C rooms, 4 ordinary rooms, 200-member dormitory, 300-seat dining, 2,000-guest kitchen, car parking, generator, and Vinayagar temple.",
};

const FACILITY_GROUPS = [
  {
    icon: BedDouble,
    title: "Guest Rooms & Dormitory",
    items: [
      "Bride / Groom Room (A/C) in Main Marriage Hall",
      "3 A/C Guest Rooms with attached bathroom and heater",
      "4 Ordinary Rooms with common bathroom/toilet",
      "Dormitory Hall accommodating up to 200 members",
      "2 Separate A/C Rooms dedicated to Small A/C Hall",
    ],
  },
  {
    icon: UtensilsCrossed,
    title: "Dining & Culinary Scale",
    items: [
      "Main Dining Hall: 300 seating capacity",
      "Cooking facilities for up to 2,000 guests",
      "Small A/C Hall Dining: 120 people at one time",
      "Shankar Bhavan: Daily afternoon food & marriage orders",
      "Shankar Bhavan small functions up to 150 capacity",
    ],
  },
  {
    icon: Sparkles,
    title: "Campus Essentials",
    items: [
      "On-premise Vinayagar Temple",
      "Car parking inside premises",
      "Generator power backup available",
      "Peak hour campus capacity of 2,000 people",
      "Central Perundurai Road frontage in Erode",
    ],
  },
];

export default function FacilitiesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Verified Campus Infrastructure"
        title="Facilities & Connectivity"
        description="Everything families and event organizers need on one central Erode campus—from guest accommodation and high-capacity dining to temple blessings and power backup."
      />

      <FacilitiesEditorial />

      <section className="bg-sand-textured py-16 sm:py-24 border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {FACILITY_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="rounded-sm border border-gold/30 bg-white p-7 shadow-sm"
                >
                  <Icon className="h-6 w-6 text-maroon mb-4" />
                  <h2 className="font-serif text-2xl font-semibold text-charcoal mb-4">
                    {group.title}
                  </h2>
                  <ul className="space-y-2.5 text-sm text-muted">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-14 rounded-sm border border-gold/35 bg-white p-6 sm:p-10 shadow-sm">
            <h2 className="font-serif text-3xl font-semibold text-charcoal mb-6">
              Travel &amp; Transit Distances
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {config.connectivity.map((c, idx) => {
                const Icon =
                  idx === 0 || idx === 1 ? Bus : idx === 2 ? Train : Plane;
                return (
                  <div
                    key={c.label}
                    className="rounded-sm border border-gold/25 bg-ivory/70 p-4"
                  >
                    <Icon className="h-5 w-5 text-maroon mb-2" />
                    <p className="font-serif text-xl font-semibold text-charcoal">
                      {c.distance}
                    </p>
                    <p className="text-xs font-semibold uppercase tracking-wider text-maroon mt-1">
                      {c.label}
                    </p>
                    <p className="text-xs text-muted mt-1">{c.detail}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-gold/20 pt-6">
              <div className="flex items-center gap-3 text-sm text-muted">
                <Car className="h-5 w-5 text-maroon" />
                <span>Inside-premise car parking &amp;</span>
                <Zap className="h-5 w-5 text-maroon" />
                <span>Generator backup included</span>
              </div>
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 rounded-sm bg-maroon px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-maroon-dark transition-colors"
              >
                <CalendarCheck className="h-4 w-4 text-gold-light" />
                Check Availability
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

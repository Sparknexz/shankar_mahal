import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Check, Users } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import venues from "@/data/venues.json";

export const metadata: Metadata = {
  title: "Our Venues",
  description:
    "Explore Shankar Mahal's Main Marriage Hall (850 chairs), Small A/C Hall (200 seats), and Shankar Bhavan (150 capacity) in Erode.",
};

export default function VenuesPage() {
  return (
    <>
      <PageBanner
        eyebrow="Spaces for Every Milestone"
        title="Our Venues"
        description="Compare our three dedicated spaces on Perundurai Road—from grand 850-chair weddings to intimate 200-seat air-conditioned ceremonies and 150-guest functions."
      />

      <section className="bg-ivory py-16 sm:py-24 border-b border-gold/20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-14">
          <div className="overflow-x-auto rounded-sm border border-gold/30 bg-white shadow-sm">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-sand/70 text-xs uppercase tracking-wider text-charcoal border-b border-gold/25">
                <tr>
                  <th className="px-6 py-4">Venue</th>
                  <th className="px-6 py-4">Seating Capacity</th>
                  <th className="px-6 py-4">Dining Capacity</th>
                  <th className="px-6 py-4">Key Rooms</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/15">
                <tr>
                  <td className="px-6 py-4 font-serif text-lg font-semibold text-maroon">
                    Main Marriage Hall
                  </td>
                  <td className="px-6 py-4">850 Chairs</td>
                  <td className="px-6 py-4">300 Seats (Cooking for 2,000)</td>
                  <td className="px-6 py-4">Bride/Groom A/C + 7 Guest Rooms + Dormitory</td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href="/venues/main-marriage-hall"
                      className="text-xs font-semibold uppercase tracking-wider text-maroon hover:underline"
                    >
                      View Details →
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-serif text-lg font-semibold text-maroon">
                    Small A/C Hall
                  </td>
                  <td className="px-6 py-4">200 Seats</td>
                  <td className="px-6 py-4">120 People at One Time</td>
                  <td className="px-6 py-4">2 Separate A/C Rooms</td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href="/venues/small-ac-hall"
                      className="text-xs font-semibold uppercase tracking-wider text-maroon hover:underline"
                    >
                      View Details →
                    </Link>
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-serif text-lg font-semibold text-maroon">
                    Shankar Bhavan
                  </td>
                  <td className="px-6 py-4">150 People</td>
                  <td className="px-6 py-4">Daily Afternoon Food &amp; Marriage Orders</td>
                  <td className="px-6 py-4">Campus Catering Support</td>
                  <td className="px-6 py-4 text-right">
                    <Link
                      href="/venues/shankar-bhavan"
                      className="text-xs font-semibold uppercase tracking-wider text-maroon hover:underline"
                    >
                      View Details →
                    </Link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {venues.map((venue) => (
              <article
                key={venue.slug}
                className="flex flex-col overflow-hidden rounded-sm border border-gold/30 bg-white shadow-sm"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={venue.heroImage}
                    alt={`${venue.name} conceptual visual`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 bg-charcoal/75 text-ivory text-[10px] px-2 py-0.5 rounded-sm">
                    Conceptual Visual
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6 space-y-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-gold font-semibold">
                      {venue.subtitle}
                    </p>
                    <h2 className="font-serif text-2xl font-semibold text-charcoal mt-1">
                      {venue.name}
                    </h2>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-maroon">
                      <Users className="h-3.5 w-3.5" />
                      {venue.seatingCapacity} • {venue.diningCapacity}
                    </p>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">
                    {venue.tagline}
                  </p>
                  <ul className="space-y-2 text-sm text-charcoal/85 flex-1">
                    {venue.highlights.slice(0, 3).map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col gap-2 pt-4 border-t border-gold/20">
                    <Link
                      href={`/venues/${venue.slug}`}
                      className="inline-flex items-center justify-center gap-2 rounded-sm bg-maroon px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-maroon-dark transition-colors"
                    >
                      Explore {venue.name}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={`/booking?venue=${venue.slug}`}
                      className="inline-flex items-center justify-center gap-2 rounded-sm border border-gold/45 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-charcoal hover:border-maroon hover:text-maroon transition-colors"
                    >
                      <CalendarCheck className="h-3.5 w-3.5 text-maroon" />
                      Check Availability
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

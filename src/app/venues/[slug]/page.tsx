import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarCheck, Check, Users, Utensils } from "lucide-react";
import venues from "@/data/venues.json";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";

export function generateStaticParams() {
  return venues.map((venue) => ({ slug: venue.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const venue = venues.find((v) => v.slug === slug);
  if (!venue) return { title: "Venue Not Found" };
  return {
    title: venue.name,
    description: `${venue.name} at Shankar Mahal, Erode — ${venue.seatingCapacity}, ${venue.diningCapacity}.`,
  };
}

export default async function VenueDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const venue = venues.find((v) => v.slug === slug);
  if (!venue) notFound();

  const related = venues.filter((v) => v.slug !== slug);

  return (
    <>
      <section className="relative min-h-[62vh] flex items-end bg-charcoal text-white pt-28 pb-16 overflow-hidden">
        <Image
          src={venue.heroImage}
          alt={`${venue.name} conceptual preview`}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/40"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
          <span className="inline-block mb-3 rounded-sm bg-charcoal/75 border border-gold/40 px-3 py-1 text-[11px] uppercase tracking-widest text-gold-light">
            Conceptual Visual • {venue.subtitle}
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-white">
            {venue.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-ivory/85">
            {venue.tagline}
          </p>
        </div>
      </section>

      <section className="bg-ivory py-16 sm:py-24 border-b border-gold/20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
                Venue Overview
              </h2>
              <OrnamentalDivider className="mt-4 !justify-start" />
              <p className="mt-5 text-base leading-relaxed text-muted">
                {venue.overview}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-sm border border-gold/30 bg-white p-5">
                <Users className="h-5 w-5 text-maroon mb-2" />
                <p className="text-xs uppercase tracking-wider text-muted">
                  Seating Capacity
                </p>
                <p className="font-serif text-2xl font-semibold text-charcoal mt-1">
                  {venue.seatingCapacity}
                </p>
              </div>
              <div className="rounded-sm border border-gold/30 bg-white p-5">
                <Utensils className="h-5 w-5 text-maroon mb-2" />
                <p className="text-xs uppercase tracking-wider text-muted">
                  Dining &amp; Catering
                </p>
                <p className="font-serif text-2xl font-semibold text-charcoal mt-1">
                  {venue.diningCapacity}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-semibold text-charcoal mb-4">
                Verified Venue Facilities
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-charcoal/90">
                {venue.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-sm border border-gold/20 bg-sand/40 p-3.5"
                  >
                    <Check className="h-4 w-4 text-maroon shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-serif text-2xl font-semibold text-charcoal mb-3">
                Suitable Event Types
              </h3>
              <div className="flex flex-wrap gap-2">
                {venue.suitableEvents.map((ev) => (
                  <span
                    key={ev}
                    className="rounded-sm border border-gold/40 bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal"
                  >
                    {ev}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-gold/30 shadow-sm">
              <Image
                src={venue.secondaryImage}
                alt={`${venue.name} detail conceptual visual`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <span className="absolute bottom-2.5 left-2.5 bg-charcoal/75 text-ivory text-[10px] px-2.5 py-1 rounded-sm">
                Conceptual Visual
              </span>
            </div>

            <div className="rounded-sm border border-gold/35 bg-sand/70 p-6 sm:p-8 space-y-4">
              <p className="text-xs uppercase tracking-[0.24em] text-gold font-semibold">
                Plan Your Celebration
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                Enquire for {venue.name}
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                Check our interactive demo availability calendar, select your
                event dates, and generate a structured WhatsApp enquiry preview.
              </p>
              <Link
                href={`/booking?venue=${venue.slug}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-maroon px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-maroon-dark transition-colors"
              >
                <CalendarCheck className="h-4 w-4 text-gold-light" />
                Check Availability for {venue.name}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand-textured py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-serif text-3xl font-semibold text-charcoal mb-8">
            Other Spaces at Shankar Mahal
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/venues/${item.slug}`}
                className="group flex flex-col sm:flex-row overflow-hidden rounded-sm border border-gold/30 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative sm:w-48 aspect-[16/10] sm:aspect-auto shrink-0">
                  <Image
                    src={item.heroImage}
                    alt={`${item.name} conceptual preview`}
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-gold font-semibold">
                      {item.seatingCapacity}
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-charcoal mt-1 group-hover:text-maroon transition-colors">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-muted line-clamp-2">
                      {item.tagline}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-maroon">
                    Explore Venue <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

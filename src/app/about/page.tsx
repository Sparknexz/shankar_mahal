import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, CheckCircle2 } from "lucide-react";
import { PageBanner } from "@/components/ui/PageBanner";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { RevealBlock } from "@/components/ui/RevealBlock";
import config from "@/data/venue-config.json";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The story of Shankar Mahal in Erode, established in 1990 by S. Periasamy and maintained by Shankar.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner
        eyebrow="Since 1990 • Erode"
        title="About Shankar Mahal"
        description="Built by S. Periasamy during 1990, Shankar Mahal stands in the heart of Erode as a respected mandapam dedicated to timeless celebrations."
      />

      <section className="bg-ivory py-20 sm:py-24 border-b border-gold/20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <RevealBlock className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
              Three Decades of Stewardship &amp; Hospitality
            </h2>
            <p className="text-base leading-relaxed text-muted">
              Located at <strong className="text-charcoal">{config.address.full}</strong>,
              Shankar Mahal was founded by <strong className="text-charcoal">{config.founder}</strong> in{" "}
              <strong className="text-charcoal">{config.establishedYear}</strong> with a vision to
              offer Erode families a well-connected, dignified, and spacious
              venue for life’s sacred occasions.
            </p>
            <p className="text-base leading-relaxed text-muted">
              Supported from the beginning by <strong className="text-charcoal">{config.custodian}</strong>,
              the campus has earned a strong reputation in society through
              consistent care for its infrastructure, cleanliness, and guest
              convenience.
            </p>
            <ul className="space-y-3 pt-2 text-sm sm:text-base text-charcoal/90">
              {[
                "Welcomes Marriages, Receptions, Betrothals, Puberty Functions, Meetings & small functions",
                "Three distinct venues on one central Perundurai Road campus",
                "On-premise Vinayagar temple, car parking, and generator backup",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-maroon shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 rounded-sm bg-maroon px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-maroon-dark transition-colors"
              >
                <CalendarCheck className="h-4 w-4 text-gold-light" />
                Check Venue Availability
              </Link>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.12} className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-gold/30 shadow-md">
              <Image
                src="/images/conceptual/hero-mandapam.jpg"
                alt="Conceptual mandapam interior representing Shankar Mahal heritage"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 bg-charcoal/75 text-ivory text-[10px] px-2.5 py-1 rounded-sm">
                Conceptual Visual • Demo Placeholder
              </span>
            </div>
          </RevealBlock>
        </div>
      </section>

      <section className="bg-maroon text-ivory py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="font-serif text-4xl sm:text-5xl font-semibold text-gold-light">
              <AnimatedCounter target={1990} />
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-ivory/80">
              Established Year
            </p>
          </div>
          <div>
            <p className="font-serif text-4xl sm:text-5xl font-semibold text-gold-light">
              <AnimatedCounter target={850} />
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-ivory/80">
              Main Hall Chairs
            </p>
          </div>
          <div>
            <p className="font-serif text-4xl sm:text-5xl font-semibold text-gold-light">
              <AnimatedCounter target={200} />
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-ivory/80">
              Small A/C Hall Seats
            </p>
          </div>
          <div>
            <p className="font-serif text-4xl sm:text-5xl font-semibold text-gold-light">
              <AnimatedCounter target={2000} />
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-ivory/80">
              Peak Hour Guests
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

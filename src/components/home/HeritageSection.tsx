"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { RevealBlock } from "@/components/ui/RevealBlock";

const VERIFIED_STATS = [
  { value: 1990, suffix: "", label: "Year Established" },
  { value: 850, suffix: "", label: "Main Hall Chairs" },
  { value: 300, suffix: "", label: "Dining Hall Seats" },
  { value: 2000, suffix: "", label: "Peak Hour Capacity" },
];

export function HeritageSection() {
  return (
    <section
      id="heritage"
      className="bg-ivory-textured py-20 sm:py-28 border-b border-gold/20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 space-y-6">
            <RevealBlock>
              <p className="text-xs uppercase tracking-[0.28em] text-gold font-semibold">
                Heritage &amp; Legacy
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold leading-[1.12] text-charcoal">
                A Trusted Erode Landmark Since 1990
              </h2>
              <OrnamentalDivider className="mt-5 !justify-start" />
            </RevealBlock>

            <RevealBlock delay={0.1}>
              <p className="text-base sm:text-lg leading-relaxed text-muted">
                Shankar Mahal was built by <strong className="text-charcoal font-semibold">S. Periasamy</strong> in
                1990 as one of the finest mandapams in the center of Erode city,
                thoughtfully equipped for sacred marriages, receptions,
                betrothals, puberty functions, and community gatherings.
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Guided from the very beginning by <strong className="text-charcoal font-semibold">Shankar</strong>{" "}
                (Son of Periasamy.S) with dedicated attention to infrastructure
                and upkeep, every detail—from the on-premise Vinayagar temple to
                the 2,000-guest kitchen—honours families celebrating life’s most
                auspicious milestones.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.18}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-gold/30 py-6 my-6">
                {VERIFIED_STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-serif text-3xl sm:text-4xl font-semibold text-maroon">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-wider text-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-maroon hover:text-maroon-dark transition-colors"
              >
                Read Our Heritage Story
                <ArrowRight className="h-4 w-4 text-gold" />
              </Link>
            </RevealBlock>
          </div>

          <div className="lg:col-span-6">
            <div className="relative grid grid-cols-12 gap-4 items-end">
              <motion.div
                initial={{ clipPath: "inset(12% 0% 0% 0%)", opacity: 0.4 }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="col-span-8 relative aspect-[4/5] overflow-hidden rounded-sm border border-gold/30 shadow-md"
              >
                <Image
                  src="/images/conceptual/wedding-stage-detail.jpg"
                  alt="Conceptual Tamil wedding stage with jasmine, marigold, and brass bells"
                  fill
                  sizes="(max-width: 1024px) 66vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute bottom-2 left-2 bg-charcoal/70 text-ivory text-[10px] px-2 py-0.5 rounded-sm">
                  Conceptual Visual
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="col-span-6 -ml-14 mb-6 relative aspect-[4/3] overflow-hidden rounded-sm border-2 border-ivory shadow-xl"
              >
                <Image
                  src="/images/conceptual/temple-courtyard.jpg"
                  alt="Conceptual Vinayagar temple shrine and sunlit arrival courtyard"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

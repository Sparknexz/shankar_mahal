"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import galleryItems from "@/data/gallery.json";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";

const CATEGORIES = [
  "All",
  "Marriage Hall",
  "Stage & Decor",
  "Small A/C Hall",
  "Dining & Bhavan",
  "Rooms & Campus",
];

interface GalleryShowcaseProps {
  compact?: boolean;
  hideHeading?: boolean;
}

export function GalleryShowcase({
  compact = false,
  hideHeading = false,
}: GalleryShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const visibleItems = compact ? filtered.slice(0, 6) : filtered;

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, handleNext, handlePrev]);

  return (
    <section className="bg-sand-textured py-20 sm:py-28 border-b border-gold/25">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {!hideHeading && (
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs uppercase tracking-[0.28em] text-gold font-semibold">
              Visual Atmosphere
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-charcoal">
              Celebrations Gallery
            </h2>
            <OrnamentalDivider className="mt-5" />
            <p className="mt-4 text-sm text-muted">
              Conceptual South Indian wedding &amp; venue photography prepared for
              the Sparknexz redesign demo. Replaceable with Shankar Mahal’s
              official shoot upon approval.
            </p>
          </div>
        )}

        <div className={`${hideHeading ? "" : "mt-10"} flex flex-wrap items-center justify-center gap-2`}>
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  active
                    ? "bg-maroon text-white"
                    : "border border-gold/35 bg-white/80 text-charcoal hover:border-maroon hover:text-maroon"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleItems.map((item, idx) => (
            <motion.button
              key={item.id}
              layout
              type="button"
              onClick={() => setLightboxIndex(idx)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-gold/30 bg-charcoal text-left focus:outline-none focus:ring-2 focus:ring-maroon"
            >
              <Image
                src={item.src}
                alt={item.caption}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/15 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />
              <div className="absolute top-3 left-3 rounded-sm bg-charcoal/70 px-2 py-0.5 text-[10px] uppercase tracking-wider text-gold-light">
                Conceptual Visual
              </div>
              <div className="absolute top-3 right-3 rounded-full bg-charcoal/60 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-[11px] uppercase tracking-wider text-gold-light">
                  {item.category}
                </p>
                <p className="font-serif text-xl font-semibold">{item.title}</p>
              </div>
            </motion.button>
          ))}
        </motion.div>

        {compact && (
          <div className="mt-10 text-center">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 rounded-sm border border-maroon px-7 py-3.5 text-xs font-semibold uppercase tracking-wider text-maroon transition-colors hover:bg-maroon hover:text-white"
            >
              Open Full Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && visibleItems[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 rounded-full border border-white/25 bg-charcoal/70 p-2.5 text-white hover:bg-maroon"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 z-10 rounded-full border border-white/25 bg-charcoal/70 p-3 text-white hover:bg-maroon"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={visibleItems[lightboxIndex].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-gold/40 bg-black">
                <Image
                  src={visibleItems[lightboxIndex].src}
                  alt={visibleItems[lightboxIndex].caption}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-ivory">
                <div>
                  <p className="font-serif text-2xl font-semibold">
                    {visibleItems[lightboxIndex].title}
                  </p>
                  <p className="text-xs sm:text-sm text-ivory/75">
                    {visibleItems[lightboxIndex].caption}
                  </p>
                </div>
                <span className="text-xs uppercase tracking-widest text-gold-light">
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 z-10 rounded-full border border-white/25 bg-charcoal/70 p-3 text-white hover:bg-maroon"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

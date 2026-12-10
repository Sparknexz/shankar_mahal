"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, CalendarCheck, ChevronDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.08 },
        {
          scale: 1,
          duration: 1.8,
          ease: "power2.out",
        }
      );

      gsap.to(bgRef.current, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-charcoal text-white"
    >
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <Image
          src="/images/conceptual/hero-mandapam.jpg"
          alt="Conceptual luxury South Indian wedding mandapam interior in warm ivory and antique gold"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <div
        className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/45 to-charcoal/85"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8 pt-24 pb-20 text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs sm:text-sm uppercase tracking-[0.32em] text-gold-light font-medium"
        >
          Perundurai Road, Erode • Established 1990
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.08] tracking-tight text-white"
        >
          Where Traditions Meet Timeless Celebrations.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-ivory/85"
        >
          Built by S. Periasamy in 1990, Shankar Mahal brings together an
          850-chair Main Marriage Hall, a 200-seat Small A/C Hall, and Shankar
          Bhavan in the heart of Erode.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/booking"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-sm bg-maroon px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-lg transition-all hover:bg-maroon-dark hover:-translate-y-0.5"
          >
            <CalendarCheck className="h-4 w-4 text-gold-light" />
            Check Availability
          </Link>
          <Link
            href="/venues"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-sm border border-gold-light/70 bg-charcoal/40 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-ivory backdrop-blur-sm transition-all hover:bg-white/10"
          >
            Explore Our Venues
            <ArrowRight className="h-4 w-4 text-gold-light" />
          </Link>
        </motion.div>
      </div>

      <span className="absolute bottom-5 left-5 z-10 hidden sm:inline-block text-[11px] tracking-wide text-ivory/65 bg-charcoal/55 px-2.5 py-1 rounded-sm border border-white/10">
        Conceptual Venue Visual • Demo Placeholder
      </span>

      <a
        href="#heritage"
        aria-label="Scroll to Heritage section"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-ivory/75 hover:text-gold-light transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </a>
    </section>
  );
}

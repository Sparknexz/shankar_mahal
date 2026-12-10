"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, CalendarCheck, Phone } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/venues", label: "Venues" },
  { href: "/facilities", label: "Facilities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const useTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useTransparent
          ? "bg-gradient-to-b from-charcoal/70 via-charcoal/35 to-transparent text-white py-5"
          : "bg-ivory/95 backdrop-blur-md text-charcoal border-b border-gold/25 py-3.5 shadow-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-serif text-2xl sm:text-[1.7rem] font-semibold tracking-wide">
            Shankar Mahal
          </span>
          <span
            className={`text-[10px] uppercase tracking-[0.26em] mt-1 transition-colors ${
              useTransparent ? "text-gold-light" : "text-gold"
            }`}
          >
            Erode • Est. 1990
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-sm font-medium tracking-wide transition-colors ${
                  useTransparent
                    ? active
                      ? "text-gold-light"
                      : "text-white/90 hover:text-gold-light"
                    : active
                    ? "text-maroon"
                    : "text-charcoal/85 hover:text-maroon"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className={`absolute -bottom-1.5 left-0 right-0 h-[1.5px] ${
                      useTransparent ? "bg-gold-light" : "bg-maroon"
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/admin-demo"
            className={`text-xs font-medium tracking-wider uppercase px-3 py-2 rounded-sm border transition-colors ${
              useTransparent
                ? "border-white/30 text-white/90 hover:border-gold-light hover:text-gold-light"
                : "border-gold/40 text-charcoal/80 hover:border-maroon hover:text-maroon"
            }`}
          >
            Admin Demo
          </Link>
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 rounded-sm bg-maroon px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-maroon-dark"
          >
            <CalendarCheck className="h-4 w-4 text-gold-light" />
            Check Availability
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className={`lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border transition-colors ${
            useTransparent
              ? "border-white/30 text-white hover:bg-white/10"
              : "border-gold/30 text-charcoal hover:bg-sand/60"
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-gold/20 bg-ivory text-charcoal shadow-lg"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-6">
              {NAV_LINKS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded-sm px-3 py-3 text-base font-medium transition-colors ${
                      active
                        ? "bg-sand text-maroon"
                        : "text-charcoal/90 hover:bg-sand/60"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/admin-demo"
                className="rounded-sm px-3 py-3 text-base font-medium text-charcoal/90 hover:bg-sand/60"
              >
                Admin Dashboard Demo
              </Link>
              <div className="mt-4 flex flex-col gap-3 border-t border-gold/20 pt-4">
                <Link
                  href="/booking"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-maroon px-5 py-3 text-sm font-medium text-white"
                >
                  <CalendarCheck className="h-4 w-4 text-gold-light" />
                  Check Availability
                </Link>
                <a
                  href="tel:+919843198889"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-gold/40 bg-white px-5 py-3 text-sm font-medium text-charcoal"
                >
                  <Phone className="h-4 w-4 text-maroon" />
                  Call +91 98431 98889
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

"use client";

import Link from "next/link";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import config from "@/data/venue-config.json";

export function MobileActionBar() {
  const whatsappPreviewHref = `https://wa.me/${config.contact.whatsappNumber}?text=${encodeURIComponent(
    "Namaskaram, I would like to enquire about venue availability at Shankar Mahal, Erode."
  )}`;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-gold/30 bg-ivory/95 backdrop-blur-md px-3 py-2.5 shadow-[0_-4px_20px_rgba(33,28,25,0.08)]">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={config.contact.mobileHref}
          className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-gold/35 bg-white py-2.5 text-xs font-semibold text-charcoal"
        >
          <Phone className="h-3.5 w-3.5 text-maroon" />
          Call
        </a>
        <a
          href={whatsappPreviewHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-gold/35 bg-white py-2.5 text-xs font-semibold text-charcoal"
        >
          <MessageCircle className="h-3.5 w-3.5 text-emerald-700" />
          WhatsApp
        </a>
        <Link
          href="/booking"
          className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-maroon py-2.5 text-xs font-semibold text-white"
        >
          <CalendarCheck className="h-3.5 w-3.5 text-gold-light" />
          Check Dates
        </Link>
      </div>
    </div>
  );
}

import Link from "next/link";
import {
  ArrowUpRight,
  CalendarClock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import config from "@/data/venue-config.json";
import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";
import { RevealBlock } from "@/components/ui/RevealBlock";

export function LocationContactSection() {
  const whatsappUrl = `https://wa.me/${config.contact.whatsappNumber}?text=${encodeURIComponent(
    "Namaskaram, I would like to schedule a venue visit at Shankar Mahal, Perundurai Road, Erode."
  )}`;

  return (
    <section className="bg-ivory-textured py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <RevealBlock className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-gold font-semibold">
                Location &amp; Contact
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-semibold text-charcoal">
                Visit Us on Perundurai Road
              </h2>
              <OrnamentalDivider className="mt-5 !justify-start" />
            </div>

            <div className="space-y-4 text-sm sm:text-base text-muted">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-maroon shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-charcoal">Address</p>
                  <p>{config.address.full}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-maroon shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-charcoal">Phone</p>
                  <p>
                    Office:{" "}
                    <a
                      href={config.contact.officeHref}
                      className="text-maroon hover:underline"
                    >
                      {config.contact.office}
                    </a>
                    <br />
                    Mobile:{" "}
                    <a
                      href={config.contact.mobileHref}
                      className="text-maroon hover:underline"
                    >
                      {config.contact.mobile}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-maroon shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-charcoal">Email</p>
                  <a
                    href={`mailto:${config.contact.email}`}
                    className="text-maroon hover:underline"
                  >
                    {config.contact.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={config.map.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm bg-maroon px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-maroon-dark"
              >
                Get Directions <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-gold/50 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-charcoal transition-colors hover:border-maroon hover:text-maroon"
              >
                <MessageCircle className="h-4 w-4 text-emerald-700" />
                WhatsApp Enquiry
              </a>
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 rounded-sm border border-gold/50 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-charcoal transition-colors hover:border-maroon hover:text-maroon"
              >
                <CalendarClock className="h-4 w-4 text-maroon" />
                Schedule Venue Visit
              </Link>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.12} className="lg:col-span-7">
            <div className="overflow-hidden rounded-sm border border-gold/35 bg-white shadow-sm">
              <iframe
                title="Shankar Mahal Location Map"
                src={config.map.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[360px] sm:h-[420px] w-full border-0"
              />
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}

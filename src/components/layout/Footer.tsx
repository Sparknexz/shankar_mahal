import Link from "next/link";
import { MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import config from "@/data/venue-config.json";

export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory/90 border-t border-gold/30 pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div>
              <p className="font-serif text-3xl font-semibold text-white">
                {config.brandName}
              </p>
              <p className="text-[11px] uppercase tracking-[0.26em] text-gold-light mt-1">
                Established {config.establishedYear} • Erode
              </p>
            </div>
            <p className="text-sm leading-relaxed text-ivory/75">
              Built by {config.founder} in {config.establishedYear}. A trusted
              landmark on Perundurai Road for traditional marriages, receptions,
              betrothals, and community celebrations.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl text-white mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>
                <Link href="/" className="hover:text-gold-light transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold-light transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-gold-light transition-colors">
                  Facilities &amp; Rooms
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold-light transition-colors">
                  Celebrations Gallery
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-gold-light transition-colors">
                  Availability &amp; Enquiry
                </Link>
              </li>
              <li>
                <Link href="/admin-demo" className="hover:text-gold-light transition-colors">
                  Admin Dashboard Demo
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl text-white mb-4">Our Venues</h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>
                <Link
                  href="/venues"
                  className="hover:text-gold-light transition-colors"
                >
                  All Venues Overview
                </Link>
              </li>
              <li>
                <Link
                  href="/venues/main-marriage-hall"
                  className="hover:text-gold-light transition-colors"
                >
                  Main Marriage Hall (850 Chairs)
                </Link>
              </li>
              <li>
                <Link
                  href="/venues/small-ac-hall"
                  className="hover:text-gold-light transition-colors"
                >
                  Small A/C Hall (200 Seats)
                </Link>
              </li>
              <li>
                <Link
                  href="/venues/shankar-bhavan"
                  className="hover:text-gold-light transition-colors"
                >
                  Shankar Bhavan (150 Capacity)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-xl text-white mb-4">Contact &amp; Location</h3>
            <ul className="space-y-3 text-sm text-ivory/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold-light shrink-0 mt-0.5" />
                <span>{config.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-gold-light shrink-0" />
                <span>
                  <a
                    href={config.contact.officeHref}
                    className="hover:text-gold-light transition-colors"
                  >
                    {config.contact.office}
                  </a>{" "}
                  /{" "}
                  <a
                    href={config.contact.mobileHref}
                    className="hover:text-gold-light transition-colors"
                  >
                    {config.contact.mobile}
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-gold-light shrink-0" />
                <a
                  href={`mailto:${config.contact.email}`}
                  className="hover:text-gold-light transition-colors"
                >
                  {config.contact.email}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={config.map.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs uppercase tracking-wider text-gold-light hover:underline"
                >
                  Open in Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-ivory/60">
          <p>{config.demoNotice}</p>
          <p>
            Concept &amp; Engineering by{" "}
            <a
              href="https://www.sparknexz.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-light hover:underline"
            >
              Sparknexz, Erode
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

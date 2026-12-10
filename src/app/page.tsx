import { HeroSection } from "@/components/home/HeroSection";
import { HeritageSection } from "@/components/home/HeritageSection";
import { VenuesShowcase } from "@/components/home/VenuesShowcase";
import { FacilitiesEditorial } from "@/components/home/FacilitiesEditorial";
import { GalleryShowcase } from "@/components/home/GalleryShowcase";
import { BookingPreview } from "@/components/home/BookingPreview";
import { LocationContactSection } from "@/components/home/LocationContactSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HeritageSection />
      <VenuesShowcase />
      <FacilitiesEditorial />
      <GalleryShowcase compact />
      <BookingPreview />
      <LocationContactSection />
      <FinalCtaSection />
    </>
  );
}

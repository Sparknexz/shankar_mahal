import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { LocationContactSection } from "@/components/home/LocationContactSection";

export const metadata: Metadata = {
  title: "Contact & Location",
  description:
    "Contact Shankar Mahal at #101, Sangu Nagar Corner, Perundurai Road, Erode 638 009. Office +91 424 2273279, Mobile +91 98431 98889.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Perundurai Road • Erode"
        title="Contact & Directions"
        description="Reach Shankar Mahal directly by phone, email, or WhatsApp, or use the map below to plan your visit to our Perundurai Road campus."
      />
      <LocationContactSection />
    </>
  );
}

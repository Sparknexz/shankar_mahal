import { Suspense } from "react";
import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { BookingWizard } from "@/components/booking/BookingWizard";

export const metadata: Metadata = {
  title: "Availability & Booking Enquiry Demo",
  description:
    "Interactive 6-step simulated venue availability calendar and WhatsApp enquiry preview for Shankar Mahal, Erode.",
};

export default function BookingPage() {
  return (
    <>
      <PageBanner
        eyebrow="Interactive Prototype"
        title="Availability & Booking Enquiry"
        description="Experience how families can check hall availability, compare dates, and send structured WhatsApp enquiries in under a minute."
      />
      <section className="bg-ivory pb-20">
        <Suspense
          fallback={
            <div className="mx-auto max-w-5xl px-8 py-16 text-center text-sm text-muted">
              Loading interactive booking prototype...
            </div>
          }
        >
          <BookingWizard />
        </Suspense>
      </section>
    </>
  );
}

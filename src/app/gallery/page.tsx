import type { Metadata } from "next";
import { PageBanner } from "@/components/ui/PageBanner";
import { GalleryShowcase } from "@/components/home/GalleryShowcase";

export const metadata: Metadata = {
  title: "Celebrations Gallery",
  description:
    "Conceptual luxury South Indian wedding venue gallery prepared by Sparknexz for the Shankar Mahal redesign demo.",
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner
        eyebrow="Curated Visuals"
        title="Celebrations Gallery"
        description="Filter by hall or space and click any photograph to inspect in fullscreen. All visuals shown here are clearly labelled conceptual placeholders pending official Shankar Mahal photography."
      />
      <GalleryShowcase hideHeading />
    </>
  );
}

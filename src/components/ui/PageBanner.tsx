import { OrnamentalDivider } from "@/components/ui/OrnamentalDivider";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageBanner({ eyebrow, title, description }: PageBannerProps) {
  return (
    <section className="bg-sand-textured pt-32 pb-16 sm:pt-36 sm:pb-20 border-b border-gold/25 text-center">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="text-xs uppercase tracking-[0.28em] text-gold font-semibold">
          {eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-4xl sm:text-6xl font-semibold text-charcoal leading-[1.08]">
          {title}
        </h1>
        <OrnamentalDivider className="mt-5" />
        <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted">
          {description}
        </p>
      </div>
    </section>
  );
}

import { HeroPhones } from "@/components/hero-phones";
import { StoreBadges } from "@/components/store-badges";
import { siteConfig } from "@/lib/config";

export function HeroSection() {
  const { hero } = siteConfig;

  return (
    <section id="hero" className="w-full relative overflow-hidden">
      <div className="relative flex flex-col items-center w-full px-6">
        <div
          className="absolute inset-0 -z-10 [background:radial-gradient(125%_125%_at_50%_10%,var(--background)_40%,var(--secondary)_100%)]"
          style={{
            maskImage: "linear-gradient(to bottom, black 35%, transparent 95%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 35%, transparent 95%)",
          }}
        />
        <div className="relative z-10 pt-12 md:pt-16 max-w-3xl mx-auto w-full flex flex-col gap-9 items-center">
          <p className="border border-border bg-accent rounded-full text-sm h-8 px-3 flex items-center gap-2">
            {hero.badgeIcon}
            {hero.badge}
          </p>
          <div className="flex flex-col items-center gap-5">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-0.045em] leading-[0.95] text-center text-foreground">
              {hero.title}
              <br />
              <span className="text-foreground/40">{hero.titleMuted}</span>
            </h1>
            <p className="max-w-2xl text-base md:text-lg text-center text-muted-foreground font-medium text-balance leading-relaxed tracking-tight">
              {hero.description}
            </p>
          </div>
          <StoreBadges />
        </div>

        <HeroPhones />
      </div>
    </section>
  );
}

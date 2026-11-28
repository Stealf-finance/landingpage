import { Phone } from "@/components/phone";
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

        <div
          className="relative z-10 mt-14 md:mt-20 flex w-full max-w-4xl items-start justify-center gap-4 md:gap-8"
          style={{
            maskImage: "linear-gradient(to bottom, black 55%, transparent 98%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 55%, transparent 98%)",
          }}
        >
          <Phone
            src="/screens/v2/4-wallet-prive.png"
            alt="Stealf private balance"
            className="hidden sm:block w-[30%] mt-16 md:mt-24"
          />
          <Phone
            src="/screens/v2/1-accueil.png"
            alt="Stealf home screen"
            className="w-[72%] sm:w-[34%]"
            priority
          />
          <Phone
            src="/screens/v2/3b-earn-prive.png"
            alt="Stealf earn screen"
            className="hidden sm:block w-[30%] mt-16 md:mt-24"
          />
        </div>
      </div>
    </section>
  );
}

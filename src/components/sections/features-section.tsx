import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

export function FeaturesSection() {
  const { eyebrow, title, description, items } = siteConfig.featuresSection;

  return (
    <section id="features" className="w-full relative">
      <SectionHeader>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {eyebrow}
        </p>
        <h2 className="text-3xl md:text-4xl font-medium tracking-tighter text-center text-balance pb-1">
          {title}
        </h2>
        <p className="text-muted-foreground text-center text-balance font-medium">
          {description}
        </p>
      </SectionHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ title, description, icon: Icon }, i) => (
          <Reveal
            key={title}
            delay={(i % 4) * 0.06}
            className={cn(
              "flex flex-col gap-3 p-8 border-border",
              i > 0 && "border-t",
              i === 1 && "sm:border-t-0",
              i % 2 === 1 && "sm:border-l",
              "lg:border-t-0",
              i >= 4 && "lg:border-t",
              i % 4 !== 0 && "lg:border-l",
            )}
          >
            <Icon className="size-5 text-foreground/80" strokeWidth={1.6} />
            <h3 className="font-semibold tracking-tight">{title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

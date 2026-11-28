import { Reveal } from "@/components/reveal";
import { Phone } from "@/components/phone";
import { SectionHeader } from "@/components/section-header";
import { siteConfig } from "@/lib/config";
import { ArrowLeftRight, Check } from "lucide-react";

export function HowSection() {
  const { eyebrow, title, description, layers } = siteConfig.howSection;

  return (
    <section id="how" className="w-full relative">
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

      <div className="relative grid grid-cols-1 md:grid-cols-2">
        {layers.map((layer, i) => (
          <div
            key={layer.name}
            className={`flex flex-col overflow-hidden ${i === 0 ? "md:border-r" : "border-t md:border-t-0"}`}
          >
            <Reveal delay={i * 0.1} className="flex flex-col gap-4 p-8 md:p-10">
              <span className="w-fit rounded-full border border-border px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {layer.tag}
              </span>
              <h3 className="text-2xl font-semibold tracking-tight">
                {layer.name}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {layer.description}
              </p>
              <ul className="flex flex-col gap-2">
                {layer.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm">
                    <Check className="size-4 text-foreground/70" strokeWidth={2} />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
            <div
              className="flex justify-center px-10 h-[380px] md:h-[440px]"
              style={{
                maskImage: "linear-gradient(to bottom, black 60%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, black 60%, transparent)",
              }}
            >
              <Phone
                src={layer.image}
                alt={layer.name}
                className="w-[62%] max-w-[300px]"
              />
            </div>
          </div>
        ))}
        <div className="pointer-events-none absolute left-1/2 top-[42%] hidden md:flex size-12 -translate-x-1/2 items-center justify-center rounded-full border border-border bg-background">
          <ArrowLeftRight className="size-5 text-foreground/80" strokeWidth={1.6} />
        </div>
      </div>
    </section>
  );
}

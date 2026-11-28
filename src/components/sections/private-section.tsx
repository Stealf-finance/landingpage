import { Reveal } from "@/components/reveal";
import { Phone } from "@/components/phone";
import { siteConfig } from "@/lib/config";

export function PrivateSection() {
  const { eyebrow, title, description, items, images } =
    siteConfig.privateSection;

  return (
    <section id="private" className="w-full relative overflow-hidden">
      <div className="absolute inset-0 -z-10 [background:radial-gradient(70%_60%_at_80%_40%,var(--secondary)_0%,var(--background)_70%)] opacity-60" />
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 px-8 md:px-14 py-16 md:py-24">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {eyebrow}
            </p>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tighter text-balance">
              {title}
            </h2>
            <p className="text-muted-foreground font-medium text-balance leading-relaxed">
              {description}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {items.map(({ title, description, icon: Icon }, i) => (
              <Reveal
                key={title}
                delay={i * 0.08}
                className="flex flex-col gap-2 rounded-2xl border border-border bg-accent/40 p-5"
              >
                <Icon className="size-5 text-foreground/80" strokeWidth={1.6} />
                <h3 className="font-semibold tracking-tight">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="flex items-start justify-center gap-4 md:gap-6">
          <Phone
            src={images[0]}
            alt="Earn from the private balance"
            className="w-[46%] max-w-[270px]"
          />
          <Phone
            src={images[1]}
            alt="Gift cards paid from the private balance"
            className="w-[46%] max-w-[270px] mt-14"
          />
        </div>
      </div>
    </section>
  );
}

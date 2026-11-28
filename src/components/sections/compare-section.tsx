import { Reveal } from "@/components/reveal";
import { SectionHeader } from "@/components/section-header";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { Check, Minus, X } from "lucide-react";

function Cell({ v }: { v: "yes" | "no" | "some" }) {
  if (v === "yes") return <Check className="mx-auto size-4.5 text-foreground" strokeWidth={2.2} />;
  if (v === "no") return <X className="mx-auto size-4 text-muted-foreground/50" strokeWidth={2} />;
  return <Minus className="mx-auto size-4 text-muted-foreground/70" strokeWidth={2} />;
}

export function CompareSection() {
  const { eyebrow, title, description, columns, rows } = siteConfig.compareSection;

  return (
    <section id="compare" className="w-full relative">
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

      <Reveal className="px-4 md:px-14 py-14 md:py-20">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-border">
          <div className="grid grid-cols-[1.6fr_repeat(3,1fr)] border-b border-border bg-accent/40 text-xs md:text-sm font-medium">
            <div className="p-4" />
            {columns.map((c, i) => (
              <div
                key={c}
                className={cn(
                  "p-4 text-center",
                  i === columns.length - 1 ? "text-foreground bg-foreground/[0.06]" : "text-muted-foreground",
                )}
              >
                {c}
              </div>
            ))}
          </div>
          {rows.map((r) => (
            <div
              key={r.label}
              className="grid grid-cols-[1.6fr_repeat(3,1fr)] items-center border-b border-border last:border-b-0 text-sm"
            >
              <div className="p-4 text-foreground/90">{r.label}</div>
              {r.values.map((v, i) => (
                <div
                  key={i}
                  className={cn("p-4", i === r.values.length - 1 && "h-full flex items-center bg-foreground/[0.06]")}
                >
                  <Cell v={v} />
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-muted-foreground/80">
          <Minus className="inline size-3" /> depends on the provider
        </p>
      </Reveal>
    </section>
  );
}

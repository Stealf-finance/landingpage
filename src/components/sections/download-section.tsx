import { StoreBadges } from "@/components/store-badges";
import { siteConfig } from "@/lib/config";

export function DownloadSection() {
  const { title, description } = siteConfig.downloadSection;

  return (
    <section id="download" className="w-full relative overflow-hidden">
      <div className="absolute inset-0 -z-10 [background:radial-gradient(80%_120%_at_50%_100%,var(--secondary)_0%,var(--background)_65%)] opacity-70" />
      <div className="flex flex-col items-center gap-6 px-8 py-20 md:py-28 text-center">
        <h2 className="text-3xl md:text-5xl font-medium tracking-tighter text-balance">
          {title}
        </h2>
        <p className="max-w-xl text-muted-foreground font-medium text-balance">
          {description}
        </p>
        <StoreBadges />
      </div>
    </section>
  );
}

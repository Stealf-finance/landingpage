import { LinkGrid } from "@/components/link-grid";
import { siteConfig } from "@/lib/config";

export function CompanyShowcase() {
  const { companyShowcase } = siteConfig;
  return (
    <section
      id="company"
      className="flex flex-col items-center justify-center gap-10 pt-20 md:pt-28 w-full relative px-6"
    >
      <p className="text-muted-foreground font-medium">
        Built with
      </p>
      <LinkGrid
        className="grid-cols-2 md:grid-cols-5 [&>a:last-child]:col-span-2 md:[&>a:last-child]:col-span-1"
        items={companyShowcase.companyLogos.map((logo) => ({
          id: logo.id,
          href: logo.href,
          content: logo.logo,
          label: logo.role,
        }))}
      />
    </section>
  );
}

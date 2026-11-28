import { CompanyShowcase } from "@/components/sections/company-showcase";
import { DownloadSection } from "@/components/sections/download-section";
import { FAQSection } from "@/components/sections/faq-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { FooterSection } from "@/components/sections/footer-section";
import { HeroSection } from "@/components/sections/hero-section";
import { HowSection } from "@/components/sections/how-section";
import { PrivateSection } from "@/components/sections/private-section";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center divide-y divide-border min-h-screen w-full">
      <HeroSection />
      <CompanyShowcase />
      <HowSection />
      <PrivateSection />
      <FeaturesSection />
      <FAQSection />
      <DownloadSection />
      <FooterSection />
    </main>
  );
}

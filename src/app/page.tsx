import { CompareSection } from "@/components/CompareSection";
import { ContactSection } from "@/components/ContactSection";
import { FaqSection } from "@/components/FaqSection";
import { FinserveApp } from "@/components/FinserveApp";
import { HeroSection } from "@/components/HeroSection";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { StructuredData } from "@/components/StructuredData";
import { TrustStrip } from "@/components/TrustStrip";
import { WealthLab } from "@/components/WealthLab";

export default function Home() {
  return (
    <>
      <StructuredData />
      <FinserveApp>
        <HeroSection />
        <TrustStrip />
        <WealthLab />
        <ServicesShowcase />
        <CompareSection />
        <FaqSection />
        <ContactSection />
      </FinserveApp>
    </>
  );
}

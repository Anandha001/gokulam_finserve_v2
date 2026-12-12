import { AppProvider } from "@/components/AppProvider";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ServiceDrawer } from "@/components/ServiceDrawer";
import { ServicesShowcase } from "@/components/ServicesShowcase";
import { WealthJourney } from "@/components/WealthJourney";
import { WealthLab } from "@/components/WealthLab";
import { WhyGokulam } from "@/components/WhyGokulam";

export default function Home() {
  return (
    <AppProvider>
      <Navbar />
      <main>
        <HeroSection />
        <WealthLab />
        <ServicesShowcase />
        <WhyGokulam />
        <WealthJourney />
        <ContactSection />
      </main>
      <Footer />
      <ServiceDrawer />
    </AppProvider>
  );
}

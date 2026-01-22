import { HeroSection } from "@/components/sections/Hero";
import { HeroScrolling } from "@/components/sections/HeroScrolling";
import { AboutSection } from "@/components/sections/About";
import { VideoShowcase } from "@/components/sections/VideoShowcase";
import { PropuestaSection } from "@/components/sections/Propuesta";
import { BenefitsSection } from "@/components/sections/Benefits";
import { ContactSection } from "@/components/sections/Contact";
import { FooterSection } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <HeroScrolling />

      {/* Hero original (comentado - puedes elegir cual usar) */}
      {/* <HeroSection /> */}

      <AboutSection />
      <VideoShowcase />
      <PropuestaSection />
      <BenefitsSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}

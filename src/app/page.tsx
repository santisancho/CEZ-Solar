import { HeroSection } from "@/components/sections/Hero";
import { PropuestaSection } from "@/components/sections/Propuesta";
import { AboutSection } from "@/components/sections/About";
import { VideoShowcase } from "@/components/sections/VideoShowcase";
import { BenefitsSection } from "@/components/sections/Benefits";
import { ContactSection } from "@/components/sections/Contact";
import { FooterSection } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <VideoShowcase />
      <PropuestaSection />
      <BenefitsSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}

"use client";

import { useState } from "react";
import { Hero } from "@/components/sections/Hero";
import { StatementSection } from "@/components/sections/Statement";
import { AboutSection } from "@/components/sections/About";
import { MisionVisionSection } from "@/components/sections/MisionVision";
import { ValuesSection } from "@/components/sections/Values";
import { CtaSection } from "@/components/sections/Cta";
import { ContactSection } from "@/components/sections/Contact";
import { FooterSection } from "@/components/sections/Footer";
import { Navbar } from "@/components/layout";

export default function Home() {
  const [showNavbar, setShowNavbar] = useState(false);
  const [heroComplete, setHeroComplete] = useState(false);

  return (
    <>
      <Navbar isVisible={showNavbar} heroComplete={heroComplete} />

      <main>
        <Hero onNavbarVisibilityChange={setShowNavbar} onHeroScrollComplete={setHeroComplete} />
        <StatementSection />
        <MisionVisionSection />
        {/* <AboutSection /> */}
        <ValuesSection />
        <CtaSection />
        <ContactSection />
        <FooterSection />
      </main>
    </>
  );
}

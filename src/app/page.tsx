"use client";

import { useState } from "react";
import { HeroScrolling } from "@/components/sections/HeroScrolling";
import { StatementSection } from "@/components/sections/Statement";
import { AboutSection } from "@/components/sections/About";
import { ValuesSection } from "@/components/sections/Values";
import { CtaSection } from "@/components/sections/Cta";
import { ContactSection } from "@/components/sections/Contact";
import { FooterSection } from "@/components/sections/Footer";
import { Navbar } from "@/components/layout";

export default function Home() {
  const [showNavbar, setShowNavbar] = useState(false);

  return (
    <>
      <Navbar isVisible={showNavbar} />

      <main>
        <HeroScrolling onNavbarVisibilityChange={setShowNavbar} />
        <StatementSection />
        <AboutSection />
        <ValuesSection />
        <CtaSection />
        <ContactSection />
        <FooterSection />
      </main>
    </>
  );
}

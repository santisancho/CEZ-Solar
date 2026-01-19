import { Hero } from '@/components/sections/Hero';
import { Propuesta } from '@/components/sections/Propuesta';
import { About } from '@/components/sections/About';
import { Benefits } from '@/components/sections/Benefits';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <Propuesta />
      <About />
      <Benefits />
      <Contact />
      <Footer />
    </main>
  );
}

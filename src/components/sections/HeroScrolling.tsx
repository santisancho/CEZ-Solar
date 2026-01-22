"use client";

import { useEffect, useRef, forwardRef } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteContent } from "@/config";

const sections = siteContent.heroScrolling.sections;

gsap.registerPlugin(ScrollTrigger);

export const HeroScrolling = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const logoContainerRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<HTMLDivElement[]>([]);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!heroRef.current || !curtainRef.current || !logoContainerRef.current || !slidesRef.current.length) return;

      // Target next section (outside hero) so it can "carry" the hero upward
      const nextSection = heroRef.current?.nextElementSibling as HTMLElement | null;
      if (nextSection) {
        gsap.set(nextSection, { yPercent: 100, zIndex: 60, position: "relative" });
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (sections.length + 1.2)}`,
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
        },
      });

      // Estado inicial
      gsap.set(curtainRef.current, { yPercent: 0 });
      gsap.set(logoContainerRef.current, { opacity: 1 });
      gsap.set(scrollIndicatorRef.current, { opacity: 1, y: 0 });

      // Ocultar indicador de scroll
      tl.to(scrollIndicatorRef.current, { opacity: 0, y: 20, duration: 0.15, ease: "power2.in" }, 0);

      // Logo se desvanece
      tl.to(logoContainerRef.current, { opacity: 0, duration: 0.4, ease: "power2.inOut" }, 0);

      // Cortina se levanta revelando el video
      tl.to(curtainRef.current, { yPercent: -100, duration: 1, ease: "power2.inOut" }, 0.2);

      // Animar las secciones
      slidesRef.current.forEach((slide, index) => {
        const isLast = index === slidesRef.current.length - 1;
        const slideStart = 1.2 + index * 1.3;
        const slideExit = slideStart + 1.0;

        gsap.set(slide, { autoAlpha: 0, y: 80, scale: 0.94 });

        tl.to(
          slide,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: isLast ? "back.out(1.2)" : "power3.out",
          },
          slideStart,
        );

        if (isLast) {
          // Última sección: sube con elasticidad
          tl.to(slide, { y: -35, scale: 1.02, duration: 1, ease: "elastic.out(1, 0.5)" }, slideExit);

          // Parallax invertido: la siguiente sección sube y "lleva" el hero
          if (nextSection) {
            tl.to(nextSection, { yPercent: 0, duration: 1.2, ease: "power2.out" }, slideExit + 0.12);
            // Mover hero un poco para dar sensación de profundidad
            tl.to(heroRef.current, { yPercent: -8, duration: 1.2, ease: "power2.out" }, slideExit + 0.12);
          } else {
            // Fallback: si no existe nextSection, mover el hero (como antes)
            tl.to(heroRef.current, { yPercent: -15, duration: 1.2, ease: "power2.out" }, slideExit + 0.12);
          }
        } else {
          tl.to(slide, { autoAlpha: 0, y: -70, scale: 0.95, duration: 0.5, ease: "power2.in" }, slideExit);
        }
      });

      // Cleanup handled by ctx.revert
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative w-full bg-[#010408]" style={{ minHeight: "100vh" }}>
      {/* Video de fondo */}
      <div className="fixed inset-0 w-full h-screen z-0">
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src="/videos/Solar_Farm_Video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#010408]/40 via-transparent to-[#010408]/60" />
      </div>

      {/* Cortina que se levanta */}
      <div
        ref={curtainRef}
        className="fixed inset-0 z-10 overflow-hidden"
        style={{
          background: "linear-gradient(to bottom, #0a1220 0%, #050913 50%, #020509 100%)",
        }}>
        {/* Textura sutil */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              radial-gradient(1px 1px at 15% 25%, rgba(255,255,255,0.3), transparent),
              radial-gradient(1px 1px at 35% 65%, rgba(255,255,255,0.2), transparent),
              radial-gradient(1px 1px at 55% 15%, rgba(255,255,255,0.3), transparent),
              radial-gradient(1px 1px at 75% 75%, rgba(255,255,255,0.2), transparent),
              radial-gradient(2px 2px at 25% 80%, rgba(217,119,43,0.25), transparent)
            `,
            backgroundSize: "100% 100%",
          }}
        />

        {/* Glow sutil */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, rgba(217,119,43,0.3) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />

        {/* Contenedor del logo */}
        <div ref={logoContainerRef} className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center gap-6">
            {/* Logo SVG */}
            <svg
              viewBox="0 0 280 130"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-[220px] md:w-[280px] lg:w-[360px]"
              style={{ filter: "drop-shadow(0 0 30px rgba(217, 119, 43, 0.4))" }}>
              <defs>
                <linearGradient id="sunGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fbbf24" />
                  <stop offset="50%" stopColor="#d9772b" />
                  <stop offset="100%" stopColor="#b45309" />
                </linearGradient>
                <filter id="logoGlow">
                  <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Sol */}
              <g transform="translate(140, 32)" filter="url(#logoGlow)">
                <circle cx="0" cy="0" r="16" fill="url(#sunGrad)" />
                <g stroke="url(#sunGrad)" strokeWidth="2.2" strokeLinecap="round">
                  <line x1="0" y1="-24" x2="0" y2="-30" />
                  <line x1="0" y1="24" x2="0" y2="30" />
                  <line x1="-24" y1="0" x2="-30" y2="0" />
                  <line x1="24" y1="0" x2="30" y2="0" />
                  <line x1="-17" y1="-17" x2="-22" y2="-22" />
                  <line x1="17" y1="-17" x2="22" y2="-22" />
                  <line x1="-17" y1="17" x2="-22" y2="22" />
                  <line x1="17" y1="17" x2="22" y2="22" />
                </g>
              </g>

              {/* Texto principal */}
              <text
                x="140"
                y="90"
                textAnchor="middle"
                fontFamily="system-ui, -apple-system, sans-serif"
                fontSize="32"
                fontWeight="700"
                fill="white"
                letterSpacing="0.12em"
                filter="url(#logoGlow)">
                PFZ SOLAR
              </text>

              {/* Subtítulo */}
              <text
                x="140"
                y="112"
                textAnchor="middle"
                fontFamily="system-ui, -apple-system, sans-serif"
                fontSize="9"
                fontWeight="400"
                fill="#94a3b8"
                letterSpacing="0.35em">
                PARQUE FOTOVOLTAICO ZÁRATE
              </text>
            </svg>

            {/* Tagline */}
            <p className="text-white/50 text-sm tracking-[0.3em] uppercase font-light">Energía que transforma</p>
          </div>
        </div>

        {/* Indicador de scroll */}
        <div
          ref={scrollIndicatorRef}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white/50">
          <span className="text-xs uppercase tracking-[0.25em] font-light">Scroll</span>
          <div className="relative w-6 h-10 rounded-full border border-white/25 flex justify-center">
            <div className="absolute top-2 w-1 h-2 rounded-full bg-amber-400/70 animate-bounce" />
          </div>
        </div>
      </div>

      {/* Secciones de contenido */}
      <div className="relative z-20">
        {sections.map((section, index) => (
          <HeroSlide
            key={section.id}
            section={section}
            index={index}
            ref={(el) => {
              if (el) slidesRef.current[index] = el;
            }}
          />
        ))}
      </div>
    </section>
  );
};

interface HeroSlideProps {
  section: (typeof sections)[number];
  index: number;
}

const HeroSlide = forwardRef<HTMLDivElement, HeroSlideProps>(({ section, index }, ref) => {
  return (
    <div
      ref={ref}
      className="fixed inset-0 w-full h-screen flex items-center justify-center px-6 md:px-12 text-center pointer-events-auto"
      style={{
        zIndex: sections.length - index + 20,
        willChange: "transform, opacity",
        opacity: 0,
        transform: "translateY(20px)",
      }}>
      <div className="relative max-w-4xl mx-auto">
        {"subtitle" in section && section.subtitle && (
          <p
            className="mb-6 text-xs md:text-sm uppercase tracking-[0.45em] text-amber-400/90 font-medium"
            style={{ textShadow: "0 1px 0 rgba(0,0,0,0.6)" }}>
            {section.subtitle}
          </p>
        )}

        <h1
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-[1.15] text-white"
          style={{
            textShadow: "0 2px 0 rgba(0,0,0,0.6), 0 8px 30px rgba(0,0,0,0.7)",
            WebkitFontSmoothing: "antialiased",
          }}>
          {section.title}
        </h1>

        {"description" in section && section.description && (
          <p
            className="mt-6 md:mt-8 text-base md:text-lg lg:text-xl text-white/75 font-light max-w-2xl mx-auto leading-relaxed"
            style={{ textShadow: "0 1px 0 rgba(0,0,0,0.55), 0 6px 18px rgba(0,0,0,0.5)" }}>
            {section.description}
          </p>
        )}

        {"ctaText" in section && "ctaLink" in section && section.ctaText && section.ctaLink && (
          <a
            href={section.ctaLink}
            className="group inline-flex items-center gap-4 mt-10 md:mt-12 px-8 py-4 
                     text-sm uppercase tracking-[0.22em] text-white font-medium
                     border border-white/20 rounded-full
                     bg-white/5 backdrop-blur-sm
                     hover:bg-white/10 hover:border-amber-400/50
                     transition-all duration-500 ease-out">
            {section.ctaText}
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        )}
      </div>

      {index === 0 && (
        <div className="absolute bottom-8 md:bottom-12 right-8 md:right-12 flex items-center gap-3 text-white/40">
          <span className="hidden md:inline text-xs uppercase tracking-widest font-light">Scroll</span>
          <ArrowDown size={18} className="animate-bounce" />
        </div>
      )}
    </div>
  );
});

HeroSlide.displayName = "HeroSlide";

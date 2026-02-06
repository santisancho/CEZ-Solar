"use client";

import { useRef, useState, useCallback } from "react";
import { siteContent, themeConfig } from "@/config";
import { useLoaderProgress, useHeroScroll } from "@/hooks";
import { HeroCurtain, HeroSlide, HeroStats } from "@/components/hero";
import { ScrollIndicator } from "@/components/ui/ScrollIndicator";

interface HeroProps {
  /** Callback cuando cambia visibilidad del navbar */
  onNavbarVisibilityChange?: (visible: boolean) => void;
  /** Callback cuando se completa el scroll del hero */
  onHeroScrollComplete?: (complete: boolean) => void;
}

/**
 * Sección Hero principal con:
 * - Cortina de carga animada
 * - Video de fondo con overlays
 * - Slides de contenido controladas por scroll (GSAP ScrollTrigger)
 * - Estadísticas con contadores animados
 *
 * Compone sub-componentes modulares y delega animaciones a hooks.
 */
export const Hero = ({ onNavbarVisibilityChange, onHeroScrollComplete }: HeroProps) => {
  const { hero } = siteContent;
  const { colors } = themeConfig;

  // Estado local
  const [isLoading, setIsLoading] = useState(true);
  const [animateStats, setAnimateStats] = useState(false);

  // Progreso del loader
  const { progress, loadingComplete } = useLoaderProgress();

  // Refs para elementos animados
  const heroRef = useRef<HTMLElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<HTMLDivElement[]>([]);

  // Callbacks estables para el hook de scroll
  const handleRevealComplete = useCallback(() => setIsLoading(false), []);
  const handleAnimateStats = useCallback(() => setAnimateStats(true), []);

  // Hook que maneja todas las animaciones (reveal + scroll)
  useHeroScroll({
    heroRef,
    curtainRef,
    logoRef,
    scrollIndicatorRef,
    statsRef,
    slidesRef,
    isLoading,
    loadingComplete,
    slideCount: hero.slides.length,
    onRevealComplete: handleRevealComplete,
    onAnimateStats: handleAnimateStats,
    onNavbarVisibilityChange,
    onHeroScrollComplete,
  });

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative w-full"
      style={{ minHeight: "100vh", backgroundColor: colors.background.light }}>
      {/* Video de fondo con bordes redondeados y espacio para header */}
      <div className="fixed inset-0 w-full h-screen z-0 pt-20 md:pt-24 px-3 pb-3 md:px-4 md:pb-4">
        <div
          className="relative w-full h-full overflow-hidden"
          style={{
            borderRadius: "24px",
            boxShadow: "0 0 0 1px rgba(255,255,255,0.1), 0 25px 50px -12px rgba(0,0,0,0.5)",
          }}>
          <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
            <source src={hero.backgroundVideo} type="video/mp4" />
          </video>

          {/* Overlays de gradiente */}
          <div
            className="absolute inset-0"
            style={{
              background: `
                linear-gradient(90deg,
                  ${colors.secondary.orange}35 0%,
                  ${colors.secondary.orange}20 40%,
                  ${colors.secondary.orange}35 100%
                ),
                linear-gradient(180deg,
                  ${colors.primary.main}70 0%,
                  ${colors.primary.main}20 45%,
                  transparent 75%
                ),
                radial-gradient(ellipse 70% 55% at 30% 40%, ${colors.secondary.green}15 0%, transparent 60%),
                radial-gradient(ellipse 60% 45% at 70% 35%, ${colors.secondary.orange}12 0%, transparent 65%)
              `,
            }}
          />

          {/* Viñeta */}
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse 120% 120% at 50% 50%, transparent 50%, ${colors.primary.main}60 100%)`,
            }}
          />
        </div>
      </div>

      {/* Cortina de carga */}
      <HeroCurtain
        ref={curtainRef}
        progress={progress}
        isLoading={isLoading}
        loadingComplete={loadingComplete}
        logoRef={logoRef}
      />

      {/* Slides de contenido */}
      <div className="relative z-20">
        {hero.slides.map((slide, index) => (
          <HeroSlide
            key={slide.id}
            slide={slide}
            index={index}
            totalSlides={hero.slides.length}
            ref={(el) => {
              if (el) slidesRef.current[index] = el;
            }}
          />
        ))}
      </div>

      {/* Indicador de scroll */}
      {/* <ScrollIndicator
        ref={scrollIndicatorRef}
        text={hero.scrollIndicator.text}
        className="fixed bottom-12 md:bottom-16 left-8 md:left-16 lg:left-24 z-30"
        style={{ opacity: loadingComplete ? 1 : 0, transition: "opacity 0.5s ease-out" } as React.CSSProperties}
      /> */}

      {/* Estadísticas */}
      <HeroStats ref={statsRef} shouldAnimate={animateStats} />
    </section>
  );
};

"use client";

import { forwardRef } from "react";
import { themeConfig } from "@/config";

/** Estructura de datos de una slide del Hero */
export interface HeroSlideData {
  id: string;
  title: string;
  description?: string;
  cta?: {
    primary?: { text: string; href: string };
    secondary?: { text: string; href: string };
  };
}

interface HeroSlideProps {
  /** Datos de la slide */
  slide: HeroSlideData;
  /** Índice para calcular z-index */
  index: number;
  /** Total de slides */
  totalSlides: number;
}

/**
 * Slide individual del Hero con título, descripción y CTAs.
 * Usa forwardRef para que GSAP pueda animar su aparición/desaparición.
 */
export const HeroSlide = forwardRef<HTMLDivElement, HeroSlideProps>(({ slide, index, totalSlides }, ref) => {
  const { colors } = themeConfig;

  return (
    <div
      ref={ref}
      className="fixed inset-0 w-full h-screen flex items-center px-6 md:px-12 lg:px-20 pointer-events-auto"
      style={{
        zIndex: totalSlides - index + 20,
        willChange: "transform, opacity",
        opacity: 0,
        transform: "translateY(20px)",
      }}>
      <div className="relative w-full max-w-7xl mx-auto">
        <div className="max-w-3xl">
          {/* Título principal */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.95] tracking-tight uppercase"
            style={{
              color: colors.background.light,
              textShadow: `0 2px 10px ${colors.primary.main}60, 0 4px 25px ${colors.primary.main}30`,
              whiteSpace: "pre-line",
            }}>
            {slide.title}
          </h1>

          {/* Descripción */}
          {slide.description && (
            <p
              className="mt-6 md:mt-8 text-base md:text-lg lg:text-xl max-w-xl leading-relaxed"
              style={{
                color: colors.background.light,
                textShadow: `0 1px 6px ${colors.primary.main}40`,
              }}>
              {slide.description}
            </p>
          )}

          {/* Botones CTA */}
          {slide.cta && (
            <div className="flex flex-wrap gap-4 mt-10 md:mt-12">
              {slide.cta.primary && (
                <a
                  href={slide.cta.primary.href}
                  className="group inline-flex items-center gap-3 px-8 py-4 
                           text-white font-medium rounded-full
                           transition-all duration-300 ease-out
                           hover:-translate-y-0.5 hover:shadow-xl"
                  style={{
                    backgroundColor: colors.secondary.orange,
                    boxShadow: `0 10px 40px ${colors.secondary.orange}66`,
                  }}>
                  {slide.cta.primary.text}
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              )}
              {slide.cta.secondary && (
                <a
                  href={slide.cta.secondary.href}
                  className="group inline-flex items-center gap-3 px-8 py-4 
                           text-white font-medium rounded-full
                           bg-white/10 backdrop-blur-sm border border-white/20
                           hover:bg-white/20
                           transition-all duration-300 ease-out">
                  {slide.cta.secondary.text}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

HeroSlide.displayName = "HeroSlide";

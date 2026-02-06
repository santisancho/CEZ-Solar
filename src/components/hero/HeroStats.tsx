"use client";

import { forwardRef } from "react";
import { siteContent, themeConfig } from "@/config";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

interface HeroStatsProps {
  /** Controla cuándo inician las animaciones de contadores */
  shouldAnimate: boolean;
}

/**
 * Panel de estadísticas del Hero.
 * Muestra métricas clave con contadores animados.
 * Los datos vienen de `about.stats` en la configuración.
 */
export const HeroStats = forwardRef<HTMLDivElement, HeroStatsProps>(({ shouldAnimate }, ref) => {
  const { about } = siteContent;
  const { colors, typography } = themeConfig;

  return (
    <div
      ref={ref}
      className="fixed bottom-12 md:bottom-16 right-8 md:right-16 lg:right-24 z-30 
                 flex items-end gap-6 md:gap-10 lg:gap-12"
      style={{ opacity: 0 }}>
      {about.stats.map((stat, index) => (
        <div key={stat.label} className="text-right">
          <div className="flex items-baseline justify-end gap-0.5">
            <span
              className="text-2xl md:text-3xl lg:text-4xl font-bold text-white"
              style={{
                fontFamily: typography.fonts.display,
                textShadow: "0 2px 10px rgba(0,0,0,0.3)",
              }}>
              <AnimatedCounter value={stat.value} shouldAnimate={shouldAnimate} duration={1.5 + index * 0.2} />
            </span>
            {stat.suffix && (
              <span className="text-base md:text-lg lg:text-xl font-medium" style={{ color: colors.secondary.orange }}>
                {stat.suffix}
              </span>
            )}
          </div>
          <span className="text-[10px] md:text-xs text-white/60 uppercase tracking-wider">{stat.label}</span>
        </div>
      ))}
    </div>
  );
});

HeroStats.displayName = "HeroStats";

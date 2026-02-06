"use client";

import { forwardRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteContent, themeConfig } from "@/config";

interface HeroCurtainProps {
  /** Progreso de carga 0-100 */
  progress: number;
  /** Si está en proceso de carga */
  isLoading: boolean;
  /** Si la carga terminó (para mostrar texto final) */
  loadingComplete: boolean;
  /** Ref al logo para animación externa */
  logoRef: React.RefObject<HTMLDivElement>;
}

const TOTAL_PIPS = 10;

/**
 * Cortina de carga del Hero con logo, barra de progreso estilo batería,
 * y efectos visuales de marca. Se levanta al completar la carga.
 */
export const HeroCurtain = forwardRef<HTMLDivElement, HeroCurtainProps>(
  ({ progress, isLoading, loadingComplete, logoRef }, ref) => {
    const { loader } = siteContent;
    const { colors, typography } = themeConfig;
    const filledPips = Math.floor((progress / 100) * TOTAL_PIPS);

    // Texto del tagline: pulsa mientras carga, fijo al completar
    const taglineText = loadingComplete ? loader.completeText : loader.loadingText;

    return (
      <div ref={ref} className="fixed inset-0 z-10 overflow-hidden p-3 md:p-4">
        <div
          className="relative w-full h-full overflow-hidden"
          style={{
            borderRadius: "24px",
            backgroundColor: colors.secondary.green,
          }}>
          {/* Gradiente radial sutil con toque de naranja */}
          <div
            className="absolute inset-0"
            style={{
              background: `
                radial-gradient(ellipse 80% 60% at 30% 80%, ${colors.secondary.orange}15 0%, transparent 50%),
                radial-gradient(ellipse 60% 50% at 70% 20%, ${colors.secondary.orange}10 0%, transparent 40%),
                radial-gradient(ellipse 100% 100% at 50% 50%, transparent 0%, rgba(0,0,0,0.2) 100%)
              `,
            }}
          />

          {/* Textura de ruido sutil - alta resolución */}
          <div
            className="absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' numOctaves='5' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
              backgroundSize: "200px 200px",
            }}
          />

          {/* Contenedor del logo */}
          <div ref={logoRef} className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center gap-6">
              {/* Logo SVG */}
              <svg
                viewBox="0 0 280 130"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-[220px] md:w-[280px] lg:w-[360px]"
                style={{ filter: `drop-shadow(0 0 30px ${colors.secondary.orange}66)` }}>
                <defs>
                  <linearGradient id="sunGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#fbbf24" />
                    <stop offset="50%" stopColor={colors.secondary.orange} />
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

                {/* Sol con rayos */}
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

                {/* Texto de marca */}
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
                  {loader.brand}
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
                  {loader.tagline.toUpperCase()}
                </text>
              </svg>

              {/* Tagline animado */}
              <motion.p
                className="text-white/50 text-sm tracking-[0.3em] uppercase font-light h-5"
                animate={isLoading && !loadingComplete ? { opacity: [0.4, 0.8, 0.4] } : { opacity: 1 }}
                transition={isLoading && !loadingComplete ? { duration: 2, repeat: Infinity } : { duration: 0.5 }}>
                {taglineText}
              </motion.p>

              {/* Barra de progreso estilo batería */}
              <div className="h-16 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  {isLoading && (
                    <motion.div
                      key="loader"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4 }}
                      className="flex flex-col items-center gap-4">
                      {/* Contenedor de batería */}
                      <div
                        className="relative flex items-center"
                        style={{
                          padding: "4px",
                          border: "2px solid rgba(255, 255, 255, 0.3)",
                          borderRadius: "6px",
                          background: "rgba(0, 0, 0, 0.3)",
                          backdropFilter: "blur(10px)",
                        }}>
                        {/* Celdas de batería */}
                        <div className="flex items-center gap-[3px]">
                          {Array.from({ length: TOTAL_PIPS }).map((_, index) => {
                            const isFilled = index < filledPips;
                            return (
                              <motion.div
                                key={index}
                                animate={{
                                  opacity: isFilled ? 1 : 0.2,
                                  background: isFilled
                                    ? `linear-gradient(180deg, ${colors.secondary.orange} 0%, #b45309 100%)`
                                    : "rgba(255, 255, 255, 0.1)",
                                }}
                                transition={{ duration: 0.15 }}
                                style={{
                                  width: "16px",
                                  height: "24px",
                                  borderRadius: "2px",
                                  boxShadow: isFilled
                                    ? `0 0 8px ${colors.secondary.orange}60, inset 0 1px 0 rgba(255,255,255,0.3)`
                                    : "inset 0 1px 0 rgba(255,255,255,0.05)",
                                }}
                              />
                            );
                          })}
                        </div>

                        {/* Punta de batería */}
                        <div
                          style={{
                            width: "4px",
                            height: "12px",
                            marginLeft: "3px",
                            borderRadius: "0 2px 2px 0",
                            background: "rgba(255, 255, 255, 0.3)",
                          }}
                        />
                      </div>

                      {/* Contador de porcentaje */}
                      <span
                        className="text-lg font-bold tabular-nums"
                        style={{
                          color: colors.secondary.orange,
                          textShadow: `0 0 20px ${colors.secondary.orange}60`,
                          fontFamily: typography.fonts.display,
                        }}>
                        {progress}%
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
);

HeroCurtain.displayName = "HeroCurtain";

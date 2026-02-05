"use client";

import { useEffect, useRef, forwardRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteContent, themeConfig } from "@/config";

const sections = siteContent.heroScrolling.sections;

gsap.registerPlugin(ScrollTrigger);

interface HeroScrollingProps {
  onNavbarVisibilityChange?: (visible: boolean) => void;
}

export const HeroScrolling = ({ onNavbarVisibilityChange }: HeroScrollingProps) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const logoContainerRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<HTMLDivElement[]>([]);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const heroScrollIndicatorRef = useRef<HTMLDivElement>(null);
  const heroStatsRef = useRef<HTMLDivElement>(null);
  const onNavbarVisibilityChangeRef = useRef(onNavbarVisibilityChange);

  // Loader state
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [loadingComplete, setLoadingComplete] = useState(false);

  // Keep the ref updated
  useEffect(() => {
    onNavbarVisibilityChangeRef.current = onNavbarVisibilityChange;
  }, [onNavbarVisibilityChange]);

  // Loader progress effect
  useEffect(() => {
    const duration = siteContent.loader.duration;
    const interval = 20;
    const increment = 100 / (duration / interval);
    let currentProgress = 0;

    const updateProgress = () => {
      currentProgress += increment;

      if (currentProgress < 100) {
        const displayProgress = Math.min(Math.floor(currentProgress + Math.random() * 2), 100);
        setProgress(displayProgress);
        setTimeout(updateProgress, interval);
      } else {
        setProgress(100);
        setTimeout(() => {
          setLoadingComplete(true);
          setTimeout(() => setIsLoading(false), 800);
        }, 500);
      }
    };

    const timer = setTimeout(updateProgress, 300);
    return () => clearTimeout(timer);
  }, []);

  // GSAP scroll animation - only starts after loading is complete
  useEffect(() => {
    if (isLoading) return;

    const ctx = gsap.context(() => {
      if (!heroRef.current || !curtainRef.current || !logoContainerRef.current || !slidesRef.current.length) return;

      // Target next section (outside hero) so it can "carry" the hero upward
      const nextSection = heroRef.current?.nextElementSibling as HTMLElement | null;
      if (nextSection) {
        gsap.set(nextSection, { yPercent: 100, zIndex: 60, position: "relative" });
      }

      // Track navbar visibility state
      let navbarVisible = false;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (sections.length + 1.2)}`,
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            // Show navbar only when scroll is past 95%, hide when scrolling back
            const shouldShowNavbar = self.progress > 0.95;
            if (shouldShowNavbar !== navbarVisible && onNavbarVisibilityChangeRef.current) {
              navbarVisible = shouldShowNavbar;
              onNavbarVisibilityChangeRef.current(shouldShowNavbar);
            }
          },
        },
      });

      // Estado inicial
      gsap.set(curtainRef.current, { yPercent: 0 });
      gsap.set(logoContainerRef.current, { opacity: 1 });
      gsap.set(scrollIndicatorRef.current, { opacity: 1, y: 0 });
      gsap.set(heroStatsRef.current, { opacity: 0, y: 30 });

      // Ocultar indicador de scroll
      tl.to(scrollIndicatorRef.current, { opacity: 0, y: 20, duration: 0.15, ease: "power2.in" }, 0);

      // Ocultar el indicador de scroll del hero principal
      tl.to(heroScrollIndicatorRef.current, { opacity: 0, y: 20, duration: 0.25, ease: "power2.in" }, 0);

      // Logo se desvanece
      tl.to(logoContainerRef.current, { opacity: 0, duration: 0.4, ease: "power2.inOut" }, 0);

      // Cortina se levanta revelando el video
      tl.to(curtainRef.current, { yPercent: -100, duration: 1, ease: "power2.inOut" }, 0.2);

      // Mostrar estadísticas cuando la cortina se levanta (junto con la primera slide)
      tl.to(heroStatsRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 1.2);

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
  }, [isLoading]);

  // Calculate how many pips should be filled (10 total pips)
  const totalPips = 10;
  const filledPips = Math.floor((progress / 100) * totalPips);

  return (
    <>
      <section
        id="inicio"
        ref={heroRef}
        className="relative w-full"
        style={{ minHeight: "100vh", backgroundColor: themeConfig.colors.background.light }}>
        {/* Video de fondo con borde redondeado estilo Ecolite */}
        <div className="fixed inset-0 w-full h-screen z-0 p-3 md:p-4">
          <div
            className="relative w-full h-full overflow-hidden"
            style={{
              borderRadius: "24px",
              boxShadow: "0 0 0 1px rgba(255,255,255,0.1), 0 25px 50px -12px rgba(0,0,0,0.5)",
            }}>
            <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
              <source src="/videos/Solar_Farm_Video.mp4" type="video/mp4" />
            </video>
            {/* Overlay gradiente para integración moderna */}
            <div
              className="absolute inset-0"
              style={{
                background: `
                  linear-gradient(180deg, 
                    ${themeConfig.colors.primary.main}70 0%, 
                    transparent 35%, 
                    transparent 55%, 
                    ${themeConfig.colors.primary.main}90 100%
                  ),
                  linear-gradient(90deg, 
                    ${themeConfig.colors.primary.main}50 0%, 
                    transparent 60%
                  )
                `,
              }}
            />
            {/* Viñeta suave */}
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(ellipse 120% 120% at 50% 50%, transparent 50%, ${themeConfig.colors.primary.main}60 100%)`,
              }}
            />
          </div>
        </div>

        {/* Cortina que se levanta - Modern gradient con colores de marca */}
        <div ref={curtainRef} className="fixed inset-0 z-10 overflow-hidden p-3 md:p-4">
          <div
            className="relative w-full h-full overflow-hidden"
            style={{
              borderRadius: "24px",
              background: `
                linear-gradient(135deg, 
                  #040810 0%, 
                  ${themeConfig.colors.primary.main} 25%, 
                  #0a1825 50%, 
                  ${themeConfig.colors.primary.main} 75%, 
                  #040810 100%
                )
              `,
            }}>
            {/* Gradient orbs for depth - usando colores de marca */}
            <div
              className="absolute top-0 left-0 w-full h-full"
              style={{
                background: `
                radial-gradient(ellipse 80% 50% at 50% 120%, ${themeConfig.colors.secondary.green}25 0%, transparent 50%),
                radial-gradient(ellipse 60% 40% at 20% 80%, ${themeConfig.colors.primary.main}40 0%, transparent 50%),
                radial-gradient(ellipse 60% 40% at 80% 80%, ${themeConfig.colors.secondary.green}20 0%, transparent 50%)
              `,
              }}
            />

            {/* Animated glow orb - verde de marca */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.15, 0.25, 0.15],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
              style={{
                background: `radial-gradient(circle, ${themeConfig.colors.secondary.green}50 0%, ${themeConfig.colors.primary.main}30 40%, transparent 70%)`,
                filter: "blur(60px)",
              }}
            />

            {/* Secondary accent glow (orange brand color) */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/4 w-[400px] h-[400px] rounded-full"
              style={{
                background: `radial-gradient(circle, ${themeConfig.colors.secondary.orange}40 0%, transparent 60%)`,
                filter: "blur(80px)",
              }}
            />

            {/* Subtle noise texture */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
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
                    CEZ SOLAR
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
                    CENTRAL ENERGÉTICA ZÁRATE
                  </text>
                </svg>

                {/* Tagline - siempre visible, mismo layout */}
                <motion.p
                  className="text-white/50 text-sm tracking-[0.3em] uppercase font-light h-5"
                  animate={isLoading ? { opacity: [0.4, 0.8, 0.4] } : { opacity: 1 }}
                  transition={isLoading ? { duration: 2, repeat: Infinity } : { duration: 0.5 }}>
                  {isLoading ? "Cargando energía..." : "Energía que transforma"}
                </motion.p>

                {/* Battery-style Progress Bar - fixed height container */}
                <div className="h-16 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    {isLoading ? (
                      <motion.div
                        key="loader"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.4 }}
                        className="flex flex-col items-center gap-4">
                        {/* Battery container with border */}
                        <div
                          className="relative flex items-center"
                          style={{
                            padding: "4px",
                            border: "2px solid rgba(255, 255, 255, 0.3)",
                            borderRadius: "6px",
                            background: "rgba(0, 0, 0, 0.3)",
                            backdropFilter: "blur(10px)",
                          }}>
                          {/* Battery cells */}
                          <div className="flex items-center gap-[3px]">
                            {Array.from({ length: totalPips }).map((_, index) => {
                              const isFilled = index < filledPips;

                              return (
                                <motion.div
                                  key={index}
                                  initial={{ opacity: 0.3 }}
                                  animate={{
                                    opacity: isFilled ? 1 : 0.2,
                                    background: isFilled
                                      ? `linear-gradient(180deg, ${themeConfig.colors.secondary.orange} 0%, #b45309 100%)`
                                      : "rgba(255, 255, 255, 0.1)",
                                  }}
                                  transition={{ duration: 0.15 }}
                                  style={{
                                    width: "16px",
                                    height: "24px",
                                    borderRadius: "2px",
                                    boxShadow: isFilled
                                      ? `0 0 8px ${themeConfig.colors.secondary.orange}60, inset 0 1px 0 rgba(255,255,255,0.3)`
                                      : "inset 0 1px 0 rgba(255,255,255,0.05)",
                                  }}
                                />
                              );
                            })}
                          </div>

                          {/* Battery tip */}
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

                        {/* Percentage counter */}
                        <div className="flex items-center gap-2">
                          <span
                            className="text-lg font-bold tabular-nums"
                            style={{
                              color: themeConfig.colors.secondary.orange,
                              textShadow: `0 0 20px ${themeConfig.colors.secondary.orange}60`,
                              fontFamily: themeConfig.typography.fonts.display,
                            }}>
                            {progress}%
                          </span>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>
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

        {/* Scroll indicator fijo - esquina inferior izquierda del contenido */}
        <div
          ref={heroScrollIndicatorRef}
          className="fixed bottom-12 md:bottom-16 left-8 md:left-16 lg:left-24 z-30 flex items-center gap-3 text-white/60"
          style={{
            opacity: loadingComplete ? 1 : 0,
            transition: "opacity 0.5s ease-out",
          }}>
          <div className="relative w-5 h-8 rounded-full border border-white/40 flex justify-center">
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-1.5 w-1 h-1.5 rounded-full"
              style={{ backgroundColor: themeConfig.colors.secondary.orange }}
            />
          </div>
          <span className="text-xs uppercase tracking-[0.2em] font-light">Scroll</span>
        </div>

        {/* Estadísticas fijas en la parte inferior derecha - controladas por GSAP */}
        <div
          ref={heroStatsRef}
          className="fixed bottom-12 md:bottom-16 right-8 md:right-16 lg:right-24 z-30 flex items-end gap-6 md:gap-10 lg:gap-12"
          style={{ opacity: 0 }}>
          {siteContent.about.stats.map((stat, index) => (
            <div key={index} className="text-right">
              <div className="flex items-baseline justify-end gap-0.5">
                <span
                  className="text-2xl md:text-3xl lg:text-4xl font-bold text-white"
                  style={{
                    fontFamily: themeConfig.typography.fonts.display,
                    textShadow: "0 2px 10px rgba(0,0,0,0.3)",
                  }}>
                  {stat.value.toLocaleString()}
                </span>
                {stat.suffix && (
                  <span
                    className="text-base md:text-lg lg:text-xl font-medium"
                    style={{ color: themeConfig.colors.secondary.orange }}>
                    {stat.suffix}
                  </span>
                )}
              </div>
              <span className="text-[10px] md:text-xs text-white/60 uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>
    </>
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
      className="fixed inset-0 w-full h-screen flex items-center px-6 md:px-12 lg:px-20 pointer-events-auto"
      style={{
        zIndex: sections.length - index + 20,
        willChange: "transform, opacity",
        opacity: 0,
        transform: "translateY(20px)",
      }}>
      <div className="relative w-full max-w-7xl mx-auto">
        {/* Layout: texto a la izquierda */}
        <div className="max-w-3xl">
          {/* Título grande */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[0.95] tracking-tight"
            style={{
              textShadow: "0 2px 10px rgba(0,0,0,0.4), 0 4px 25px rgba(0,0,0,0.2)",
              whiteSpace: "pre-line",
            }}>
            {section.title}
          </h1>

          {/* Descripción */}
          {"description" in section && section.description && (
            <p
              className="mt-6 md:mt-8 text-base md:text-lg lg:text-xl text-white/85 max-w-xl leading-relaxed"
              style={{
                textShadow: "0 1px 4px rgba(0,0,0,0.3)",
              }}>
              {section.description}
            </p>
          )}

          {/* CTAs */}
          {"ctaText" in section && "ctaLink" in section && section.ctaText && section.ctaLink && (
            <div className="flex flex-wrap gap-4 mt-10 md:mt-12">
              <a
                href={section.ctaLink}
                className="group inline-flex items-center gap-3 px-8 py-4 
                         text-white font-medium rounded-full
                         bg-[#d9772b] hover:bg-[#c46a24]
                         transition-all duration-300 ease-out
                         hover:-translate-y-0.5 hover:shadow-xl"
                style={{ boxShadow: "0 10px 40px rgba(217, 119, 43, 0.4)" }}>
                {section.ctaText}
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#contacto"
                className="group inline-flex items-center gap-3 px-8 py-4 
                         text-white font-medium rounded-full
                         bg-white/10 backdrop-blur-sm border border-white/20
                         hover:bg-white/20
                         transition-all duration-300 ease-out">
                Contactar
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

HeroSlide.displayName = "HeroSlide";

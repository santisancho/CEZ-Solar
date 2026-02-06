"use client";

import { useEffect, useRef, RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface UseHeroScrollOptions {
  // Refs a los elementos del DOM
  heroRef: RefObject<HTMLElement | null>;
  curtainRef: RefObject<HTMLDivElement | null>;
  logoRef: RefObject<HTMLDivElement | null>;
  scrollIndicatorRef: RefObject<HTMLDivElement | null>;
  statsRef: RefObject<HTMLDivElement | null>;
  slidesRef: RefObject<HTMLDivElement[]>;

  // Estado del loader
  isLoading: boolean;
  loadingComplete: boolean;

  // Cantidad de slides para calcular scroll
  slideCount: number;

  // Callbacks
  onRevealComplete: () => void;
  onAnimateStats: () => void;
  onNavbarVisibilityChange?: (visible: boolean) => void;
  onHeroScrollComplete?: (complete: boolean) => void;
}

/**
 * Hook que maneja todas las animaciones del Hero:
 * 1. Fase de revelación: cortina sube, logo desaparece, primera slide aparece
 * 2. Fase de scroll: slides transicionan con scroll, sección fija (pinned)
 */
export const useHeroScroll = ({
  heroRef,
  curtainRef,
  logoRef,
  scrollIndicatorRef,
  statsRef,
  slidesRef,
  isLoading,
  loadingComplete,
  slideCount,
  onRevealComplete,
  onAnimateStats,
  onNavbarVisibilityChange,
  onHeroScrollComplete,
}: UseHeroScrollOptions) => {
  // Refs estables para callbacks (evita closures obsoletas en ScrollTrigger)
  const onNavbarChangeRef = useRef(onNavbarVisibilityChange);
  const onHeroCompleteRef = useRef(onHeroScrollComplete);
  const revealTriggeredRef = useRef(false);

  // Actualizar refs cuando cambian los callbacks
  useEffect(() => {
    onNavbarChangeRef.current = onNavbarVisibilityChange;
    onHeroCompleteRef.current = onHeroScrollComplete;
  }, [onNavbarVisibilityChange, onHeroScrollComplete]);

  // Fase 1: Animación de revelación automática después del loading
  useEffect(() => {
    if (!loadingComplete || revealTriggeredRef.current) return;
    revealTriggeredRef.current = true;

    // Esperar 1 segundo después del loading para comenzar reveal
    const revealTimer = setTimeout(() => {
      const tl = gsap.timeline({ onComplete: onRevealComplete });

      // Logo se desvanece
      if (logoRef.current) {
        tl.to(logoRef.current, { opacity: 0, duration: 0.5, ease: "power2.inOut" }, 0);
      }

      // Cortina sube revelando el video
      if (curtainRef.current) {
        tl.to(curtainRef.current, { yPercent: -100, duration: 1.2, ease: "power2.inOut" }, 0.2);
      }

      // Primera slide aparece
      const firstSlide = slidesRef.current?.[0];
      if (firstSlide) {
        gsap.set(firstSlide, { autoAlpha: 0, y: 80, scale: 0.94 });
        tl.to(firstSlide, { autoAlpha: 1, y: 0, scale: 1, duration: 0.8, ease: "power3.out" }, 0.8);
      }

      // Stats aparecen y comienzan a contar
      if (statsRef.current) {
        tl.to(statsRef.current, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, 1.0);
        tl.call(() => onAnimateStats(), [], 1.0);
      }

      // Scroll indicator aparece
      if (scrollIndicatorRef.current) {
        tl.to(scrollIndicatorRef.current, { opacity: 1, duration: 0.5, ease: "power2.out" }, 1.2);
      }

      // Navbar aparece
      tl.call(() => onNavbarChangeRef.current?.(true), [], 1.0);
    }, 1000);

    return () => clearTimeout(revealTimer);
  }, [loadingComplete, onRevealComplete, onAnimateStats, curtainRef, logoRef, scrollIndicatorRef, statsRef, slidesRef]);

  // Fase 2: Animación de scroll (solo después de que termina el loading)
  useEffect(() => {
    if (isLoading) return;

    const ctx = gsap.context(() => {
      const slides = slidesRef.current;
      if (!heroRef.current || !slides?.length) return;

      // Preparar siguiente sección para efecto parallax
      const nextSection = heroRef.current.nextElementSibling as HTMLElement | null;
      if (nextSection) {
        gsap.set(nextSection, { yPercent: 100, zIndex: 60, position: "relative" });
      }

      let heroComplete = false;

      // Timeline principal con ScrollTrigger
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (slideCount + 1.2)}`,
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const isComplete = self.progress > 0.95;
            if (isComplete !== heroComplete && onHeroCompleteRef.current) {
              heroComplete = isComplete;
              onHeroCompleteRef.current(isComplete);
            }
          },
        },
      });

      // Estado inicial post-reveal
      gsap.set(curtainRef.current, { yPercent: -100 });
      gsap.set(logoRef.current, { opacity: 0 });

      // Ocultar scroll indicator al empezar scroll
      tl.to(scrollIndicatorRef.current, { opacity: 0, y: 20, duration: 0.25, ease: "power2.in" }, 0);

      // Animar cada slide
      slides.forEach((slide, index) => {
        const isFirst = index === 0;
        const isLast = index === slides.length - 1;

        // Timing: primera slide ya visible, las demás aparecen en secuencia
        const slideStart = isFirst ? 0 : 0.8 + (index - 1) * 1.3;
        const slideExit = isFirst ? 0.6 : slideStart + 1.0;

        if (isFirst) {
          // Primera: solo la ocultamos al scrollear
          tl.to(slide, { autoAlpha: 0, y: -70, scale: 0.95, duration: 0.5, ease: "power2.in" }, slideExit);
        } else {
          // Otras: entran y salen
          gsap.set(slide, { autoAlpha: 0, y: 80, scale: 0.94 });
          tl.to(
            slide,
            { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: isLast ? "back.out(1.2)" : "power3.out" },
            slideStart,
          );

          if (isLast) {
            // Última: efecto elástico y parallax de salida
            tl.to(slide, { y: -35, scale: 1.02, duration: 1, ease: "elastic.out(1, 0.5)" }, slideExit);
            if (nextSection) {
              tl.to(nextSection, { yPercent: 0, duration: 1.2, ease: "power2.out" }, slideExit + 0.12);
              tl.to(heroRef.current, { yPercent: -8, duration: 1.2, ease: "power2.out" }, slideExit + 0.12);
            }
          } else {
            tl.to(slide, { autoAlpha: 0, y: -70, scale: 0.95, duration: 0.5, ease: "power2.in" }, slideExit);
          }
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, [isLoading, slideCount, heroRef, curtainRef, logoRef, scrollIndicatorRef, slidesRef]);
};

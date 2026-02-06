"use client";

import { useEffect, useState } from "react";
import { useMotionValue, animate } from "framer-motion";

interface AnimatedCounterProps {
  /** Valor final a alcanzar */
  value: number;
  /** Duración de la animación en segundos */
  duration?: number;
  /** Controla cuándo inicia la animación */
  shouldAnimate: boolean;
  /** Locale para formateo de números (ej: "es-AR") */
  locale?: string;
}

/**
 * Contador animado que interpola desde 0 hasta el valor final.
 * Formatea números grandes con separadores locales.
 */
export const AnimatedCounter = ({ value, duration = 2, shouldAnimate, locale = "es-AR" }: AnimatedCounterProps) => {
  const count = useMotionValue(0);
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (!shouldAnimate) return;

    const controls = animate(count, value, {
      duration,
      ease: "easeOut",
      onUpdate: (latest) => {
        const formatted = Math.round(latest).toLocaleString(locale, {
          maximumFractionDigits: 0,
        });
        setDisplayValue(formatted);
      },
    });

    return controls.stop;
  }, [shouldAnimate, value, duration, count, locale]);

  return <>{displayValue}</>;
};

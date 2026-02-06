"use client";

import { forwardRef } from "react";
import { motion } from "framer-motion";
import { themeConfig } from "@/config";

interface ScrollIndicatorProps {
  /** Texto a mostrar junto al indicador */
  text?: string;
  /** Color del punto animado */
  dotColor?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Indicador de scroll con animación de punto rebotando.
 * Usa forwardRef para permitir control de visibilidad desde el padre.
 */
export const ScrollIndicator = forwardRef<HTMLDivElement, ScrollIndicatorProps>(
  ({ text = "Scroll", dotColor = themeConfig.colors.secondary.orange, className = "", style }, ref) => {
    return (
      <div ref={ref} className={`flex items-center gap-3 text-white/60 ${className}`} style={style}>
        {/* Contenedor del mouse */}
        <div className="relative w-5 h-8 rounded-full border border-white/40 flex justify-center">
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1.5 w-1 h-1.5 rounded-full"
            style={{ backgroundColor: dotColor }}
          />
        </div>
        <span className="text-xs uppercase tracking-[0.2em] font-light">{text}</span>
      </div>
    );
  },
);

ScrollIndicator.displayName = "ScrollIndicator";

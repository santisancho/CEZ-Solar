"use client";

import { useState, useEffect, useCallback } from "react";
import { siteContent, themeConfig } from "@/config";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface LoaderProps {
  onComplete?: () => void;
}

export const Loader = ({ onComplete }: LoaderProps) => {
  const { loader } = siteContent;
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  const handleComplete = useCallback(() => {
    setIsVisible(false);
    setTimeout(() => {
      onComplete?.();
    }, 700);
  }, [onComplete]);

  useEffect(() => {
    const duration = loader.duration;
    const interval = 20;
    const increment = 100 / (duration / interval);
    let currentProgress = 0;

    const updateProgress = () => {
      currentProgress += increment;
      if (currentProgress < 100) {
        setProgress(Math.min(Math.floor(currentProgress + Math.random() * 2), 100));
        setTimeout(updateProgress, interval);
      } else {
        setProgress(100);
        setTimeout(handleComplete, 500);
      }
    };

    const timer = setTimeout(updateProgress, 300);
    return () => clearTimeout(timer);
  }, [loader.duration, handleComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "#F4F6F0",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {/* Glow radial sutil en fondo claro */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `radial-gradient(ellipse 70% 60% at 50% 45%, rgba(11,74,116,0.06) 0%, transparent 70%)`,
              pointerEvents: "none",
            }}
          />

          {/* Contenido central */}
          <div
            style={{
              position: "relative",
              zIndex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "3.5rem",
            }}
          >
            {/* Logo — sin filtro, se ve tal cual sobre fondo claro */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <Image
                src="/images/logo-full.jpeg"
                alt="CEZ Solar — Parque Fotovoltaico Zárate"
                width={300}
                height={96}
                style={{
                  objectFit: "contain",
                  width: "auto",
                  height: "72px",
                  display: "block",
                  borderRadius: "4px",
                }}
                priority
              />
            </motion.div>

            {/* Barra de carga */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.875rem",
                width: "280px",
              }}
            >
              {/* Label + número en la misma línea */}
              <div style={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "baseline" }}>
                <span
                  style={{
                    fontSize: "0.6rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "rgba(11, 74, 116, 0.35)",
                    fontFamily: themeConfig.typography.fonts.body,
                  }}
                >
                  Cargando energía
                </span>
                <span
                  style={{
                    fontSize: "0.7rem",
                    color: themeConfig.colors.primary.main,
                    fontFamily: themeConfig.typography.fonts.display,
                    fontWeight: themeConfig.typography.weights.medium,
                    letterSpacing: "0.05em",
                    opacity: 0.55,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {progress}%
                </span>
              </div>

              {/* Track — 1px, elegante */}
              <div
                style={{
                  width: "100%",
                  height: "1px",
                  backgroundColor: "rgba(11, 74, 116, 0.1)",
                  borderRadius: "1px",
                  position: "relative",
                  overflow: "visible",
                }}
              >
                {/* Fill animado */}
                <motion.div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    height: "100%",
                    background: `linear-gradient(90deg, ${themeConfig.colors.secondary.green} 0%, ${themeConfig.colors.secondary.orange} 100%)`,
                    borderRadius: "1px",
                  }}
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.08, ease: "linear" }}
                />

                {/* Punto luminoso en el extremo */}
                <motion.div
                  animate={{ left: `${progress}%` }}
                  transition={{ duration: 0.08, ease: "linear" }}
                  style={{
                    position: "absolute",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "4px",
                    height: "4px",
                    borderRadius: "50%",
                    backgroundColor: themeConfig.colors.secondary.orange,
                    boxShadow: `0 0 7px 2px rgba(246, 180, 58, 0.55)`,
                    opacity: progress > 2 ? 1 : 0,
                    transition: "opacity 0.2s",
                  }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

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
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: themeConfig.colors.primary.main,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          {/* Radial glow fondo */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `
                radial-gradient(ellipse 60% 50% at 50% 50%,
                  rgba(19, 129, 56, 0.18) 0%,
                  transparent 70%)
              `,
              pointerEvents: "none",
            }}
          />

          {/* Líneas decorativas tenues */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `
                linear-gradient(rgba(244,246,240,0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(244,246,240,0.03) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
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
              gap: "3rem",
            }}
          >
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              style={{
                background: "rgba(244,246,240,0.07)",
                backdropFilter: "blur(8px)",
                borderRadius: "16px",
                padding: "1.5rem 2.5rem",
                border: "1px solid rgba(244,246,240,0.1)",
              }}
            >
              <Image
                src="/images/logo-full.jpeg"
                alt="CEZ Solar — Parque Fotovoltaico Zárate"
                width={280}
                height={90}
                style={{
                  objectFit: "contain",
                  width: "auto",
                  height: "64px",
                  display: "block",
                  filter: "brightness(0) invert(1)",
                }}
                priority
              />
            </motion.div>

            {/* Barra de carga + porcentaje */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "1rem",
                width: "260px",
              }}
            >
              {/* Label */}
              <span
                style={{
                  fontSize: "0.6rem",
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "rgba(244, 246, 240, 0.35)",
                  fontFamily: themeConfig.typography.fonts.body,
                }}
              >
                Cargando energía
              </span>

              {/* Track */}
              <div
                style={{
                  width: "100%",
                  height: "1px",
                  backgroundColor: "rgba(244, 246, 240, 0.12)",
                  borderRadius: "2px",
                  position: "relative",
                  overflow: "visible",
                }}
              >
                {/* Fill */}
                <motion.div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    height: "100%",
                    background: `linear-gradient(90deg, ${themeConfig.colors.secondary.green}, ${themeConfig.colors.secondary.orange})`,
                    borderRadius: "2px",
                  }}
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1, ease: "linear" }}
                />

                {/* Punto luminoso en el extremo */}
                <motion.div
                  animate={{ left: `${progress}%` }}
                  transition={{ duration: 0.1, ease: "linear" }}
                  style={{
                    position: "absolute",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "5px",
                    height: "5px",
                    borderRadius: "50%",
                    backgroundColor: themeConfig.colors.secondary.orange,
                    boxShadow: `0 0 8px 3px rgba(246, 180, 58, 0.6)`,
                    opacity: progress > 1 ? 1 : 0,
                  }}
                />
              </div>

              {/* Porcentaje */}
              <motion.span
                style={{
                  fontSize: "0.75rem",
                  color: "rgba(244, 246, 240, 0.5)",
                  fontFamily: themeConfig.typography.fonts.display,
                  fontWeight: themeConfig.typography.weights.medium,
                  letterSpacing: "0.1em",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {progress}%
              </motion.span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

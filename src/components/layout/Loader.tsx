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
    }, 800);
  }, [onComplete]);

  useEffect(() => {
    const duration = loader.duration;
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
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: themeConfig.colors.background.light,
            zIndex: 9999,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Fondo sutil */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `radial-gradient(ellipse at 50% 40%, rgba(11,74,116,0.06) 0%, transparent 70%)`,
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "2.5rem",
              zIndex: 1,
            }}
          >
            {/* Logo completo */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <Image
                src="/images/logo-full.jpeg"
                alt="CEZ Solar — Parque Fotovoltaico Zárate"
                width={320}
                height={100}
                style={{
                  objectFit: "contain",
                  width: "auto",
                  height: "72px",
                }}
                priority
              />
            </motion.div>

            {/* Barra de progreso + contador */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.75rem",
                width: "240px",
              }}
            >
              {/* Track */}
              <div
                style={{
                  width: "100%",
                  height: "1px",
                  backgroundColor: `rgba(11, 74, 116, 0.12)`,
                  borderRadius: "1px",
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                {/* Fill */}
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
                  transition={{ duration: 0.12, ease: "linear" }}
                />
                {/* Glow dot al final de la barra */}
                <motion.div
                  style={{
                    position: "absolute",
                    top: "50%",
                    transform: "translateY(-50%)",
                    width: "4px",
                    height: "4px",
                    borderRadius: "50%",
                    backgroundColor: themeConfig.colors.secondary.orange,
                    boxShadow: `0 0 6px 2px ${themeConfig.colors.secondary.orange}`,
                    left: `${progress}%`,
                    marginLeft: "-2px",
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: progress > 2 ? 1 : 0 }}
                  transition={{ duration: 0.1 }}
                />
              </div>

              {/* Contador */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  width: "100%",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontSize: "0.65rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: `rgba(11, 74, 116, 0.4)`,
                    fontFamily: themeConfig.typography.fonts.body,
                  }}
                >
                  Cargando
                </span>
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: themeConfig.colors.primary.main,
                    fontFamily: themeConfig.typography.fonts.display,
                    fontWeight: themeConfig.typography.weights.medium,
                    letterSpacing: "0.05em",
                    opacity: 0.7,
                  }}
                >
                  {progress}%
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

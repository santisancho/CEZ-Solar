"use client";

import { useState, useEffect, useCallback } from "react";
import { siteContent, themeConfig } from "@/config";
import { motion, AnimatePresence } from "framer-motion";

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
        // Agregar variación aleatoria para efecto más natural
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
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: themeConfig.colors.background.light,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "2rem",
            }}>
            {/* Logo SVG */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              style={{ width: "120px", height: "120px" }}>
              <svg viewBox="0 0 200 180" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Rayos de sol */}
                <g className="loader-rays">
                  {[
                    { d: "M100 10 L100 45", delay: 0.1 },
                    { d: "M60 25 L75 55", delay: 0.2 },
                    { d: "M140 25 L125 55", delay: 0.2 },
                    { d: "M30 50 L55 70", delay: 0.3 },
                    { d: "M170 50 L145 70", delay: 0.3 },
                  ].map((ray, index) => (
                    <motion.path
                      key={index}
                      d={ray.d}
                      stroke={themeConfig.colors.primary.main}
                      strokeWidth="8"
                      strokeLinecap="round"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: ray.delay, duration: 0.5 }}
                    />
                  ))}
                </g>

                {/* Montaña/Panel */}
                <motion.path
                  d="M100 60 L40 130 L70 130 L100 90 L130 130 L160 130 L100 60Z"
                  fill={themeConfig.colors.primary.main}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [1, 0.7, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />

                {/* Base */}
                <motion.rect
                  x="40"
                  y="130"
                  width="120"
                  height="20"
                  fill={themeConfig.colors.primary.main}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                />
              </svg>
            </motion.div>

            {/* Texto */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.5rem",
              }}>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                style={{
                  fontFamily: themeConfig.typography.fonts.display,
                  fontSize: "1.5rem",
                  fontWeight: themeConfig.typography.weights.bold,
                  color: themeConfig.colors.primary.main,
                  letterSpacing: "4px",
                }}>
                {loader.brand}
              </motion.span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                style={{
                  fontSize: "0.75rem",
                  color: themeConfig.colors.text.secondary,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                }}>
                {loader.tagline}
              </motion.span>
            </div>

            {/* Barra de progreso */}
            <div
              style={{
                width: "200px",
                height: "3px",
                backgroundColor: `rgba(15, 42, 68, 0.1)`,
                borderRadius: "3px",
                overflow: "hidden",
              }}>
              <motion.div
                style={{
                  height: "100%",
                  background: `linear-gradient(90deg, ${themeConfig.colors.secondary.orange}, ${themeConfig.colors.secondary.green})`,
                  borderRadius: "3px",
                }}
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>

            {/* Contador */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                fontFamily: themeConfig.typography.fonts.display,
                fontSize: "0.875rem",
                color: themeConfig.colors.primary.main,
                fontWeight: themeConfig.typography.weights.medium,
              }}>
              {progress}%
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

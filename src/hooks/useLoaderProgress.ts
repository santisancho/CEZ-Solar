"use client";

import { useState, useEffect } from "react";
import { siteContent } from "@/config";

/**
 * Hook que maneja la animación de progreso del loader.
 * Simula una carga progresiva con variación natural y notifica cuando completa.
 */
export const useLoaderProgress = () => {
  const [progress, setProgress] = useState(0);
  const [loadingComplete, setLoadingComplete] = useState(false);

  useEffect(() => {
    const duration = siteContent.loader.duration;
    const interval = 20; // ms entre actualizaciones
    const increment = 100 / (duration / interval);
    let currentProgress = 0;

    const updateProgress = () => {
      currentProgress += increment;

      if (currentProgress < 100) {
        // Variación aleatoria para efecto más natural
        const displayProgress = Math.min(Math.floor(currentProgress + Math.random() * 2), 100);
        setProgress(displayProgress);
        setTimeout(updateProgress, interval);
      } else {
        setProgress(100);
        // Pequeña pausa antes de marcar como completo
        setTimeout(() => setLoadingComplete(true), 500);
      }
    };

    const timer = setTimeout(updateProgress, 300);
    return () => clearTimeout(timer);
  }, []);

  return { progress, loadingComplete };
};

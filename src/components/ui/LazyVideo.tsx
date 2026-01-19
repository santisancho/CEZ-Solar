"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface LazyVideoProps {
  src: string;
  poster?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onLoad?: () => void;
}

export const LazyVideo = ({
  src,
  poster,
  autoPlay = true,
  loop = true,
  muted = true,
  className = "",
  style = {},
  onLoad,
}: LazyVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Intersection Observer para detectar cuando el video está visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            setShouldLoad(true);
          }
        });
      },
      {
        rootMargin: "50px", // Cargar un poco antes de que sea visible
        threshold: 0.1,
      },
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    const handleCanPlay = () => {
      setIsLoaded(true);
      if (onLoad) onLoad();
    };

    const handleLoadedData = () => {
      if (autoPlay && isInView) {
        video.play().catch((err) => {
          console.error("Video autoplay failed:", err);
        });
      }
    };

    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("loadeddata", handleLoadedData);

    return () => {
      video.removeEventListener("canplay", handleCanPlay);
      video.removeEventListener("loadeddata", handleLoadedData);
    };
  }, [shouldLoad, autoPlay, isInView, onLoad]);

  return (
    <motion.video
      ref={videoRef}
      autoPlay={autoPlay}
      loop={loop}
      muted={muted}
      playsInline
      preload="none"
      poster={poster}
      className={className}
      initial={{ opacity: 0 }}
      animate={{
        opacity: isLoaded ? 1 : 0,
      }}
      transition={{ duration: 0.8 }}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        ...style,
      }}>
      {shouldLoad && <source src={src} type="video/mp4" />}
    </motion.video>
  );
};

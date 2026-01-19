"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface VideoBackgroundProps {
  src: string;
  poster?: string;
  overlay?: boolean;
  overlayOpacity?: number;
  playbackRate?: number;
  bounceLoop?: boolean;
  className?: string;
  preload?: "auto" | "metadata" | "none";
}

export const VideoBackground = ({
  src,
  poster,
  overlay = true,
  overlayOpacity = 0.4,
  playbackRate = 1,
  bounceLoop = false,
  className = "",
  preload = "auto",
}: VideoBackgroundProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isReversing, setIsReversing] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Set playback rate
    video.playbackRate = playbackRate;

    // Handle bounce loop
    if (bounceLoop) {
      const handleTimeUpdate = () => {
        if (isReversing) {
          if (video.currentTime <= 0.1) {
            setIsReversing(false);
            video.playbackRate = Math.abs(playbackRate);
          }
        } else {
          if (video.currentTime >= video.duration - 0.1) {
            setIsReversing(true);
            video.playbackRate = -Math.abs(playbackRate);
          }
        }
      };

      video.addEventListener("timeupdate", handleTimeUpdate);

      return () => {
        video.removeEventListener("timeupdate", handleTimeUpdate);
      };
    }
  }, [playbackRate, bounceLoop, isReversing]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playVideo = async () => {
      try {
        await video.play();
      } catch (err) {
        console.error("Video autoplay failed:", err);
      }
    };

    playVideo();

    const handleCanPlay = () => setIsLoaded(true);
    video.addEventListener("canplay", handleCanPlay);

    return () => {
      video.removeEventListener("canplay", handleCanPlay);
    };
  }, []);

  return (
    <div
      className={`video-background ${className}`}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        zIndex: 0,
      }}>
      <motion.video
        ref={videoRef}
        autoPlay
        loop={!bounceLoop}
        muted
        playsInline
        preload={preload}
        poster={poster}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{
          opacity: isLoaded ? 1 : 0,
          scale: isLoaded ? 1 : 1.05,
        }}
        transition={{ duration: 1.5 }}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}>
        <source src={src} type="video/mp4" />
      </motion.video>

      {overlay && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: `linear-gradient(
              180deg,
              rgba(15, 42, 68, ${overlayOpacity}) 0%,
              rgba(15, 42, 68, ${overlayOpacity * 0.7}) 100%
            )`,
            zIndex: 1,
          }}
        />
      )}
    </div>
  );
};

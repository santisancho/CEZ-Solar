"use client";

import { useEffect, useRef, useState } from "react";
import { siteContent, themeConfig } from "@/config";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { animateCounter } from "@/lib/animations";
import { ArrowDown } from "lucide-react";

export const HeroSection = () => {
  const { hero } = siteContent;
  const statsRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Animate stats counters
    statsRefs.current.forEach((stat, index) => {
      if (!stat) return;
      const valueElement = stat.querySelector(".stat-value") as HTMLElement;
      if (!valueElement) return;

      const value = hero.stats[index].value;
      const numValue = parseInt(value) || 0;

      if (numValue > 0) {
        animateCounter(valueElement, numValue, hero.stats[index].suffix);
      }
    });
  }, [hero.stats]);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
      }}>
      {/* Video Background Fullscreen */}
      <div className="absolute inset-0 w-full h-full">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
          style={{ objectFit: "cover" }}>
          <source src="/videos/Drone_Solar_Panel_Sunset.mp4" type="video/mp4" />
        </video>
        {/* Overlay gradiente */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, ${themeConfig.colors.primary.main}30, ${themeConfig.colors.primary.main}70)`,
          }}
        />
      </div>

      {/* Content Container */}
      <Container style={{ position: "relative", zIndex: 2, width: "100%" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "100vh",
            textAlign: "center",
            paddingTop: themeConfig.spacing["4xl"],
            paddingBottom: themeConfig.spacing["4xl"],
          }}>
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: themeConfig.spacing.sm,
                padding: `${themeConfig.spacing.xs} ${themeConfig.spacing.lg}`,
                background: `linear-gradient(135deg, rgba(217, 119, 43, 0.15), rgba(95, 125, 106, 0.15))`,
                backdropFilter: "blur(10px)",
                border: `1px solid rgba(217, 119, 43, 0.4)`,
                borderRadius: themeConfig.borderRadius.full,
                boxShadow: `0 0 20px rgba(95, 125, 106, 0.1)`,
                marginBottom: themeConfig.spacing.xl,
              }}>
              <span
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: themeConfig.colors.secondary.orange,
                  boxShadow: `0 0 10px ${themeConfig.colors.secondary.orange}`,
                }}
              />
              <span
                style={{
                  color: themeConfig.colors.text.light,
                  fontSize: themeConfig.typography.sizes.sm,
                  fontFamily: themeConfig.typography.fonts.body,
                  fontWeight: themeConfig.typography.weights.medium,
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}>
                {hero.eyebrow}
              </span>
            </div>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{
              fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
              fontFamily: themeConfig.typography.fonts.display,
              fontWeight: themeConfig.typography.weights.bold,
              lineHeight: themeConfig.typography.lineHeights.tight,
              marginBottom: themeConfig.spacing.lg,
              color: themeConfig.colors.text.light,
              textShadow: "0 4px 30px rgba(0, 0, 0, 0.5)",
              maxWidth: "1200px",
            }}>
            {hero.title}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            style={{
              color: themeConfig.colors.text.light,
              fontSize: "clamp(0.9rem, 1.3vw, 1.05rem)",
              fontFamily: themeConfig.typography.fonts.body,
              lineHeight: themeConfig.typography.lineHeights.relaxed,
              marginBottom: themeConfig.spacing["2xl"],
              maxWidth: "800px",
              textShadow: "0 2px 20px rgba(0, 0, 0, 0.4)",
            }}>
            {hero.subtitle}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
            style={{ marginBottom: themeConfig.spacing["3xl"] }}>
            <MagneticButton variant="primary" size="lg" href={hero.cta.primary.href} strength={0.4}>
              {hero.cta.primary.text}
            </MagneticButton>

            <MagneticButton variant="outline" size="lg" href={hero.cta.secondary.href} strength={0.3}>
              {hero.cta.secondary.text}
            </MagneticButton>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: themeConfig.spacing.md,
              width: "100%",
              maxWidth: "800px",
              marginTop: themeConfig.spacing["2xl"],
            }}>
            {hero.stats.map((stat, index) => (
              <motion.div
                key={index}
                ref={(el) => {
                  statsRefs.current[index] = el;
                }}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="glass"
                style={{
                  padding: themeConfig.spacing.xl,
                  borderRadius: themeConfig.borderRadius.lg,
                  textAlign: "center",
                }}>
                <div
                  className="stat-value"
                  style={{
                    color: themeConfig.colors.secondary.orange,
                    fontSize: "clamp(1.25rem, 2.5vw, 1.75rem)",
                    fontFamily: themeConfig.typography.fonts.display,
                    fontWeight: themeConfig.typography.weights.bold,
                    marginBottom: themeConfig.spacing.xs,
                    textShadow: `0 0 20px ${themeConfig.colors.secondary.orange}40`,
                  }}>
                  {stat.value}
                  <span style={{ fontSize: "0.6em" }}>{stat.suffix}</span>
                </div>
                <div
                  style={{
                    color: themeConfig.colors.text.light,
                    fontSize: themeConfig.typography.sizes.sm,
                    fontFamily: themeConfig.typography.fonts.body,
                    fontWeight: themeConfig.typography.weights.medium,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{
          position: "absolute",
          bottom: themeConfig.spacing["2xl"],
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 3,
          cursor: "pointer",
        }}
        onClick={() => {
          document.getElementById("propuesta")?.scrollIntoView({ behavior: "smooth" });
        }}>
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: themeConfig.spacing.xs,
          }}>
          <span
            style={{
              color: themeConfig.colors.text.light,
              fontSize: themeConfig.typography.sizes.xs,
              fontFamily: themeConfig.typography.fonts.body,
              fontWeight: themeConfig.typography.weights.medium,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              opacity: 0.8,
            }}>
            Scroll
          </span>
          <ArrowDown size={24} color={themeConfig.colors.text.light} strokeWidth={2} />
        </motion.div>
      </motion.div>
    </section>
  );
};

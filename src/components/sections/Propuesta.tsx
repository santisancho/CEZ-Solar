"use client";

import { useState, useRef, useEffect } from "react";
import { siteContent, themeConfig } from "@/config";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { TrendingUp, ShieldCheck, Zap, Leaf } from "lucide-react";
import gsap from "gsap";

const iconMap = {
  "chart-line": TrendingUp,
  "shield-check": ShieldCheck,
  zap: Zap,
  leaf: Leaf,
};

export const PropuestaSection = () => {
  const { propuesta } = siteContent;
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    cardsRef.current.forEach((card, index) => {
      if (!card) return;

      gsap.from(card, {
        opacity: 0,
        y: 60,
        duration: 0.8,
        delay: index * 0.1,
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    });
  }, []);

  return (
    <section
      id="propuesta"
      style={{
        backgroundColor: themeConfig.colors.primary.main,
        paddingTop: themeConfig.spacing["4xl"],
        paddingBottom: themeConfig.spacing["4xl"],
        position: "relative",
        overflow: "hidden",
      }}>
      {/* Animated gradient background */}
      <div
        className="gradient-mesh"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.1,
          pointerEvents: "none",
        }}
      />

      <Container style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div className="text-center" style={{ marginBottom: themeConfig.spacing["4xl"] }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
            <h2
              style={{
                color: themeConfig.colors.text.light,
                fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)",
                fontFamily: themeConfig.typography.fonts.display,
                fontWeight: themeConfig.typography.weights.bold,
                marginBottom: themeConfig.spacing.lg,
                lineHeight: themeConfig.typography.lineHeights.tight,
                textShadow: "0 2px 20px rgba(0,0,0,0.2)",
              }}>
              {propuesta.sectionTitle}
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              color: themeConfig.colors.text.light,
              fontSize: themeConfig.typography.sizes.xl,
              fontFamily: themeConfig.typography.fonts.body,
              lineHeight: themeConfig.typography.lineHeights.relaxed,
              maxWidth: "900px",
              marginLeft: "auto",
              marginRight: "auto",
              opacity: 0.9,
            }}>
            {propuesta.sectionSubtitle}
          </motion.p>
        </div>

        {/* Pillars Grid with modern cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {propuesta.pillars.map((pillar, index) => {
            const IconComponent = iconMap[pillar.icon as keyof typeof iconMap];
            const isActive = activeCard === index;

            return (
              <motion.div
                key={pillar.id}
                ref={(el) => {
                  cardsRef.current[index] = el;
                }}
                onHoverStart={() => setActiveCard(index)}
                onHoverEnd={() => setActiveCard(null)}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{
                  y: -12,
                  transition: { type: "spring", stiffness: 400, damping: 25 },
                }}
                className="glass"
                style={{
                  position: "relative",
                  padding: themeConfig.spacing.xl,
                  borderRadius: themeConfig.borderRadius.xl,
                  cursor: "pointer",
                  height: "100%",
                  boxShadow: isActive
                    ? index === 3
                      ? `0 20px 60px -10px ${themeConfig.colors.secondary.green}40`
                      : `0 20px 60px -10px ${themeConfig.colors.secondary.orange}40`
                    : themeConfig.shadows.lg,
                  border: `1px solid ${isActive ? (index === 3 ? themeConfig.colors.secondary.green : themeConfig.colors.secondary.orange) : "rgba(255, 255, 255, 0.1)"}`,
                  transition: themeConfig.transitions.smooth,
                }}>
                {/* Icon container with glow effect */}
                <motion.div
                  animate={{
                    scale: isActive ? 1.1 : 1,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: themeConfig.borderRadius.lg,
                    background:
                      index === 3
                        ? `${themeConfig.colors.secondary.green}20`
                        : `${themeConfig.colors.secondary.orange}20`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: themeConfig.spacing.lg,
                    position: "relative",
                  }}>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      style={{
                        position: "absolute",
                        inset: -4,
                        background:
                          index === 3
                            ? `${themeConfig.colors.secondary.green}40`
                            : `${themeConfig.colors.secondary.orange}40`,
                        borderRadius: themeConfig.borderRadius.lg,
                        filter: "blur(12px)",
                        zIndex: -1,
                      }}
                    />
                  )}
                  <IconComponent
                    size={32}
                    color={index === 3 ? themeConfig.colors.secondary.green : themeConfig.colors.secondary.orange}
                    strokeWidth={2}
                  />
                </motion.div>

                {/* Content */}
                <h3
                  style={{
                    color: themeConfig.colors.text.light,
                    fontSize: themeConfig.typography.sizes["2xl"],
                    fontFamily: themeConfig.typography.fonts.display,
                    fontWeight: themeConfig.typography.weights.bold,
                    marginBottom: themeConfig.spacing.sm,
                    lineHeight: themeConfig.typography.lineHeights.tight,
                  }}>
                  {pillar.title}
                </h3>

                <p
                  style={{
                    color: themeConfig.colors.text.light,
                    fontSize: themeConfig.typography.sizes.base,
                    fontFamily: themeConfig.typography.fonts.body,
                    lineHeight: themeConfig.typography.lineHeights.relaxed,
                    opacity: 0.85,
                  }}>
                  {pillar.description}
                </p>

                {/* Decorative corner accent */}
                <motion.div
                  animate={{
                    opacity: isActive ? 1 : 0,
                    scale: isActive ? 1 : 0.8,
                  }}
                  style={{
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                    width: "60px",
                    height: "60px",
                    background: `linear-gradient(135deg, transparent 50%, ${themeConfig.colors.secondary.orange}20 50%)`,
                    borderBottomRightRadius: themeConfig.borderRadius.xl,
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

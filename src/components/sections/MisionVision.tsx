"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { themeConfig } from "@/config";

const TargetIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

const EyeIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const cards = [
  {
    id: "mision",
    badge: "Misión",
    icon: <TargetIcon />,
    accentColor: themeConfig.colors.secondary.green,
    title: "Lo que hacemos hoy",
    body: "Desarrollar y operar generación de energía solar como parte de la ampliación de servicios de la Cooperativa, fortaleciendo el sistema energético local y acompañando el crecimiento productivo y social del territorio con criterios de eficiencia y calidad.",
  },
  {
    id: "vision",
    badge: "Visión",
    icon: <EyeIcon />,
    accentColor: themeConfig.colors.secondary.orange,
    title: "Hacia dónde vamos",
    body: "Ser el referente regional en la generación de energía solar, integrándola al sistema energético de manera responsable y planificada, como parte del desarrollo productivo y territorial de largo plazo.",
  },
];

export const MisionVisionSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      id="mision-vision"
      style={{
        backgroundColor: themeConfig.colors.primary.main,
        paddingTop: themeConfig.spacing["4xl"],
        paddingBottom: themeConfig.spacing["4xl"],
        position: "relative",
        overflow: "hidden",
      }}>

      {/* Decorative background lines */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(244, 246, 240, 0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(244, 246, 240, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
          pointerEvents: "none",
        }}
      />

      {/* Top radial glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-20%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "800px",
          height: "600px",
          borderRadius: "50%",
          background: `radial-gradient(ellipse at center, rgba(246, 180, 58, 0.12) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div className="w-full px-6 md:px-10 lg:px-16 xl:px-20" style={{ position: "relative", zIndex: 1 }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center"
          style={{ marginBottom: themeConfig.spacing["3xl"] }}>

          <motion.span
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              display: "inline-block",
              fontSize: themeConfig.typography.sizes.sm,
              fontWeight: themeConfig.typography.weights.bold,
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: themeConfig.colors.secondary.orange,
              marginBottom: themeConfig.spacing.sm,
              fontFamily: themeConfig.typography.fonts.body,
            }}>
            Identidad institucional
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              color: themeConfig.colors.primary.contrast,
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontFamily: themeConfig.typography.fonts.display,
              fontWeight: themeConfig.typography.weights.bold,
              lineHeight: themeConfig.typography.lineHeights.tight,
            }}>
            Misión y Visión
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{
              height: "3px",
              width: "60px",
              backgroundColor: themeConfig.colors.secondary.orange,
              margin: `${themeConfig.spacing.md} auto 0`,
              borderRadius: "2px",
              transformOrigin: "left",
            }}
          />
        </motion.div>

        {/* Cards */}
        <div
          className="mision-vision-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: themeConfig.spacing.lg,
            maxWidth: "1100px",
            marginLeft: "auto",
            marginRight: "auto",
          }}>
          {cards.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.15, ease: "easeOut" }}
              whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }}
              style={{
                backgroundColor: "rgba(244, 246, 240, 0.05)",
                border: `1px solid rgba(244, 246, 240, 0.1)`,
                borderRadius: themeConfig.borderRadius.lg,
                padding: themeConfig.spacing.xl,
                position: "relative",
                overflow: "hidden",
                backdropFilter: "blur(8px)",
              }}>

              {/* Left accent bar */}
              <motion.div
                initial={{ height: 0 }}
                animate={isInView ? { height: "60%" } : {}}
                transition={{ duration: 0.8, delay: 0.6 + i * 0.15 }}
                style={{
                  position: "absolute",
                  top: "20%",
                  left: 0,
                  width: "4px",
                  borderRadius: "0 2px 2px 0",
                  backgroundColor: card.accentColor,
                }}
              />

              {/* Bottom corner glow */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: "-40px",
                  right: "-40px",
                  width: "160px",
                  height: "160px",
                  borderRadius: "50%",
                  background: `radial-gradient(circle, ${card.accentColor}22 0%, transparent 70%)`,
                  pointerEvents: "none",
                }}
              />

              {/* Icon + Badge */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: themeConfig.spacing.sm,
                  marginBottom: themeConfig.spacing.md,
                }}>
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "52px",
                    height: "52px",
                    borderRadius: themeConfig.borderRadius.md,
                    backgroundColor: `${card.accentColor}22`,
                    color: card.accentColor,
                    flexShrink: 0,
                  }}>
                  {card.icon}
                </motion.div>

                <span
                  style={{
                    fontSize: themeConfig.typography.sizes.sm,
                    fontWeight: themeConfig.typography.weights.bold,
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    color: card.accentColor,
                    fontFamily: themeConfig.typography.fonts.body,
                  }}>
                  {card.badge}
                </span>
              </div>

              {/* Title */}
              <h3
                style={{
                  fontSize: themeConfig.typography.sizes["2xl"],
                  fontFamily: themeConfig.typography.fonts.display,
                  fontWeight: themeConfig.typography.weights.bold,
                  color: themeConfig.colors.primary.contrast,
                  marginBottom: themeConfig.spacing.md,
                  lineHeight: themeConfig.typography.lineHeights.tight,
                }}>
                {card.title}
              </h3>

              {/* Divider */}
              <div
                style={{
                  height: "1px",
                  backgroundColor: "rgba(244, 246, 240, 0.12)",
                  marginBottom: themeConfig.spacing.md,
                }}
              />

              {/* Body */}
              <p
                style={{
                  color: "rgba(244, 246, 240, 0.75)",
                  fontSize: themeConfig.typography.sizes.base,
                  fontFamily: themeConfig.typography.fonts.body,
                  lineHeight: themeConfig.typography.lineHeights.relaxed,
                }}>
                {card.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .mision-vision-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

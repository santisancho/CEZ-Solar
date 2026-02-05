"use client";

import { useRef, useEffect } from "react";
import { siteContent, themeConfig } from "@/config";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import gsap from "gsap";

export const ValuesSection = () => {
  const { values } = siteContent;
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    cardsRef.current.forEach((card, index) => {
      if (!card) return;

      gsap.from(card, {
        opacity: 0,
        y: 40,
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
      id="valores"
      style={{
        backgroundColor: themeConfig.colors.background.light,
        paddingTop: themeConfig.spacing["4xl"],
        paddingBottom: themeConfig.spacing["4xl"],
        position: "relative",
        overflow: "hidden",
      }}>
      <Container>
        {/* Header */}
        <div
          className="text-center"
          style={{
            marginBottom: themeConfig.spacing["3xl"],
          }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
            <span
              style={{
                display: "inline-block",
                color: themeConfig.colors.secondary.orange,
                fontSize: themeConfig.typography.sizes.sm,
                fontWeight: themeConfig.typography.weights.bold,
                letterSpacing: "2px",
                textTransform: "uppercase",
                marginBottom: themeConfig.spacing.sm,
              }}>
              {values.badge}
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              color: themeConfig.colors.primary.main,
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontFamily: themeConfig.typography.fonts.display,
              fontWeight: themeConfig.typography.weights.bold,
              lineHeight: themeConfig.typography.lineHeights.tight,
            }}>
            {values.sectionTitle}
          </motion.h2>
        </div>

        {/* Values Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: themeConfig.spacing.lg,
            maxWidth: "1200px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
          className="values-grid">
          {values.items.map((value, index) => (
            <motion.div
              key={index}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              whileHover={{
                y: -5,
                boxShadow: "0 20px 40px rgba(15, 42, 68, 0.1)",
              }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="value-card"
              style={{
                backgroundColor: themeConfig.colors.background.light,
                padding: themeConfig.spacing.xl,
                borderRadius: themeConfig.borderRadius.md,
                border: `1px solid rgba(15, 42, 68, 0.1)`,
                position: "relative",
                overflow: "hidden",
                cursor: "pointer",
                // Para la última fila con 2 cards, centrarlos
                ...(index === 3 && { gridColumn: "1 / 2" }),
                ...(index === 4 && { gridColumn: "2 / 3" }),
              }}>
              {/* Accent bar */}
              <motion.div
                initial={{ height: 0 }}
                whileHover={{ height: "100%" }}
                transition={{ duration: 0.3 }}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "4px",
                  height: 0,
                  backgroundColor: themeConfig.colors.secondary.orange,
                }}
              />

              {/* Number */}
              <motion.span
                whileHover={{ scale: 1.1, opacity: 0.5 }}
                style={{
                  fontFamily: themeConfig.typography.fonts.display,
                  fontSize: themeConfig.typography.sizes["4xl"],
                  fontWeight: themeConfig.typography.weights.bold,
                  color: themeConfig.colors.secondary.green,
                  opacity: 0.3,
                  marginBottom: themeConfig.spacing.sm,
                  display: "block",
                  lineHeight: 1,
                }}>
                {value.number}
              </motion.span>

              {/* Title */}
              <h4
                style={{
                  fontSize: themeConfig.typography.sizes.xl,
                  fontFamily: themeConfig.typography.fonts.display,
                  fontWeight: themeConfig.typography.weights.bold,
                  color: themeConfig.colors.primary.main,
                  marginBottom: themeConfig.spacing.sm,
                }}>
                {value.title}
              </h4>

              {/* Description */}
              <p
                style={{
                  color: themeConfig.colors.text.secondary,
                  fontSize: themeConfig.typography.sizes.base,
                  fontFamily: themeConfig.typography.fonts.body,
                  lineHeight: themeConfig.typography.lineHeights.relaxed,
                }}>
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>

      <style jsx>{`
        @media (max-width: 1024px) {
          .values-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .value-card {
            grid-column: auto !important;
          }
        }
        @media (max-width: 768px) {
          .values-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};

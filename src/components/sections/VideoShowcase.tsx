"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { themeConfig } from "@/config";

export const VideoShowcase = () => {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        backgroundColor: themeConfig.colors.primary.main,
      }}>
      {/* Video Grid */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "1400px",
          padding: `${themeConfig.spacing["2xl"]} ${themeConfig.spacing.lg}`,
          zIndex: 1,
        }}>
        <div className="grid md:grid-cols-2 gap-8">
          {/* Video 1 - Solar Panel Reflection */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            whileHover={{ scale: 1.03 }}
            className="glass"
            style={{
              position: "relative",
              aspectRatio: "16/10",
              borderRadius: themeConfig.borderRadius.xl,
              overflow: "hidden",
              cursor: "pointer",
            }}>
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
              style={{ objectFit: "cover" }}>
              <source src="/videos/Solar_Panel_Reflection.mp4" type="video/mp4" />
            </video>

            {/* Overlay with text */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: themeConfig.spacing.xl,
                background: "linear-gradient(to top, rgba(15, 42, 68, 0.95), transparent)",
              }}>
              <h3
                style={{
                  color: themeConfig.colors.text.light,
                  fontSize: themeConfig.typography.sizes.xl,
                  fontFamily: themeConfig.typography.fonts.display,
                  fontWeight: themeConfig.typography.weights.bold,
                  marginBottom: themeConfig.spacing.xs,
                }}>
                Tecnología de Vanguardia
              </h3>
              <p
                style={{
                  color: themeConfig.colors.text.light,
                  fontSize: themeConfig.typography.sizes.sm,
                  fontFamily: themeConfig.typography.fonts.body,
                  opacity: 0.9,
                }}>
                Paneles solares de última generación
              </p>
            </div>
          </motion.div>

          {/* Video 2 - Solar Farm */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ scale: 1.03 }}
            className="glass"
            style={{
              position: "relative",
              aspectRatio: "16/10",
              borderRadius: themeConfig.borderRadius.xl,
              overflow: "hidden",
              cursor: "pointer",
            }}>
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
              style={{ objectFit: "cover" }}>
              <source src="/videos/Solar_Farm_Video.mp4" type="video/mp4" />
            </video>

            {/* Overlay with text */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: themeConfig.spacing.xl,
                background: "linear-gradient(to top, rgba(15, 42, 68, 0.95), transparent)",
              }}>
              <h3
                style={{
                  color: themeConfig.colors.text.light,
                  fontSize: themeConfig.typography.sizes.xl,
                  fontFamily: themeConfig.typography.fonts.display,
                  fontWeight: themeConfig.typography.weights.bold,
                  marginBottom: themeConfig.spacing.xs,
                }}>
                Parque Solar Integrado
              </h3>
              <p
                style={{
                  color: themeConfig.colors.text.light,
                  fontSize: themeConfig.typography.sizes.sm,
                  fontFamily: themeConfig.typography.fonts.body,
                  opacity: 0.9,
                }}>
                Infraestructura completa y escalable
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Center Text Overlay */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          zIndex: 2,
          pointerEvents: "none",
        }}
        className="hidden md:block">
        <div
          className="glass"
          style={{
            padding: `${themeConfig.spacing.xl} ${themeConfig.spacing["2xl"]}`,
            borderRadius: themeConfig.borderRadius.xl,
            border: `2px solid ${themeConfig.colors.secondary.green}`,
            background: `linear-gradient(135deg, rgba(217, 119, 43, 0.05), rgba(95, 125, 106, 0.1))`,
            boxShadow: `0 0 40px ${themeConfig.colors.secondary.green}40`,
          }}>
          <h2
            style={{
              color: themeConfig.colors.text.light,
              fontSize: themeConfig.typography.sizes["3xl"],
              fontFamily: themeConfig.typography.fonts.display,
              fontWeight: themeConfig.typography.weights.bold,
              marginBottom: themeConfig.spacing.xs,
              textShadow: "0 2px 20px rgba(0,0,0,0.3)",
            }}>
            Nuestra Instalación
          </h2>
          <p
            style={{
              color: themeConfig.colors.secondary.green,
              fontSize: themeConfig.typography.sizes.sm,
              fontFamily: themeConfig.typography.fonts.body,
              fontWeight: themeConfig.typography.weights.medium,
              textTransform: "uppercase",
              letterSpacing: "0.15em",
            }}>
            En Operación
          </p>
        </div>
      </motion.div>

      {/* Decorative gradient overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
          radial-gradient(circle at 20% 50%, ${themeConfig.colors.secondary.orange}15 0%, transparent 40%),
          radial-gradient(circle at 80% 50%, ${themeConfig.colors.secondary.green}15 0%, transparent 40%)
        `,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
    </section>
  );
};

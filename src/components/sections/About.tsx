"use client";

import { useEffect, useRef } from "react";
import { siteContent, themeConfig } from "@/config";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { CheckCircle2, Zap, Shield, TrendingUp } from "lucide-react";
import gsap from "gsap";

const iconMap = [Zap, Shield, TrendingUp];

export const AboutSection = () => {
  const { about } = siteContent;
  const videoRef = useRef<HTMLVideoElement>(null);
  const featuresRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Animate features
    featuresRef.current.forEach((feature, index) => {
      if (!feature) return;

      gsap.from(feature, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        delay: index * 0.15,
        scrollTrigger: {
          trigger: feature,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    });
  }, []);

  return (
    <section
      id="about"
      style={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: themeConfig.colors.background.light,
      }}>
      {/* Gradient Mesh Background */}
      <div
        className="gradient-mesh"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          opacity: 0.5,
        }}
      />

      <Container
        style={{
          position: "relative",
          zIndex: 1,
          paddingTop: themeConfig.spacing["4xl"],
          paddingBottom: themeConfig.spacing["4xl"],
        }}>
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column - Content */}
          <div>
            {/* Section Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: themeConfig.spacing.sm,
                  padding: `${themeConfig.spacing.xs} ${themeConfig.spacing.md}`,
                  background: `${themeConfig.colors.secondary.orange}15`,
                  border: `1px solid ${themeConfig.colors.secondary.orange}40`,
                  borderRadius: themeConfig.borderRadius.full,
                  marginBottom: themeConfig.spacing.lg,
                }}>
                <CheckCircle2 size={16} color={themeConfig.colors.secondary.orange} strokeWidth={2.5} />
                <span
                  style={{
                    color: themeConfig.colors.secondary.orange,
                    fontSize: themeConfig.typography.sizes.xs,
                    fontFamily: themeConfig.typography.fonts.body,
                    fontWeight: themeConfig.typography.weights.bold,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}>
                  Sobre el Proyecto
                </span>
              </div>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              style={{
                color: themeConfig.colors.primary.main,
                fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)",
                fontFamily: themeConfig.typography.fonts.display,
                fontWeight: themeConfig.typography.weights.bold,
                marginBottom: themeConfig.spacing.lg,
                lineHeight: themeConfig.typography.lineHeights.tight,
              }}>
              {about.sectionTitle}
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                color: themeConfig.colors.text.primary,
                fontSize: themeConfig.typography.sizes.lg,
                fontFamily: themeConfig.typography.fonts.body,
                lineHeight: themeConfig.typography.lineHeights.relaxed,
                marginBottom: themeConfig.spacing["2xl"],
                opacity: 0.9,
              }}>
              {about.intro}
            </motion.p>

            {/* Feature Cards */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: themeConfig.spacing.md,
              }}>
              {about.features.map((feature, index) => {
                const Icon = iconMap[index] || CheckCircle2;
                return (
                  <motion.div
                    key={index}
                    ref={(el) => {
                      featuresRef.current[index] = el;
                    }}
                    whileHover={{ x: 8, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className="glass-light"
                    style={{
                      padding: themeConfig.spacing.lg,
                      borderRadius: themeConfig.borderRadius.lg,
                      cursor: "pointer",
                    }}>
                    <div
                      style={{
                        display: "flex",
                        gap: themeConfig.spacing.md,
                        alignItems: "flex-start",
                      }}>
                      {/* Icon */}
                      <div
                        style={{
                          minWidth: "48px",
                          height: "48px",
                          borderRadius: themeConfig.borderRadius.md,
                          background: `${themeConfig.colors.secondary.orange}20`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}>
                        <Icon size={24} color={themeConfig.colors.secondary.orange} strokeWidth={2} />
                      </div>

                      {/* Content */}
                      <div style={{ flex: 1 }}>
                        <h4
                          style={{
                            color: themeConfig.colors.primary.main,
                            fontSize: themeConfig.typography.sizes.lg,
                            fontFamily: themeConfig.typography.fonts.display,
                            fontWeight: themeConfig.typography.weights.bold,
                            marginBottom: themeConfig.spacing.xs,
                          }}>
                          {feature.title}
                        </h4>
                        <p
                          style={{
                            color: themeConfig.colors.text.primary,
                            fontSize: themeConfig.typography.sizes.base,
                            fontFamily: themeConfig.typography.fonts.body,
                            lineHeight: themeConfig.typography.lineHeights.relaxed,
                            opacity: 0.8,
                          }}>
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: themeConfig.spacing.md,
                marginTop: themeConfig.spacing.xl,
                padding: themeConfig.spacing.lg,
                background: `${themeConfig.colors.primary.main}08`,
                borderRadius: themeConfig.borderRadius.lg,
                border: `1px solid ${themeConfig.colors.border.light}`,
              }}>
              <div>
                <div
                  style={{
                    color: themeConfig.colors.secondary.orange,
                    fontSize: themeConfig.typography.sizes["3xl"],
                    fontFamily: themeConfig.typography.fonts.display,
                    fontWeight: themeConfig.typography.weights.bold,
                    lineHeight: 1,
                  }}>
                  100%
                </div>
                <div
                  style={{
                    color: themeConfig.colors.text.secondary,
                    fontSize: themeConfig.typography.sizes.sm,
                    fontFamily: themeConfig.typography.fonts.body,
                    marginTop: themeConfig.spacing.xs,
                  }}>
                  Integrado al sistema
                </div>
              </div>
              <div>
                <div
                  style={{
                    color: themeConfig.colors.secondary.orange,
                    fontSize: themeConfig.typography.sizes["3xl"],
                    fontFamily: themeConfig.typography.fonts.display,
                    fontWeight: themeConfig.typography.weights.bold,
                    lineHeight: 1,
                  }}>
                  Etapa 1
                </div>
                <div
                  style={{
                    color: themeConfig.colors.text.secondary,
                    fontSize: themeConfig.typography.sizes.sm,
                    fontFamily: themeConfig.typography.fonts.body,
                    marginTop: themeConfig.spacing.xs,
                  }}>
                  En comercialización
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Energy Visualization */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="hidden lg:flex"
            style={{
              position: "relative",
              height: "100%",
              minHeight: "500px",
              flexDirection: "column",
              gap: themeConfig.spacing.lg,
            }}>
            {/* Main visual card */}
            <div
              className="glass-light"
              style={{
                flex: 1,
                borderRadius: themeConfig.borderRadius.xl,
                padding: themeConfig.spacing.xl,
                display: "flex",
                flexDirection: "column",
                gap: themeConfig.spacing.lg,
              }}>
              {/* Header */}
              <div>
                <div
                  style={{
                    color: themeConfig.colors.secondary.orange,
                    fontSize: themeConfig.typography.sizes["3xl"],
                    fontFamily: themeConfig.typography.fonts.display,
                    fontWeight: themeConfig.typography.weights.bold,
                    marginBottom: themeConfig.spacing.xs,
                  }}>
                  PFZ
                </div>
                <div
                  style={{
                    color: themeConfig.colors.text.secondary,
                    fontSize: themeConfig.typography.sizes.sm,
                    fontFamily: themeConfig.typography.fonts.body,
                  }}>
                  Parque Fotovoltaico Zárate
                </div>
              </div>

              {/* Energy Metrics */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: themeConfig.spacing.md,
                  flex: 1,
                  justifyContent: "center",
                }}>
                {[
                  { label: "Capacidad Instalada", value: "2.8", unit: "MW" },
                  { label: "Energía Anual", value: "4.2", unit: "GWh" },
                  { label: "CO₂ Evitado", value: "2,100", unit: "Tn/año" },
                ].map((metric, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: themeConfig.spacing.md,
                      borderRadius: themeConfig.borderRadius.md,
                      background: `${themeConfig.colors.secondary.orange}05`,
                      border: `1px solid ${themeConfig.colors.border.light}`,
                    }}>
                    <span
                      style={{
                        color: themeConfig.colors.text.primary,
                        fontSize: themeConfig.typography.sizes.sm,
                        fontFamily: themeConfig.typography.fonts.body,
                        fontWeight: themeConfig.typography.weights.medium,
                      }}>
                      {metric.label}
                    </span>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        gap: "4px",
                      }}>
                      <span
                        style={{
                          color: themeConfig.colors.secondary.orange,
                          fontSize: themeConfig.typography.sizes["2xl"],
                          fontFamily: themeConfig.typography.fonts.display,
                          fontWeight: themeConfig.typography.weights.bold,
                        }}>
                        {metric.value}
                      </span>
                      <span
                        style={{
                          color: themeConfig.colors.text.secondary,
                          fontSize: themeConfig.typography.sizes.xs,
                          fontFamily: themeConfig.typography.fonts.body,
                        }}>
                        {metric.unit}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Visual bar chart */}
              <div
                style={{
                  display: "flex",
                  gap: themeConfig.spacing.xs,
                  alignItems: "flex-end",
                  height: "60px",
                }}>
                {[65, 85, 75, 95, 80, 90, 88, 92, 78, 85, 91, 87].map((height, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${height}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: idx * 0.05 }}
                    style={{
                      flex: 1,
                      background: `linear-gradient(to top, ${themeConfig.colors.secondary.green}, ${themeConfig.colors.secondary.orange})`,
                      borderRadius: "4px 4px 0 0",
                      opacity: 0.9,
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

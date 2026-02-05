"use client";

import { useEffect, useRef } from "react";
import { siteContent, themeConfig } from "@/config";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { Target, Layers } from "lucide-react";
import gsap from "gsap";

export const AboutSection = () => {
  const { about } = siteContent;
  const statsRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Animate stats counters
    statsRefs.current.forEach((stat) => {
      if (!stat) return;

      gsap.from(stat, {
        opacity: 0,
        y: 30,
        duration: 0.6,
        scrollTrigger: {
          trigger: stat,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    });
  }, []);

  const animateCounter = (element: HTMLElement, target: number, suffix: string) => {
    let current = 0;
    const duration = 2000;
    const increment = target / (duration / 16);

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        element.textContent = Math.floor(current).toLocaleString();
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target.toLocaleString();
      }
    };

    updateCounter();
  };

  return (
    <section
      id="proyecto"
      style={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: themeConfig.colors.background.light,
      }}>
      {/* Stats Section - Full Width */}
      <div
        style={{
          backgroundColor: themeConfig.colors.background.light,
          paddingTop: themeConfig.spacing["3xl"],
          paddingBottom: themeConfig.spacing["3xl"],
        }}>
        <Container>
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            style={{
              maxWidth: "1200px",
              marginLeft: "auto",
              marginRight: "auto",
            }}>
            {about.stats.map((stat, index) => (
              <motion.div
                key={index}
                ref={(el) => {
                  statsRefs.current[index] = el;
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                style={{
                  textAlign: "center",
                  padding: themeConfig.spacing.lg,
                }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "center",
                    gap: "4px",
                  }}>
                  <motion.span
                    className="stat-number"
                    style={{
                      fontFamily: themeConfig.typography.fonts.display,
                      fontSize: "clamp(2.5rem, 5vw, 4rem)",
                      fontWeight: themeConfig.typography.weights.bold,
                      color: themeConfig.colors.primary.main,
                      lineHeight: 1,
                    }}>
                    {stat.value.toLocaleString()}
                  </motion.span>
                  {stat.suffix && (
                    <span
                      style={{
                        fontFamily: themeConfig.typography.fonts.display,
                        fontSize: "clamp(1.25rem, 2vw, 2rem)",
                        fontWeight: themeConfig.typography.weights.bold,
                        color: themeConfig.colors.secondary.orange,
                      }}>
                      {stat.suffix}
                    </span>
                  )}
                </div>
                <span
                  style={{
                    display: "block",
                    marginTop: themeConfig.spacing.xs,
                    color: themeConfig.colors.text.secondary,
                    fontSize: themeConfig.typography.sizes.base,
                    fontFamily: themeConfig.typography.fonts.body,
                  }}>
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </Container>
      </div>

      {/* About Content */}
      <div
        style={{
          backgroundColor: themeConfig.colors.background.light,
          paddingTop: themeConfig.spacing["2xl"],
          paddingBottom: themeConfig.spacing["4xl"],
        }}>
        <Container>
          <div
            className="grid lg:grid-cols-2 gap-16"
            style={{
              maxWidth: "1200px",
              marginLeft: "auto",
              marginRight: "auto",
              alignItems: "center",
            }}>
            {/* Left - Content */}
            <div>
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
                  {about.badge}
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                style={{
                  color: themeConfig.colors.primary.main,
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  fontFamily: themeConfig.typography.fonts.display,
                  fontWeight: themeConfig.typography.weights.bold,
                  marginBottom: themeConfig.spacing.lg,
                  lineHeight: themeConfig.typography.lineHeights.tight,
                }}>
                {about.sectionTitle}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                style={{
                  color: themeConfig.colors.text.secondary,
                  fontSize: themeConfig.typography.sizes.lg,
                  fontFamily: themeConfig.typography.fonts.body,
                  lineHeight: themeConfig.typography.lineHeights.relaxed,
                  marginBottom: themeConfig.spacing.lg,
                }}>
                {about.intro}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                style={{
                  color: themeConfig.colors.text.secondary,
                  fontSize: themeConfig.typography.sizes.lg,
                  fontFamily: themeConfig.typography.fonts.body,
                  lineHeight: themeConfig.typography.lineHeights.relaxed,
                }}>
                {about.description}
              </motion.p>
            </div>

            {/* Right - Image with decorative element */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{
                position: "relative",
              }}>
              <div
                style={{
                  position: "relative",
                  borderRadius: themeConfig.borderRadius.md,
                  overflow: "hidden",
                }}>
                {/* Decorative border */}
                <div
                  style={{
                    position: "absolute",
                    top: "-20px",
                    right: "-20px",
                    width: "100%",
                    height: "100%",
                    border: `2px solid ${themeConfig.colors.secondary.orange}`,
                    borderRadius: themeConfig.borderRadius.md,
                    zIndex: -1,
                  }}
                />

                <motion.img
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.6 }}
                  src={about.image}
                  alt="Instalación de paneles solares"
                  style={{
                    width: "100%",
                    height: "auto",
                    borderRadius: themeConfig.borderRadius.md,
                    display: "block",
                  }}
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </div>

      {/* Mission & Vision Section */}
      <div
        style={{
          backgroundColor: themeConfig.colors.primary.main,
          paddingTop: themeConfig.spacing["3xl"],
          paddingBottom: themeConfig.spacing["3xl"],
        }}>
        <Container>
          <div
            className="grid md:grid-cols-2 gap-12"
            style={{
              maxWidth: "1200px",
              marginLeft: "auto",
              marginRight: "auto",
            }}>
            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -5 }}
              style={{
                padding: themeConfig.spacing.xl,
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: themeConfig.borderRadius.md,
                transition: "all 0.4s ease",
              }}>
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  marginBottom: themeConfig.spacing.lg,
                }}>
                <Target size={60} color={themeConfig.colors.secondary.orange} strokeWidth={1.5} />
              </div>

              <h3
                style={{
                  color: themeConfig.colors.text.light,
                  fontSize: themeConfig.typography.sizes["2xl"],
                  fontFamily: themeConfig.typography.fonts.display,
                  fontWeight: themeConfig.typography.weights.bold,
                  marginBottom: themeConfig.spacing.md,
                }}>
                {about.missionVision.vision.title}
              </h3>

              <p
                style={{
                  color: "rgba(255, 255, 255, 0.7)",
                  fontSize: themeConfig.typography.sizes.base,
                  fontFamily: themeConfig.typography.fonts.body,
                  lineHeight: themeConfig.typography.lineHeights.relaxed,
                }}>
                {about.missionVision.vision.description}
              </p>
            </motion.div>

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -5 }}
              style={{
                padding: themeConfig.spacing.xl,
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                borderRadius: themeConfig.borderRadius.md,
                transition: "all 0.4s ease",
              }}>
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  marginBottom: themeConfig.spacing.lg,
                }}>
                <Layers size={60} color={themeConfig.colors.secondary.orange} strokeWidth={1.5} />
              </div>

              <h3
                style={{
                  color: themeConfig.colors.text.light,
                  fontSize: themeConfig.typography.sizes["2xl"],
                  fontFamily: themeConfig.typography.fonts.display,
                  fontWeight: themeConfig.typography.weights.bold,
                  marginBottom: themeConfig.spacing.md,
                }}>
                {about.missionVision.mission.title}
              </h3>

              <p
                style={{
                  color: "rgba(255, 255, 255, 0.7)",
                  fontSize: themeConfig.typography.sizes.base,
                  fontFamily: themeConfig.typography.fonts.body,
                  lineHeight: themeConfig.typography.lineHeights.relaxed,
                }}>
                {about.missionVision.mission.description}
              </p>
            </motion.div>
          </div>
        </Container>
      </div>
    </section>
  );
};

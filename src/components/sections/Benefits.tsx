"use client";

import { useState, useRef, useEffect } from "react";
import { siteContent, themeConfig } from "@/config";
import { Container } from "@/components/ui/Container";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Users, Building2, TrendingUp } from "lucide-react";
import gsap from "gsap";

const roleIcons = [Building2, Users, TrendingUp];

export const BenefitsSection = () => {
  const { benefits } = siteContent;
  const [activeTab, setActiveTab] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const benefitsListRef = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    // Animate benefits list items when tab changes
    benefitsListRef.current = benefitsListRef.current.slice(0, benefits.targetRoles[activeTab].benefits.length);

    benefitsListRef.current.forEach((item, index) => {
      if (!item) return;

      gsap.from(item, {
        opacity: 0,
        x: -20,
        duration: 0.5,
        delay: index * 0.08,
        ease: "power3.out",
      });
    });
  }, [activeTab, benefits.targetRoles]);

  return (
    <section
      id="beneficios"
      style={{
        position: "relative",
        overflow: "hidden",
        backgroundColor: themeConfig.colors.background.light,
      }}>
      {/* Background */}
      <div
        className="gradient-mesh"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          opacity: 0.3,
        }}
      />

      <Container
        style={{
          position: "relative",
          zIndex: 1,
          paddingTop: themeConfig.spacing["4xl"],
          paddingBottom: themeConfig.spacing["4xl"],
        }}>
        {/* Header */}
        <div
          className="text-center"
          style={{
            marginBottom: themeConfig.spacing["4xl"],
            maxWidth: "800px",
            marginLeft: "auto",
            marginRight: "auto",
          }}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              color: themeConfig.colors.primary.main,
              fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)",
              fontFamily: themeConfig.typography.fonts.display,
              fontWeight: themeConfig.typography.weights.bold,
              marginBottom: themeConfig.spacing.lg,
              lineHeight: themeConfig.typography.lineHeights.tight,
            }}>
            {benefits.sectionTitle}
          </motion.h2>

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
              opacity: 0.9,
            }}>
            {benefits.sectionSubtitle}
          </motion.p>
        </div>

        {/* Content Layout */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: themeConfig.spacing.xl,
            maxWidth: "900px",
            marginLeft: "auto",
            marginRight: "auto",
          }}>
          {/* Tab Buttons */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: themeConfig.spacing.md,
            }}>
            {benefits.targetRoles.map((targetRole, index) => {
              const Icon = roleIcons[index] || Users;
              const isActive = activeTab === index;

              return (
                <motion.button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className={isActive ? "glass" : "glass-light"}
                  style={{
                    padding: themeConfig.spacing.lg,
                    borderRadius: themeConfig.borderRadius.lg,
                    border: `2px solid ${isActive ? themeConfig.colors.secondary.green : "transparent"}`,
                    cursor: "pointer",
                    transition: themeConfig.transitions.smooth,
                    position: "relative",
                  }}>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: themeConfig.spacing.xs,
                    }}>
                    <div
                      style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: themeConfig.borderRadius.md,
                        background: isActive
                          ? `${themeConfig.colors.secondary.orange}20`
                          : `${themeConfig.colors.primary.main}10`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}>
                      <Icon
                        size={24}
                        color={isActive ? themeConfig.colors.secondary.orange : themeConfig.colors.primary.main}
                        strokeWidth={2}
                      />
                    </div>

                    <span
                      style={{
                        color: themeConfig.colors.primary.main,
                        fontSize: themeConfig.typography.sizes.sm,
                        fontFamily: themeConfig.typography.fonts.display,
                        fontWeight: themeConfig.typography.weights.bold,
                        textAlign: "center",
                      }}>
                      {targetRole.role}
                    </span>
                  </div>

                  {isActive && (
                    <motion.div
                      layoutId="activeBenefit"
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "60%",
                        height: "3px",
                        background: themeConfig.colors.secondary.orange,
                        borderRadius: "2px 2px 0 0",
                      }}
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="glass-light"
              style={{
                padding: themeConfig.spacing["2xl"],
                borderRadius: themeConfig.borderRadius.xl,
              }}>
              {/* Focus */}
              <p
                style={{
                  color: themeConfig.colors.text.secondary,
                  fontSize: themeConfig.typography.sizes.lg,
                  fontFamily: themeConfig.typography.fonts.body,
                  marginBottom: themeConfig.spacing.xl,
                  lineHeight: themeConfig.typography.lineHeights.relaxed,
                  fontStyle: "italic",
                }}>
                {benefits.targetRoles[activeTab].focus}
              </p>

              {/* Benefits List */}
              <ul
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: themeConfig.spacing.md,
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                }}>
                {benefits.targetRoles[activeTab].benefits.map((benefit, idx) => (
                  <li
                    key={idx}
                    ref={(el) => {
                      benefitsListRef.current[idx] = el;
                    }}
                    style={{
                      display: "flex",
                      gap: themeConfig.spacing.sm,
                      alignItems: "flex-start",
                    }}>
                    <div
                      style={{
                        minWidth: "24px",
                        height: "24px",
                        borderRadius: "50%",
                        background: `${themeConfig.colors.secondary.orange}20`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginTop: "2px",
                      }}>
                      <Check size={14} color={themeConfig.colors.secondary.orange} strokeWidth={3} />
                    </div>
                    <span
                      style={{
                        color: themeConfig.colors.text.primary,
                        fontSize: themeConfig.typography.sizes.base,
                        fontFamily: themeConfig.typography.fonts.body,
                        lineHeight: themeConfig.typography.lineHeights.relaxed,
                        flex: 1,
                      }}>
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
};

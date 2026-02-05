"use client";

import { useRef, useEffect } from "react";
import { siteContent, themeConfig } from "@/config";
import { Container } from "@/components/ui/Container";
import { motion, useScroll, useTransform } from "framer-motion";

export const CtaSection = () => {
  const { cta } = siteContent;
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetElement = document.querySelector(cta.buttonHref);
    if (targetElement) {
      const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        padding: `${themeConfig.spacing["4xl"]} ${themeConfig.spacing.lg}`,
        overflow: "hidden",
        minHeight: "500px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
      {/* Background Image with Parallax */}
      <motion.div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "120%",
          y: backgroundY,
        }}>
        <div
          style={{
            width: "100%",
            height: "100%",
            background: `url(${cta.backgroundImage}) center/cover no-repeat`,
          }}
        />
      </motion.div>

      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: `linear-gradient(135deg, rgba(15, 42, 68, 0.85), rgba(95, 125, 106, 0.7))`,
        }}
      />

      {/* Content */}
      <Container style={{ position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            textAlign: "center",
            maxWidth: "700px",
            marginLeft: "auto",
            marginRight: "auto",
          }}>
          <h2
            style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontFamily: themeConfig.typography.fonts.display,
              fontWeight: themeConfig.typography.weights.bold,
              color: themeConfig.colors.text.light,
              marginBottom: themeConfig.spacing.md,
              lineHeight: themeConfig.typography.lineHeights.tight,
            }}>
            {cta.title}
          </h2>

          <p
            style={{
              fontSize: themeConfig.typography.sizes.xl,
              fontFamily: themeConfig.typography.fonts.body,
              color: `rgba(255, 255, 255, 0.8)`,
              marginBottom: themeConfig.spacing.xl,
            }}>
            {cta.subtitle}
          </p>

          <motion.a
            href={cta.buttonHref}
            onClick={handleClick}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: `${themeConfig.spacing.md} ${themeConfig.spacing.xl}`,
              backgroundColor: themeConfig.colors.secondary.orange,
              color: themeConfig.colors.text.light,
              fontSize: themeConfig.typography.sizes.lg,
              fontFamily: themeConfig.typography.fonts.body,
              fontWeight: themeConfig.typography.weights.medium,
              borderRadius: themeConfig.borderRadius.sm,
              textDecoration: "none",
              cursor: "pointer",
              boxShadow: `0 10px 30px rgba(217, 119, 43, 0.3)`,
              transition: "all 0.3s ease",
            }}>
            {cta.buttonText}
          </motion.a>
        </motion.div>
      </Container>
    </section>
  );
};

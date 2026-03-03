"use client";

import { siteContent, themeConfig } from "@/config";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";

export const FooterSection = () => {
  const { footer } = siteContent;

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const targetElement = document.querySelector(href);
      if (targetElement) {
        const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <footer
      style={{
        backgroundColor: themeConfig.colors.primary.main,
        paddingTop: themeConfig.spacing["3xl"],
        paddingBottom: themeConfig.spacing.lg,
        position: "relative",
        overflow: "hidden",
      }}>
      {/* Decorative top border */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          background: `linear-gradient(90deg, ${themeConfig.colors.secondary.orange}, ${themeConfig.colors.secondary.green})`,
        }}
      />

      {/* Background pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.03,
          background: `
            radial-gradient(circle at 20% 50%, ${themeConfig.colors.secondary.orange} 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, ${themeConfig.colors.secondary.green} 0%, transparent 50%)
          `,
          pointerEvents: "none",
        }}
      />

      <Container style={{ position: "relative", zIndex: 1 }}>
        {/* Main footer content */}
        <div
          className="grid md:grid-cols-3 gap-12"
          style={{
            marginBottom: themeConfig.spacing.xl,
            paddingBottom: themeConfig.spacing.xl,
            borderBottom: `1px solid rgba(255, 255, 255, 0.1)`,
          }}>
          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
            <div style={{ marginBottom: themeConfig.spacing.lg }}>
              <a
                href="#inicio"
                onClick={(e) => handleNavClick(e, "#inicio")}
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: "0.5rem",
                  textDecoration: "none",
                  marginBottom: themeConfig.spacing.xs,
                }}>
                <span
                  style={{
                    fontFamily: themeConfig.typography.fonts.display,
                    fontSize: themeConfig.typography.sizes["2xl"],
                    fontWeight: themeConfig.typography.weights.bold,
                    color: themeConfig.colors.text.light,
                  }}>
                  CEZ
                </span>
                <span
                  style={{
                    fontFamily: themeConfig.typography.fonts.display,
                    fontSize: "0.875rem",
                    fontWeight: themeConfig.typography.weights.medium,
                    color: themeConfig.colors.secondary.orange,
                    letterSpacing: "2px",
                  }}>
                  SOLAR
                </span>
              </a>
              <p
                style={{
                  color: themeConfig.colors.secondary.orange,
                  fontSize: themeConfig.typography.sizes.sm,
                  fontFamily: themeConfig.typography.fonts.body,
                  marginBottom: themeConfig.spacing.md,
                }}>
                {footer.about.tagline}
              </p>
            </div>

            <p
              style={{
                color: themeConfig.colors.text.light,
                fontSize: themeConfig.typography.sizes.sm,
                fontFamily: themeConfig.typography.fonts.body,
                lineHeight: themeConfig.typography.lineHeights.relaxed,
                opacity: 0.6,
                maxWidth: "300px",
              }}>
              {footer.about.description}
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}>
            <h3
              style={{
                color: themeConfig.colors.text.light,
                fontSize: themeConfig.typography.sizes.base,
                fontFamily: themeConfig.typography.fonts.display,
                fontWeight: themeConfig.typography.weights.bold,
                marginBottom: themeConfig.spacing.lg,
              }}>
              {footer.links.title}
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: themeConfig.spacing.sm }}>
              {footer.links.items.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  style={{
                    color: themeConfig.colors.text.light,
                    fontSize: themeConfig.typography.sizes.sm,
                    fontFamily: themeConfig.typography.fonts.body,
                    textDecoration: "none",
                    opacity: 0.6,
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = "1";
                    e.currentTarget.style.color = themeConfig.colors.secondary.orange;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = "0.6";
                    e.currentTarget.style.color = themeConfig.colors.text.light;
                  }}>
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}>
            <h3
              style={{
                color: themeConfig.colors.text.light,
                fontSize: themeConfig.typography.sizes.base,
                fontFamily: themeConfig.typography.fonts.display,
                fontWeight: themeConfig.typography.weights.bold,
                marginBottom: themeConfig.spacing.lg,
              }}>
              {footer.legal.title}
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: themeConfig.spacing.sm }}>
              {footer.legal.items.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  style={{
                    color: themeConfig.colors.text.light,
                    fontSize: themeConfig.typography.sizes.sm,
                    fontFamily: themeConfig.typography.fonts.body,
                    textDecoration: "none",
                    opacity: 0.6,
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = "1";
                    e.currentTarget.style.color = themeConfig.colors.secondary.orange;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = "0.6";
                    e.currentTarget.style.color = themeConfig.colors.text.light;
                  }}>
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            textAlign: "center",
          }}>
          <p
            style={{
              color: themeConfig.colors.text.light,
              fontSize: themeConfig.typography.sizes.sm,
              fontFamily: themeConfig.typography.fonts.body,
              opacity: 0.4,
              margin: 0,
            }}>
            {footer.copyright}
          </p>
        </motion.div>
      </Container>
    </footer>
  );
};

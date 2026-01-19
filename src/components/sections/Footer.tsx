"use client";

import { siteContent, themeConfig } from "@/config";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Instagram } from "lucide-react";

export const FooterSection = () => {
  const { footer } = siteContent;
  const currentYear = new Date().getFullYear();

  const iconMap = {
    mail: Mail,
    phone: Phone,
    "map-pin": MapPin,
    linkedin: Linkedin,
    instagram: Instagram,
  };

  return (
    <footer
      style={{
        backgroundColor: themeConfig.colors.primary.main,
        paddingTop: themeConfig.spacing["4xl"],
        paddingBottom: themeConfig.spacing.xl,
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
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12" style={{ marginBottom: themeConfig.spacing["3xl"] }}>
          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}>
            <div style={{ marginBottom: themeConfig.spacing.lg }}>
              <div
                style={{
                  color: themeConfig.colors.text.light,
                  fontSize: themeConfig.typography.sizes["2xl"],
                  fontFamily: themeConfig.typography.fonts.display,
                  fontWeight: themeConfig.typography.weights.bold,
                  marginBottom: themeConfig.spacing.xs,
                }}>
                PFZ SOLAR
              </div>
              <div
                style={{
                  width: "60px",
                  height: "3px",
                  background: themeConfig.colors.secondary.orange,
                  marginBottom: themeConfig.spacing.md,
                }}
              />
            </div>

            <p
              style={{
                color: themeConfig.colors.text.light,
                fontSize: themeConfig.typography.sizes.sm,
                fontFamily: themeConfig.typography.fonts.body,
                lineHeight: themeConfig.typography.lineHeights.relaxed,
                opacity: 0.9,
              }}>
              {footer.about.description}
            </p>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}>
            <h3
              style={{
                color: themeConfig.colors.text.light,
                fontSize: themeConfig.typography.sizes.lg,
                fontFamily: themeConfig.typography.fonts.display,
                fontWeight: themeConfig.typography.weights.bold,
                marginBottom: themeConfig.spacing.lg,
              }}>
              {footer.contact.title}
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: themeConfig.spacing.md }}>
              {footer.contact.items.map((item, index) => {
                const IconComponent = iconMap[item.icon as keyof typeof iconMap];

                if (item.href) {
                  return (
                    <a
                      key={index}
                      href={item.href}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: themeConfig.spacing.sm,
                        color: themeConfig.colors.text.light,
                        fontSize: themeConfig.typography.sizes.sm,
                        fontFamily: themeConfig.typography.fonts.body,
                        textDecoration: "none",
                        opacity: 0.9,
                        transition: themeConfig.transitions.smooth,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.opacity = "1";
                        e.currentTarget.style.color = themeConfig.colors.secondary.orange;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.opacity = "0.9";
                        e.currentTarget.style.color = themeConfig.colors.text.light;
                      }}>
                      <IconComponent size={18} />
                      {item.text}
                    </a>
                  );
                } else {
                  return (
                    <div
                      key={index}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: themeConfig.spacing.sm,
                        color: themeConfig.colors.text.light,
                        fontSize: themeConfig.typography.sizes.sm,
                        fontFamily: themeConfig.typography.fonts.body,
                        opacity: 0.9,
                      }}>
                      <IconComponent size={18} style={{ marginTop: "2px", flexShrink: 0 }} />
                      {item.text}
                    </div>
                  );
                }
              })}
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
                fontSize: themeConfig.typography.sizes.lg,
                fontFamily: themeConfig.typography.fonts.display,
                fontWeight: themeConfig.typography.weights.bold,
                marginBottom: themeConfig.spacing.lg,
              }}>
              Legal
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: themeConfig.spacing.sm }}>
              {footer.legal.links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  style={{
                    color: themeConfig.colors.text.light,
                    fontSize: themeConfig.typography.sizes.sm,
                    fontFamily: themeConfig.typography.fonts.body,
                    textDecoration: "none",
                    opacity: 0.9,
                    transition: themeConfig.transitions.smooth,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = "1";
                    e.currentTarget.style.color = themeConfig.colors.secondary.orange;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = "0.9";
                    e.currentTarget.style.color = themeConfig.colors.text.light;
                  }}>
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}>
            <h3
              style={{
                color: themeConfig.colors.text.light,
                fontSize: themeConfig.typography.sizes.lg,
                fontFamily: themeConfig.typography.fonts.display,
                fontWeight: themeConfig.typography.weights.bold,
                marginBottom: themeConfig.spacing.lg,
              }}>
              Redes Sociales
            </h3>

            <div style={{ display: "flex", gap: themeConfig.spacing.md }}>
              {footer.social.map((link, index) => {
                const IconComponent = iconMap[link.icon as keyof typeof iconMap];

                return (
                  <motion.a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -4 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "48px",
                      height: "48px",
                      borderRadius: themeConfig.borderRadius.md,
                      background: `rgba(244, 246, 240, 0.1)`,
                      border: `1px solid rgba(244, 246, 240, 0.2)`,
                      color: themeConfig.colors.text.light,
                      transition: themeConfig.transitions.smooth,
                      textDecoration: "none",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = themeConfig.colors.secondary.orange;
                      e.currentTarget.style.borderColor = themeConfig.colors.secondary.orange;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "rgba(244, 246, 240, 0.1)";
                      e.currentTarget.style.borderColor = "rgba(244, 246, 240, 0.2)";
                    }}>
                    <IconComponent size={22} strokeWidth={1.5} />
                  </motion.a>
                );
              })}
            </div>

            <p
              style={{
                color: themeConfig.colors.text.light,
                fontSize: themeConfig.typography.sizes.xs,
                fontFamily: themeConfig.typography.fonts.body,
                lineHeight: themeConfig.typography.lineHeights.relaxed,
                opacity: 0.8,
                marginTop: themeConfig.spacing.lg,
              }}>
              Seguinos para estar al día con las novedades del parque solar.
            </p>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            borderTop: `1px solid rgba(244, 246, 240, 0.2)`,
            paddingTop: themeConfig.spacing.lg,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: themeConfig.spacing.sm,
          }}
          className="md:flex-row md:justify-between">
          <p
            style={{
              color: themeConfig.colors.text.light,
              fontSize: themeConfig.typography.sizes.sm,
              fontFamily: themeConfig.typography.fonts.body,
              opacity: 0.8,
              margin: 0,
            }}>
            © {currentYear} PFZ Solar. Todos los derechos reservados.
          </p>

          <p
            style={{
              color: themeConfig.colors.text.light,
              fontSize: themeConfig.typography.sizes.xs,
              fontFamily: themeConfig.typography.fonts.body,
              opacity: 0.6,
              margin: 0,
            }}>
            Cooperativa Eléctrica de Zárate
          </p>
        </motion.div>
      </Container>
    </footer>
  );
};

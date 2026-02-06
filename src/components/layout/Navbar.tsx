"use client";

import { useState, useEffect } from "react";
import { siteContent, themeConfig } from "@/config";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  isVisible?: boolean;
  heroComplete?: boolean;
}

/**
 * - Siempre tiene fondo verde
 * - Contenido siempre centrado y en posición fija
 * - Solo el fondo/pill se contrae cuando heroComplete es true
 */
export const Navbar = ({ isVisible = true, heroComplete = false }: NavbarProps) => {
  const { navigation } = siteContent;
  const { colors, typography, zIndex } = themeConfig;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // El navbar se contrae cuando el hero está completo
  const isCompact = heroComplete;

  useEffect(() => {
    const handleScroll = () => {
      // Detectar sección activa
      const sections = document.querySelectorAll("section[id]");
      const scrollY = window.pageYOffset;

      sections.forEach((section) => {
        const sectionElement = section as HTMLElement;
        const sectionHeight = sectionElement.offsetHeight;
        const sectionTop = sectionElement.offsetTop - 200;
        const sectionId = section.getAttribute("id");

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          setActiveSection(`#${sectionId}`);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  // Links sin el CTA
  const menuLinks = navigation.links.filter((link) => !("isCta" in link && link.isCta));
  const ctaLink = navigation.links.find((link) => "isCta" in link && link.isCta);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.header
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="fixed top-0 left-0 right-0"
          style={{
            zIndex: zIndex.fixed,
            padding: "0.75rem",
          }}>
          {/* Contenedor exterior con fondo pill */}
          <nav
            style={{
              maxWidth: isCompact ? "900px" : "calc(100% - 1.5rem)",
              width: "100%",
              margin: "0 auto",
              padding: isCompact ? "0.5rem 1.5rem" : "0.75rem 2rem",
              backgroundColor: colors.secondary.green,
              borderRadius: "9999px",
              boxShadow: isCompact ? "0 4px 20px rgba(0, 0, 0, 0.25)" : "0 2px 10px rgba(0, 0, 0, 0.1)",
              transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr",
              alignItems: "center",
              gap: "2rem",
            }}>
            {/* Izquierda: Links de secciones (solo desktop) */}
            <div className="hidden md:flex" style={{ justifyContent: "flex-start" }}>
              <ul
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "2rem",
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                }}>
                {menuLinks.map((link, index) => {
                  const isActive = activeSection === link.href;
                  return (
                    <li key={index}>
                      <a
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        style={{
                          color: colors.text.light,
                          fontSize: "0.875rem",
                          fontWeight: typography.weights.medium,
                          textDecoration: "none",
                          position: "relative",
                          opacity: isActive ? 1 : 0.85,
                          transition: "all 0.3s ease",
                          whiteSpace: "nowrap",
                        }}>
                        {link.label}
                        <span
                          style={{
                            position: "absolute",
                            bottom: "-4px",
                            left: 0,
                            width: isActive ? "100%" : "0",
                            height: "2px",
                            backgroundColor: colors.secondary.orange,
                            transition: "width 0.4s ease",
                          }}
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Centro: Logo */}
            <a
              href="#inicio"
              onClick={(e) => handleNavClick(e, "#inicio")}
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "center",
                gap: "0.4rem",
                textDecoration: "none",
              }}>
              <span
                style={{
                  fontFamily: typography.fonts.display,
                  fontSize: "1.5rem",
                  fontWeight: typography.weights.bold,
                  color: colors.text.light,
                }}>
                {navigation.logo.text}
              </span>
              <span
                style={{
                  fontFamily: typography.fonts.display,
                  fontSize: "0.75rem",
                  fontWeight: typography.weights.medium,
                  color: colors.secondary.orange,
                  letterSpacing: "2px",
                }}>
                {navigation.logo.solar}
              </span>
            </a>

            {/* Derecha: CTA (desktop) / Hamburger (mobile) */}
            <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center" }}>
              {/* CTA solo en desktop */}
              {ctaLink && (
                <a
                  href={ctaLink.href}
                  onClick={(e) => handleNavClick(e, ctaLink.href)}
                  className="hidden md:inline-flex group"
                  style={{
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.625rem 1.25rem",
                    backgroundColor: colors.secondary.orange,
                    color: colors.text.light,
                    fontSize: "0.875rem",
                    fontWeight: typography.weights.medium,
                    textDecoration: "none",
                    borderRadius: "9999px",
                    transition: "all 0.3s ease",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#c46a24";
                    e.currentTarget.style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = colors.secondary.orange;
                    e.currentTarget.style.transform = "translateY(0)";
                  }}>
                  {ctaLink.label}
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="group-hover:translate-x-0.5"
                    style={{ transition: "transform 0.3s ease" }}>
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              )}

              {/* Mobile Toggle - SOLO en mobile, sin display inline que sobrescriba */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle menu"
                className="md:hidden flex"
                style={{
                  flexDirection: "column",
                  gap: "5px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "5px",
                }}>
                <motion.span
                  animate={{ rotate: isMobileMenuOpen ? 45 : 0, y: isMobileMenuOpen ? 7 : 0 }}
                  style={{ width: "22px", height: "2px", backgroundColor: colors.text.light }}
                />
                <motion.span
                  animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
                  style={{ width: "22px", height: "2px", backgroundColor: colors.text.light }}
                />
                <motion.span
                  animate={{ rotate: isMobileMenuOpen ? -45 : 0, y: isMobileMenuOpen ? -7 : 0 }}
                  style={{ width: "22px", height: "2px", backgroundColor: colors.text.light }}
                />
              </button>
            </div>
          </nav>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, x: "100%" }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: "100%" }}
                transition={{ duration: 0.3 }}
                className="md:hidden"
                style={{
                  position: "fixed",
                  top: 0,
                  right: 0,
                  width: "80%",
                  maxWidth: "400px",
                  height: "100vh",
                  backgroundColor: colors.secondary.green,
                  padding: "6rem 2rem 2rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "2rem",
                }}>
                {navigation.links.map((link, index) => {
                  const isCta = "isCta" in link && link.isCta;
                  return (
                    <motion.a
                      key={index}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      style={{
                        color: colors.text.light,
                        fontSize: "1.5rem",
                        fontFamily: typography.fonts.display,
                        fontWeight: typography.weights.medium,
                        textDecoration: "none",
                        padding: isCta ? "1rem 2rem" : "0",
                        backgroundColor: isCta ? colors.secondary.orange : "transparent",
                        borderRadius: isCta ? "9999px" : "0",
                        textAlign: isCta ? "center" : "left",
                        marginTop: isCta ? "auto" : "0",
                        display: isCta ? "flex" : "block",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "0.5rem",
                      }}>
                      {link.label}
                      {isCta && (
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2">
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      )}
                    </motion.a>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  );
};

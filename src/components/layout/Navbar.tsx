"use client";

import { useState, useEffect } from "react";
import { siteContent, themeConfig } from "@/config";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  isVisible?: boolean;
}

export const Navbar = ({ isVisible = true }: NavbarProps) => {
  const { navigation } = siteContent;
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.pageYOffset > 100);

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
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: themeConfig.zIndex.fixed,
            padding: isScrolled ? "1rem 0" : "1.5rem 0",
            backgroundColor: isScrolled ? themeConfig.colors.primary.main : "transparent",
            boxShadow: isScrolled ? "0 4px 20px rgba(0, 0, 0, 0.1)" : "none",
            transition: "padding 0.4s ease, background-color 0.4s ease, box-shadow 0.4s ease",
          }}>
          <div
            style={{
              maxWidth: "1400px",
              margin: "0 auto",
              padding: "0 2rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}>
            {/* Logo */}
            <a
              href="#inicio"
              onClick={(e) => handleNavClick(e, "#inicio")}
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: "0.5rem",
                textDecoration: "none",
              }}>
              <span
                style={{
                  fontFamily: themeConfig.typography.fonts.display,
                  fontSize: "1.75rem",
                  fontWeight: themeConfig.typography.weights.bold,
                  color: themeConfig.colors.text.light,
                }}>
                {navigation.logo.text}
              </span>
              <span
                style={{
                  fontFamily: themeConfig.typography.fonts.display,
                  fontSize: "0.875rem",
                  fontWeight: themeConfig.typography.weights.medium,
                  color: themeConfig.colors.secondary.orange,
                  letterSpacing: "2px",
                }}>
                {navigation.logo.solar}
              </span>
            </a>

            {/* Desktop Menu */}
            <ul
              className="hidden md:flex"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "2.5rem",
                listStyle: "none",
                margin: 0,
                padding: 0,
              }}>
              {navigation.links.map((link, index) => {
                const isActive = activeSection === link.href;
                const isCta = "isCta" in link && link.isCta;

                return (
                  <li key={index}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      style={{
                        color: themeConfig.colors.text.light,
                        fontSize: "0.9rem",
                        fontWeight: themeConfig.typography.weights.medium,
                        textDecoration: "none",
                        position: "relative",
                        padding: isCta ? "0.75rem 1.5rem" : "0",
                        backgroundColor: isCta ? themeConfig.colors.secondary.orange : "transparent",
                        borderRadius: isCta ? "4px" : "0",
                        transition: "all 0.3s ease",
                      }}
                      onMouseEnter={(e) => {
                        if (isCta) {
                          e.currentTarget.style.backgroundColor = "#c46a24";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (isCta) {
                          e.currentTarget.style.backgroundColor = themeConfig.colors.secondary.orange;
                        }
                      }}>
                      {link.label}
                      {!isCta && (
                        <span
                          style={{
                            position: "absolute",
                            bottom: "-4px",
                            left: 0,
                            width: isActive ? "100%" : "0",
                            height: "2px",
                            backgroundColor: themeConfig.colors.secondary.orange,
                            transition: "width 0.4s ease",
                          }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Mobile Toggle */}
            <button
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "5px",
              }}>
              <motion.span
                animate={{
                  rotate: isMobileMenuOpen ? 45 : 0,
                  y: isMobileMenuOpen ? 7 : 0,
                }}
                style={{
                  width: "25px",
                  height: "2px",
                  backgroundColor: themeConfig.colors.text.light,
                }}
              />
              <motion.span
                animate={{
                  opacity: isMobileMenuOpen ? 0 : 1,
                }}
                style={{
                  width: "25px",
                  height: "2px",
                  backgroundColor: themeConfig.colors.text.light,
                }}
              />
              <motion.span
                animate={{
                  rotate: isMobileMenuOpen ? -45 : 0,
                  y: isMobileMenuOpen ? -7 : 0,
                }}
                style={{
                  width: "25px",
                  height: "2px",
                  backgroundColor: themeConfig.colors.text.light,
                }}
              />
            </button>
          </div>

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
                  backgroundColor: themeConfig.colors.primary.main,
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
                        color: themeConfig.colors.text.light,
                        fontSize: "1.5rem",
                        fontFamily: themeConfig.typography.fonts.display,
                        fontWeight: themeConfig.typography.weights.medium,
                        textDecoration: "none",
                        padding: isCta ? "1rem 2rem" : "0",
                        backgroundColor: isCta ? themeConfig.colors.secondary.orange : "transparent",
                        borderRadius: isCta ? "4px" : "0",
                        textAlign: isCta ? "center" : "left",
                        marginTop: isCta ? "auto" : "0",
                      }}>
                      {link.label}
                    </motion.a>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

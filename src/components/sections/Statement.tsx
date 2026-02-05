"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { themeConfig, siteContent } from "@/config";

export const StatementSection = () => {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Iconos SVG inline para el texto
  const SunIcon = () => (
    <span
      className="inline-flex items-center justify-center w-10 h-10 md:w-14 md:h-14 mx-2 rounded-full align-middle"
      style={{ backgroundColor: themeConfig.colors.secondary.orange }}>
      <svg className="w-5 h-5 md:w-7 md:h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="4" />
        <path
          d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </span>
  );

  const LeafIcon = () => (
    <span
      className="inline-flex items-center justify-center w-10 h-10 md:w-14 md:h-14 mx-2 rounded-full align-middle"
      style={{ backgroundColor: themeConfig.colors.secondary.green }}>
      <svg className="w-5 h-5 md:w-7 md:h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66.95-2.3c.48.17.98.3 1.34.3C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8z" />
      </svg>
    </span>
  );

  return (
    <section
      ref={ref}
      className="relative py-20 md:py-32 lg:py-40"
      style={{ backgroundColor: themeConfig.colors.background.light }}>
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl mx-auto">
          <p
            className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl leading-relaxed md:leading-relaxed lg:leading-relaxed font-light italic"
            style={{
              color: themeConfig.colors.text.primary,
              fontFamily: themeConfig.typography.fonts.body,
            }}>
            Creemos que la energía limpia
            <SunIcon />
            no es solo una meta — es una responsabilidad. Como cooperativa con 90 años de historia, estamos
            comprometidos con el desarrollo de infraestructura solar para construir un futuro sostenible. Ya sea para
            fortalecer tu empresa o liderar el cambio hacia un
            <LeafIcon />
            territorio más verde, tu visión merece destacar.
          </p>
        </motion.div>

        {/* Línea divisoria sutil */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="mt-16 md:mt-24 max-w-4xl mx-auto h-px origin-left"
          style={{ backgroundColor: themeConfig.colors.border.medium }}
        />
      </div>
    </section>
  );
};

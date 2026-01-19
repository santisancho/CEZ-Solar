'use client';

import { siteContent, themeConfig } from '@/config';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { motion } from 'framer-motion';

export const Hero = () => {
  const { hero } = siteContent;

  return (
    <section
      id="hero"
      style={{
        backgroundColor: themeConfig.colors.background.light,
        paddingTop: themeConfig.spacing['4xl'],
        paddingBottom: themeConfig.spacing['4xl'],
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center'
      }}
    >
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Contenido */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p
              style={{
                color: themeConfig.colors.text.secondary,
                fontSize: themeConfig.typography.sizes.sm,
                fontFamily: themeConfig.typography.fonts.body,
                fontWeight: themeConfig.typography.weights.medium,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: themeConfig.spacing.md
              }}
            >
              {hero.eyebrow}
            </p>

            <h1
              style={{
                color: themeConfig.colors.primary.main,
                fontSize: themeConfig.typography.sizes['6xl'],
                fontFamily: themeConfig.typography.fonts.display,
                fontWeight: themeConfig.typography.weights.bold,
                lineHeight: themeConfig.typography.lineHeights.tight,
                marginBottom: themeConfig.spacing.lg
              }}
              className="text-4xl md:text-5xl lg:text-6xl"
            >
              {hero.title}
            </h1>

            <p
              style={{
                color: themeConfig.colors.text.primary,
                fontSize: themeConfig.typography.sizes.xl,
                fontFamily: themeConfig.typography.fonts.body,
                lineHeight: themeConfig.typography.lineHeights.relaxed,
                marginBottom: themeConfig.spacing.xl
              }}
              className="text-lg md:text-xl"
            >
              {hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-4" style={{ marginBottom: themeConfig.spacing['2xl'] }}>
              <Button
                variant="primary"
                size="lg"
                href={hero.cta.primary.href}
              >
                {hero.cta.primary.text}
              </Button>

              <Button
                variant="outline"
                size="lg"
                href={hero.cta.secondary.href}
              >
                {hero.cta.secondary.text}
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              {hero.stats.map((stat, index) => (
                <div key={index}>
                  <div
                    style={{
                      color: themeConfig.colors.secondary.orange,
                      fontSize: themeConfig.typography.sizes['3xl'],
                      fontFamily: themeConfig.typography.fonts.display,
                      fontWeight: themeConfig.typography.weights.bold,
                      marginBottom: themeConfig.spacing.xs
                    }}
                    className="text-2xl md:text-3xl"
                  >
                    {stat.value}
                    <span style={{ fontSize: themeConfig.typography.sizes.xl }} className="text-lg md:text-xl">
                      {stat.suffix}
                    </span>
                  </div>
                  <div
                    style={{
                      color: themeConfig.colors.text.secondary,
                      fontSize: themeConfig.typography.sizes.sm,
                      fontFamily: themeConfig.typography.fonts.body
                    }}
                    className="text-xs md:text-sm"
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Imagen placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              backgroundColor: themeConfig.colors.primary.main,
              borderRadius: themeConfig.borderRadius.xl,
              aspectRatio: '4/3',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <p
              style={{
                color: themeConfig.colors.text.light,
                fontFamily: themeConfig.typography.fonts.body,
                fontSize: themeConfig.typography.sizes.lg
              }}
            >
              [Imagen: Parque Solar]
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

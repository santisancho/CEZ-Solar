'use client';

import { siteContent, themeConfig } from '@/config';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { motion } from 'framer-motion';
import { Building2, Network, TrendingUp } from 'lucide-react';

const featureIcons = [Building2, Network, TrendingUp];

export const About = () => {
  const { about } = siteContent;

  return (
    <section
      id="about"
      style={{
        backgroundColor: themeConfig.colors.primary.main,
        paddingTop: themeConfig.spacing['4xl'],
        paddingBottom: themeConfig.spacing['4xl']
      }}
    >
      <Container>
        {/* Header */}
        <div className="text-center" style={{ marginBottom: themeConfig.spacing['3xl'] }}>
          <h2
            style={{
              color: themeConfig.colors.text.light,
              fontSize: themeConfig.typography.sizes['5xl'],
              fontFamily: themeConfig.typography.fonts.display,
              fontWeight: themeConfig.typography.weights.bold,
              marginBottom: themeConfig.spacing.lg
            }}
            className="text-3xl md:text-4xl lg:text-5xl"
          >
            {about.sectionTitle}
          </h2>

          <p
            style={{
              color: themeConfig.colors.background.light,
              fontSize: themeConfig.typography.sizes.xl,
              fontFamily: themeConfig.typography.fonts.body,
              lineHeight: themeConfig.typography.lineHeights.relaxed,
              maxWidth: '800px',
              marginLeft: 'auto',
              marginRight: 'auto',
              opacity: 0.9
            }}
            className="text-lg md:text-xl"
          >
            {about.intro}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {about.features.map((feature, index) => {
            const IconComponent = featureIcons[index];

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card
                  hover
                  customBgColor="rgba(244, 246, 240, 0.05)"
                  customBorderColor="rgba(244, 246, 240, 0.2)"
                  className="h-full backdrop-blur-sm"
                >
                  <div style={{ marginBottom: themeConfig.spacing.md }}>
                    <IconComponent
                      size={48}
                      color={themeConfig.colors.secondary.orange}
                      strokeWidth={1.5}
                    />
                  </div>

                  <h3
                    style={{
                      color: themeConfig.colors.text.light,
                      fontSize: themeConfig.typography.sizes['2xl'],
                      fontFamily: themeConfig.typography.fonts.display,
                      fontWeight: themeConfig.typography.weights.bold,
                      marginBottom: themeConfig.spacing.sm
                    }}
                    className="text-xl md:text-2xl"
                  >
                    {feature.title}
                  </h3>

                  <p
                    style={{
                      color: themeConfig.colors.background.light,
                      fontSize: themeConfig.typography.sizes.base,
                      fontFamily: themeConfig.typography.fonts.body,
                      lineHeight: themeConfig.typography.lineHeights.relaxed,
                      opacity: 0.9
                    }}
                  >
                    {feature.description}
                  </p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

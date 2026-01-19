'use client';

import { siteContent, themeConfig } from '@/config';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { motion } from 'framer-motion';
import { TrendingUp, ShieldCheck, Zap, Leaf } from 'lucide-react';

const iconMap = {
  'chart-line': TrendingUp,
  'shield-check': ShieldCheck,
  'zap': Zap,
  'leaf': Leaf
};

export const Propuesta = () => {
  const { propuesta } = siteContent;

  return (
    <section
      id="propuesta"
      style={{
        backgroundColor: themeConfig.colors.background.light,
        paddingTop: themeConfig.spacing['4xl'],
        paddingBottom: themeConfig.spacing['4xl']
      }}
    >
      <Container>
        {/* Header */}
        <div className="text-center" style={{ marginBottom: themeConfig.spacing['3xl'] }}>
          <h2
            style={{
              color: themeConfig.colors.primary.main,
              fontSize: themeConfig.typography.sizes['5xl'],
              fontFamily: themeConfig.typography.fonts.display,
              fontWeight: themeConfig.typography.weights.bold,
              marginBottom: themeConfig.spacing.lg
            }}
            className="text-3xl md:text-4xl lg:text-5xl"
          >
            {propuesta.sectionTitle}
          </h2>

          <p
            style={{
              color: themeConfig.colors.text.primary,
              fontSize: themeConfig.typography.sizes.xl,
              fontFamily: themeConfig.typography.fonts.body,
              lineHeight: themeConfig.typography.lineHeights.relaxed,
              maxWidth: '800px',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}
            className="text-lg md:text-xl"
          >
            {propuesta.sectionSubtitle}
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {propuesta.pillars.map((pillar, index) => {
            const IconComponent = iconMap[pillar.icon as keyof typeof iconMap];
            const iconColor = pillar.color === 'primary'
              ? themeConfig.colors.primary.main
              : themeConfig.colors.secondary.orange;

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover className="h-full">
                  <div style={{ marginBottom: themeConfig.spacing.md }}>
                    <IconComponent
                      size={48}
                      color={iconColor}
                      strokeWidth={1.5}
                    />
                  </div>

                  <h3
                    style={{
                      color: themeConfig.colors.primary.main,
                      fontSize: themeConfig.typography.sizes['2xl'],
                      fontFamily: themeConfig.typography.fonts.display,
                      fontWeight: themeConfig.typography.weights.bold,
                      marginBottom: themeConfig.spacing.sm
                    }}
                    className="text-xl md:text-2xl"
                  >
                    {pillar.title}
                  </h3>

                  <p
                    style={{
                      color: themeConfig.colors.text.primary,
                      fontSize: themeConfig.typography.sizes.base,
                      fontFamily: themeConfig.typography.fonts.body,
                      lineHeight: themeConfig.typography.lineHeights.relaxed
                    }}
                  >
                    {pillar.description}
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

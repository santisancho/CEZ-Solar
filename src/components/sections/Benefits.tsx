'use client';

import { siteContent, themeConfig } from '@/config';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { motion } from 'framer-motion';
import { Calculator, Settings, Briefcase, Target } from 'lucide-react';

const iconMap = {
  'calculator': Calculator,
  'settings': Settings,
  'briefcase': Briefcase,
  'target': Target
};

export const Benefits = () => {
  const { benefits } = siteContent;

  return (
    <section
      id="beneficios"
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
            {benefits.sectionTitle}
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
            {benefits.sectionSubtitle}
          </p>
        </div>

        {/* Target Roles Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {benefits.targetRoles.map((role, index) => {
            const IconComponent = iconMap[role.icon as keyof typeof iconMap];

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card hover className="h-full">
                  <div className="flex items-start gap-4" style={{ marginBottom: themeConfig.spacing.md }}>
                    <IconComponent
                      size={40}
                      color={themeConfig.colors.secondary.orange}
                      strokeWidth={1.5}
                    />
                    <div>
                      <h3
                        style={{
                          color: themeConfig.colors.primary.main,
                          fontSize: themeConfig.typography.sizes['2xl'],
                          fontFamily: themeConfig.typography.fonts.display,
                          fontWeight: themeConfig.typography.weights.bold,
                          marginBottom: themeConfig.spacing.xs
                        }}
                        className="text-xl md:text-2xl"
                      >
                        {role.role}
                      </h3>
                      <p
                        style={{
                          color: themeConfig.colors.text.secondary,
                          fontSize: themeConfig.typography.sizes.sm,
                          fontFamily: themeConfig.typography.fonts.body,
                          fontWeight: themeConfig.typography.weights.medium
                        }}
                      >
                        {role.focus}
                      </p>
                    </div>
                  </div>

                  <ul style={{ listStyleType: 'none', padding: 0 }}>
                    {role.benefits.map((benefit, idx) => (
                      <li
                        key={idx}
                        style={{
                          color: themeConfig.colors.text.primary,
                          fontSize: themeConfig.typography.sizes.base,
                          fontFamily: themeConfig.typography.fonts.body,
                          lineHeight: themeConfig.typography.lineHeights.relaxed,
                          marginBottom: themeConfig.spacing.sm,
                          paddingLeft: themeConfig.spacing.md,
                          position: 'relative'
                        }}
                      >
                        <span
                          style={{
                            position: 'absolute',
                            left: 0,
                            color: themeConfig.colors.secondary.orange,
                            fontWeight: themeConfig.typography.weights.bold
                          }}
                        >
                          •
                        </span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

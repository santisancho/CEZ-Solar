import { siteContent, themeConfig } from '@/config';
import { Container } from '@/components/ui/Container';
import { Mail, Phone, MapPin, Linkedin, Instagram } from 'lucide-react';

const iconMap = {
  'mail': Mail,
  'phone': Phone,
  'map-pin': MapPin,
  'linkedin': Linkedin,
  'instagram': Instagram
};

export const Footer = () => {
  const { footer } = siteContent;

  return (
    <footer
      style={{
        backgroundColor: themeConfig.colors.primary.main,
        paddingTop: themeConfig.spacing['4xl'],
        paddingBottom: themeConfig.spacing.xl
      }}
    >
      <Container>
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-12" style={{ marginBottom: themeConfig.spacing['2xl'] }}>
          {/* About Column */}
          <div>
            <h3
              style={{
                color: themeConfig.colors.text.light,
                fontSize: themeConfig.typography.sizes.xl,
                fontFamily: themeConfig.typography.fonts.display,
                fontWeight: themeConfig.typography.weights.bold,
                marginBottom: themeConfig.spacing.md
              }}
            >
              {footer.about.title}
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
              {footer.about.description}
            </p>
          </div>

          {/* Contact Column */}
          <div>
            <h3
              style={{
                color: themeConfig.colors.text.light,
                fontSize: themeConfig.typography.sizes.xl,
                fontFamily: themeConfig.typography.fonts.display,
                fontWeight: themeConfig.typography.weights.bold,
                marginBottom: themeConfig.spacing.md
              }}
            >
              {footer.contact.title}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: themeConfig.spacing.sm }}>
              {footer.contact.items.map((item, index) => {
                const IconComponent = iconMap[item.icon as keyof typeof iconMap];
                const content = (
                  <div style={{ display: 'flex', alignItems: 'center', gap: themeConfig.spacing.sm }}>
                    <IconComponent
                      size={20}
                      color={themeConfig.colors.secondary.orange}
                      strokeWidth={1.5}
                    />
                    <span
                      style={{
                        color: themeConfig.colors.background.light,
                        fontSize: themeConfig.typography.sizes.base,
                        fontFamily: themeConfig.typography.fonts.body,
                        opacity: 0.9
                      }}
                    >
                      {item.text}
                    </span>
                  </div>
                );

                return item.href ? (
                  <a
                    key={index}
                    href={item.href}
                    style={{ textDecoration: 'none' }}
                    className="hover:opacity-75 transition-opacity"
                  >
                    {content}
                  </a>
                ) : (
                  <div key={index}>{content}</div>
                );
              })}
            </div>
          </div>

          {/* Social Column */}
          <div>
            <h3
              style={{
                color: themeConfig.colors.text.light,
                fontSize: themeConfig.typography.sizes.xl,
                fontFamily: themeConfig.typography.fonts.display,
                fontWeight: themeConfig.typography.weights.bold,
                marginBottom: themeConfig.spacing.md
              }}
            >
              Síguenos
            </h3>
            <div style={{ display: 'flex', gap: themeConfig.spacing.md }}>
              {footer.social.map((social, index) => {
                const IconComponent = iconMap[social.icon as keyof typeof iconMap];
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '40px',
                      height: '40px',
                      backgroundColor: 'rgba(244, 246, 240, 0.1)',
                      borderRadius: themeConfig.borderRadius.md,
                      transition: `all ${themeConfig.animations.durations.normal} ${themeConfig.animations.easings.easeInOut}`
                    }}
                    className="hover:bg-opacity-20"
                  >
                    <IconComponent
                      size={20}
                      color={themeConfig.colors.text.light}
                      strokeWidth={1.5}
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div
          style={{
            height: '1px',
            backgroundColor: 'rgba(244, 246, 240, 0.2)',
            marginTop: themeConfig.spacing.xl,
            marginBottom: themeConfig.spacing.xl
          }}
        />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p
            style={{
              color: themeConfig.colors.background.light,
              fontSize: themeConfig.typography.sizes.sm,
              fontFamily: themeConfig.typography.fonts.body,
              opacity: 0.9
            }}
          >
            {footer.legal.copyright}
          </p>

          <div style={{ display: 'flex', gap: themeConfig.spacing.lg }}>
            {footer.legal.links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                style={{
                  color: themeConfig.colors.background.light,
                  fontSize: themeConfig.typography.sizes.sm,
                  fontFamily: themeConfig.typography.fonts.body,
                  textDecoration: 'none',
                  opacity: 0.9,
                  transition: `opacity ${themeConfig.animations.durations.normal} ${themeConfig.animations.easings.easeInOut}`
                }}
                className="hover:opacity-75"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
};

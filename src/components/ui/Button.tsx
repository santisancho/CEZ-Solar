import { themeConfig } from '@/config';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  className?: string;
  customBgColor?: string;
  customTextColor?: string;
  customBorderColor?: string;
  type?: 'button' | 'submit' | 'reset';
}

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  customBgColor,
  customTextColor,
  customBorderColor,
  type = 'button'
}: ButtonProps) => {
  const bgColor = customBgColor || (
    variant === 'primary' ? themeConfig.colors.primary.main :
    variant === 'secondary' ? themeConfig.colors.secondary.orange :
    'transparent'
  );

  const textColor = customTextColor || (
    variant === 'outline' ? themeConfig.colors.primary.main :
    themeConfig.colors.text.light
  );

  const borderColor = customBorderColor || (
    variant === 'outline' ? themeConfig.colors.primary.main : 'transparent'
  );

  const padding = size === 'sm' ? `${themeConfig.spacing.xs} ${themeConfig.spacing.sm}` :
                  size === 'lg' ? `${themeConfig.spacing.md} ${themeConfig.spacing.xl}` :
                  `${themeConfig.spacing.sm} ${themeConfig.spacing.lg}`;

  const fontSize = size === 'sm' ? themeConfig.typography.sizes.sm :
                   size === 'lg' ? themeConfig.typography.sizes.lg :
                   themeConfig.typography.sizes.base;

  const baseStyles = {
    backgroundColor: bgColor,
    color: textColor,
    borderColor: borderColor,
    borderWidth: variant === 'outline' ? '2px' : '0',
    borderStyle: 'solid',
    padding: padding,
    fontSize: fontSize,
    fontFamily: themeConfig.typography.fonts.body,
    fontWeight: themeConfig.typography.weights.medium,
    borderRadius: themeConfig.borderRadius.md,
    cursor: 'pointer',
    transition: `all ${themeConfig.animations.durations.normal} ${themeConfig.animations.easings.easeInOut}`,
    display: 'inline-block',
    textDecoration: 'none'
  };

  const Component = href ? 'a' : 'button';

  return (
    <Component
      href={href}
      onClick={onClick}
      type={!href ? type : undefined}
      style={baseStyles}
      className={`hover:opacity-90 ${className}`}
    >
      {children}
    </Component>
  );
};

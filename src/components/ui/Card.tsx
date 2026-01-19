import { themeConfig } from '@/config';

interface CardProps {
  children: React.ReactNode;
  customBgColor?: string;
  customBorderColor?: string;
  hover?: boolean;
  className?: string;
}

export const Card = ({
  children,
  customBgColor,
  customBorderColor,
  hover = false,
  className = ''
}: CardProps) => {
  const bgColor = customBgColor || themeConfig.colors.background.light;
  const borderColor = customBorderColor || themeConfig.colors.border.light;

  const baseStyles = {
    backgroundColor: bgColor,
    borderColor: borderColor,
    borderWidth: '1px',
    borderStyle: 'solid',
    borderRadius: themeConfig.borderRadius.lg,
    padding: themeConfig.spacing.xl,
    boxShadow: themeConfig.shadows.md,
    transition: `all ${themeConfig.animations.durations.normal} ${themeConfig.animations.easings.easeInOut}`
  };

  return (
    <div
      style={baseStyles}
      className={`${hover ? 'hover:shadow-xl hover:-translate-y-1' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

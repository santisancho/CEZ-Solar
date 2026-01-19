import { themeConfig } from '@/config';

interface TextareaProps {
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  error?: string;
  rows?: number;
}

export const Textarea = ({
  name,
  label,
  placeholder,
  required = false,
  value,
  onChange,
  error,
  rows = 5
}: TextareaProps) => {
  const textareaStyles = {
    width: '100%',
    padding: themeConfig.spacing.sm,
    fontSize: themeConfig.typography.sizes.base,
    fontFamily: themeConfig.typography.fonts.body,
    color: themeConfig.colors.text.primary,
    backgroundColor: themeConfig.colors.background.light,
    border: `1px solid ${error ? themeConfig.colors.text.accent : themeConfig.colors.border.medium}`,
    borderRadius: themeConfig.borderRadius.md,
    outline: 'none',
    resize: 'vertical' as const,
    transition: `all ${themeConfig.animations.durations.normal} ${themeConfig.animations.easings.easeInOut}`
  };

  const labelStyles = {
    display: 'block',
    marginBottom: themeConfig.spacing.xs,
    fontSize: themeConfig.typography.sizes.sm,
    fontFamily: themeConfig.typography.fonts.body,
    fontWeight: themeConfig.typography.weights.medium,
    color: themeConfig.colors.text.primary
  };

  const errorStyles = {
    marginTop: themeConfig.spacing.xs,
    fontSize: themeConfig.typography.sizes.sm,
    color: themeConfig.colors.text.accent,
    fontFamily: themeConfig.typography.fonts.body
  };

  return (
    <div>
      <label htmlFor={name} style={labelStyles}>
        {label}
        {required && <span style={{ color: themeConfig.colors.text.accent }}> *</span>}
      </label>
      <textarea
        id={name}
        name={name}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={onChange}
        rows={rows}
        style={textareaStyles}
        className="focus:border-primary-main focus:ring-2 focus:ring-primary-main/20"
      />
      {error && <p style={errorStyles}>{error}</p>}
    </div>
  );
};

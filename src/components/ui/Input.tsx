import { themeConfig } from '@/config';

interface InputProps {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel';
  placeholder?: string;
  required?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

export const Input = ({
  name,
  label,
  type = 'text',
  placeholder,
  required = false,
  value,
  onChange,
  error
}: InputProps) => {
  const inputStyles = {
    width: '100%',
    padding: themeConfig.spacing.sm,
    fontSize: themeConfig.typography.sizes.base,
    fontFamily: themeConfig.typography.fonts.body,
    color: themeConfig.colors.text.primary,
    backgroundColor: themeConfig.colors.background.light,
    border: `1px solid ${error ? themeConfig.colors.text.accent : themeConfig.colors.border.medium}`,
    borderRadius: themeConfig.borderRadius.md,
    outline: 'none',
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
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={onChange}
        style={inputStyles}
        className="focus:border-primary-main focus:ring-2 focus:ring-primary-main/20"
      />
      {error && <p style={errorStyles}>{error}</p>}
    </div>
  );
};

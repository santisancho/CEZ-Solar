interface ContainerProps {
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  className?: string;
  style?: React.CSSProperties;
}

export const Container = ({
  children,
  maxWidth = 'xl',
  className = '',
  style = {}
}: ContainerProps) => {
  const maxWidthMap = {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
    full: '100%'
  };

  return (
    <div
      style={{
        maxWidth: maxWidthMap[maxWidth],
        marginLeft: 'auto',
        marginRight: 'auto',
        paddingLeft: '1rem',
        paddingRight: '1rem',
        ...style
      }}
      className={className}
    >
      {children}
    </div>
  );
};

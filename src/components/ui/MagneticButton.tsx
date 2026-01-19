'use client';

import { useRef, useEffect } from 'react';
import { magneticButton } from '@/lib/animations';
import { Button } from './Button';

interface MagneticButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  strength?: number;
  className?: string;
}

export const MagneticButton = ({
  children,
  variant,
  size,
  href,
  onClick,
  strength = 0.3,
  className = ''
}: MagneticButtonProps) => {
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!buttonRef.current) return;

    const button = buttonRef.current.querySelector('button, a') as HTMLElement;
    if (!button) return;

    const cleanup = magneticButton(button, strength);
    return cleanup;
  }, [strength]);

  return (
    <div ref={buttonRef} style={{ display: 'inline-block' }}>
      <Button
        variant={variant}
        size={size}
        href={href}
        onClick={onClick}
        className={className}
      >
        {children}
      </Button>
    </div>
  );
};

'use client';

import { useEffect, useRef } from 'react';
import { revealText } from '@/lib/animations';

interface AnimatedTextProps {
  children: string;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
}

export const AnimatedText = ({
  children,
  className = '',
  style = {},
  delay = 0,
  as: Component = 'div'
}: AnimatedTextProps) => {
  const textRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!textRef.current) return;

    const animation = revealText(textRef.current, {
      delay,
      scrollTrigger: {
        trigger: textRef.current,
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });

    return () => {
      animation.kill();
    };
  }, [delay]);

  return (
    <Component
      ref={textRef as any}
      className={className}
      style={{
        ...style,
        clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)'
      }}
    >
      {children}
    </Component>
  );
};

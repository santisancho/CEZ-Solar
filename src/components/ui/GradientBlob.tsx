'use client';

import { motion } from 'framer-motion';
import { themeConfig } from '@/config';

interface GradientBlobProps {
  color?: 'orange' | 'green' | 'blue';
  size?: 'sm' | 'md' | 'lg';
  position?: { top?: string; left?: string; right?: string; bottom?: string };
  blur?: boolean;
}

export const GradientBlob = ({
  color = 'orange',
  size = 'md',
  position = { top: '20%', right: '10%' },
  blur = true
}: GradientBlobProps) => {
  const colors = {
    orange: themeConfig.colors.secondary.orange,
    green: themeConfig.colors.secondary.green,
    blue: themeConfig.colors.primary.main
  };

  const sizes = {
    sm: '200px',
    md: '400px',
    lg: '600px'
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: [0.3, 0.5, 0.3],
        scale: [1, 1.1, 1],
        rotate: [0, 90, 0]
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: 'linear'
      }}
      style={{
        position: 'absolute',
        width: sizes[size],
        height: sizes[size],
        background: `radial-gradient(circle, ${colors[color]}40 0%, transparent 70%)`,
        borderRadius: '50%',
        filter: blur ? 'blur(40px)' : 'none',
        pointerEvents: 'none',
        zIndex: 0,
        ...position
      }}
    />
  );
};

'use client';

import { useEffect, useState, useRef } from 'react';
import { themeConfig } from '@/config';

export const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>();

  // Smooth lerp function
  const lerp = (start: number, end: number, factor: number) => {
    return start + (end - start) * factor;
  };

  useEffect(() => {
    // Check if device supports hover (desktop)
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(hover: none)').matches);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    if (isMobile) {
      return () => window.removeEventListener('resize', checkMobile);
    }

    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    // Animate function using RAF
    const animate = () => {
      // Lerp para suavizado (0.2 = smooth, 0.4 = más reactivo)
      currentX = lerp(currentX, targetX, 0.2);
      currentY = lerp(currentY, targetY, 0.2);

      // Update cursor position
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${currentX - 30}px, ${currentY - 30}px)`;
      }

      // Update dot with faster lerp for more reactivity
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${targetX - 3}px, ${targetY - 3}px)`;
      }

      requestRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [isMobile]);

  // Don't render on mobile
  if (isMobile) return null;

  return (
    <>
      {/* Main cursor - sin motion, usando RAF */}
      <div
        ref={cursorRef}
        className="custom-cursor"
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: isHovering ? '60px' : '40px',
          height: isHovering ? '60px' : '40px',
          borderRadius: '50%',
          border: `2px solid ${themeConfig.colors.secondary.orange}`,
          pointerEvents: 'none',
          zIndex: themeConfig.zIndex.cursor,
          mixBlendMode: 'difference',
          transition: 'width 0.2s ease, height 0.2s ease',
          willChange: 'transform'
        }}
      />

      {/* Cursor dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: '6px',
          height: '6px',
          borderRadius: '50%',
          backgroundColor: themeConfig.colors.secondary.orange,
          pointerEvents: 'none',
          zIndex: themeConfig.zIndex.cursor + 1,
          opacity: isHovering ? 0 : 1,
          transition: 'opacity 0.2s ease',
          willChange: 'transform'
        }}
      />
    </>
  );
};

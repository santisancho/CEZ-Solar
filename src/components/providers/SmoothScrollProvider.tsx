'use client';

import { useSmoothScroll } from '@/lib/smoothScroll';

export const SmoothScrollProvider = ({
  children
}: {
  children: React.ReactNode;
}) => {
  useSmoothScroll();
  return <>{children}</>;
};

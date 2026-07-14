//File: components/FullPageSection.tsx
'use client';

import React, { ReactNode } from 'react';

interface FullPageSectionProps {
  children: ReactNode;
  className?: string;
  bgColor?: string;
  noPadding?: boolean; // Tambahkan opsi noPadding
}

export default function FullPageSection({ 
  children, 
  className = '',
  bgColor = 'bg-transparent',
  noPadding = false
}: FullPageSectionProps) {
  return (
    <section 
      className={`h-screen w-full snap-start snap-always flex items-center justify-center ${bgColor} ${className}`}
    >
      {children}
    </section>
  );
}
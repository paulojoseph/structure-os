'use client';

import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'glass';
}

/**
 * Reusable Card component with glass morphism variant
 */
export function Card({ children, className = '', variant = 'default' }: CardProps) {
  const baseStyles = 'rounded-xl p-4 shadow-lg';
  const variantStyles = {
    default: 'bg-slate-800 border border-slate-700',
    glass: 'bg-slate-800/80 backdrop-blur-md border border-slate-600/50',
  };

  return (
    <div className={`${baseStyles} ${variantStyles[variant]} ${className}`}>
      {children}
    </div>
  );
}

export default Card;

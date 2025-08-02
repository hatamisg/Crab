'use client';

import React from 'react';
import { CardProps } from '@/types';

const Card: React.FC<CardProps> = ({
  children,
  variant = 'blog',
  className = '',
  hover = true,
}) => {
  const baseClasses = 'transition-hover';
  
  const variantClasses = {
    blog: 'bg-[#1E1726] rounded-xl shadow-[0_4px_12px_rgba(0,0,0,0.2)] overflow-hidden border border-[#301728]',
    course: 'bg-[#1E1726] rounded-2xl p-6 shadow-[0_4px_12px_rgba(0,0,0,0.2)] relative overflow-hidden border border-[#301728]',
    project: 'bg-[#1E1726] rounded-xl p-6 shadow-[0_4px_12px_rgba(0,0,0,0.2)] overflow-hidden border border-[#301728]',
  };
  
  const hoverClasses = hover ? 'hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(0,0,0,0.15)]' : '';
  
  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${hoverClasses} ${className}`;
  
  return (
    <div className={combinedClasses}>
      {children}
    </div>
  );
};

export default Card;
'use client';

import React from 'react';
import Link from 'next/link';
import { ButtonProps } from '@/types';

const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  href,
  disabled = false,
  className = '',
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-button focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variantClasses = {
    primary: 'bg-[#F2DAAB] text-[#15192E] border-none shadow-[0_4px_12px_rgba(0,0,0,0.15)] hover:bg-[#F2DAAB]/90 hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,0,0,0.2)] focus:ring-[#F2DAAB]',
    secondary: 'bg-transparent text-[#F2DAAB] border-2 border-[#2C7EB9] hover:bg-[#2C7EB9] hover:border-[#2C7EB9] hover:text-white focus:ring-[#2C7EB9]',
    cta: 'bg-[#2C7EB9] text-white hover:bg-[#2C7EB9]/90 focus:ring-[#2C7EB9]',
  };
  
  const sizeClasses = {
    sm: 'px-4 py-2 text-sm rounded-lg',
    md: 'px-8 py-3 text-base rounded-[30px]',
    lg: 'px-10 py-4 text-lg rounded-[30px]',
  };
  
  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';
  
  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabledClasses} ${className}`;
  
  if (href && !disabled) {
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }
  
  return (
    <button
      className={combinedClasses}
      onClick={onClick}
      disabled={disabled}
      type="button"
    >
      {children}
    </button>
  );
};

export default Button;
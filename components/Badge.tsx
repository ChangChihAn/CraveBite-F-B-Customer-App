import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'neutral' | 'outline';
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'neutral', 
  size = 'md',
  className = '' 
}) => {
  const variants = {
    primary: "bg-primary-50 text-primary-700 ring-1 ring-inset ring-primary-600/20",
    success: "bg-green-50 text-green-700 ring-1 ring-inset ring-green-600/20",
    warning: "bg-yellow-50 text-yellow-700 ring-1 ring-inset ring-yellow-600/20",
    error: "bg-red-50 text-red-700 ring-1 ring-inset ring-red-600/10",
    neutral: "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-500/10",
    outline: "bg-transparent text-slate-600 ring-1 ring-inset ring-slate-200"
  };

  const sizes = {
    sm: "px-2 py-0.5 text-[10px]",
    md: "px-2.5 py-1 text-xs"
  };

  return (
    <span className={`inline-flex items-center rounded-md font-medium ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
};
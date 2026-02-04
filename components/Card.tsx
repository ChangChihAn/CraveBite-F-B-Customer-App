import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  onClick,
  padding = 'md'
}) => {
  const paddings = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6'
  };

  return (
    <div 
      onClick={onClick}
      className={`
        bg-white rounded-2xl border border-slate-100 shadow-sm
        ${paddings[padding]}
        ${onClick ? 'cursor-pointer active:scale-[0.99] transition-transform duration-200' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};
import React from 'react';
import { ChevronRight } from 'lucide-react';

interface ListItemProps {
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  rightElement?: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export const ListItem: React.FC<ListItemProps> = ({ 
  icon, 
  title, 
  subtitle, 
  rightElement, 
  onClick,
  className = '' 
}) => {
  return (
    <div 
      onClick={onClick}
      className={`
        flex items-center gap-4 w-full p-4 
        bg-white rounded-xl border border-slate-100 
        ${onClick ? 'cursor-pointer hover:bg-slate-50 active:scale-[0.99] transition-all' : ''}
        ${className}
      `}
    >
      {icon && (
        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600">
          {icon}
        </div>
      )}
      
      <div className="flex-1 min-w-0 text-left">
        <h3 className="font-semibold text-slate-900 text-sm truncate">{title}</h3>
        {subtitle && (
          <p className="text-slate-500 text-xs mt-0.5 truncate">{subtitle}</p>
        )}
      </div>

      {rightElement || (onClick && <ChevronRight size={18} className="text-slate-300" />)}
    </div>
  );
};
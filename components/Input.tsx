import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({ 
  label, 
  error, 
  icon, 
  className = '', 
  ...props 
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-xs font-semibold text-slate-700 mb-1.5 ml-1">
          {label}
        </label>
      )}
      <div className="relative group">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-500 transition-colors">
            {icon}
          </div>
        )}
        <input
          className={`
            w-full bg-slate-50 text-slate-900 text-sm rounded-xl border-none ring-1 ring-slate-200
            py-3 ${icon ? 'pl-10' : 'pl-4'} pr-4
            placeholder:text-slate-400
            focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:bg-white
            disabled:opacity-50 disabled:cursor-not-allowed
            transition-all duration-200
            ${error ? 'ring-red-500 focus:ring-red-500/20' : ''}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="text-red-500 text-xs mt-1 ml-1">{error}</p>
      )}
    </div>
  );
};
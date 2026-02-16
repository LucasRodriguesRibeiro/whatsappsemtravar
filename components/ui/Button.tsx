import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
  pulse?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  fullWidth = false, 
  pulse = false,
  children, 
  className = '',
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center font-bold uppercase tracking-wide transition-all duration-300 rounded-lg py-4 px-8 text-lg md:text-xl shadow-lg hover:transform hover:-translate-y-1";
  
  const variants = {
    primary: "bg-[#25D366] hover:bg-[#128C7E] text-white border-b-4 border-[#128C7E] active:border-b-0 active:translate-y-1",
    secondary: "bg-white text-gray-900 hover:bg-gray-100 border border-gray-200",
    outline: "border-2 border-white text-white hover:bg-white/10"
  };

  const widthClass = fullWidth ? "w-full" : "";
  const pulseClass = pulse ? "animate-pulse" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${pulseClass} ${className}`}
      {...props}
    >
      {children}
      <ArrowRight className="ml-2 w-6 h-6" />
    </button>
  );
};
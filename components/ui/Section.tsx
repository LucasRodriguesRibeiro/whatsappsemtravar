import React from 'react';

interface SectionProps {
  theme: 'dark' | 'light';
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({ theme, children, className = '', id }) => {
  const bgClass = theme === 'dark' 
    ? "bg-slate-900 text-white" 
    : "bg-gray-50 text-slate-900";

  return (
    <section id={id} className={`py-12 md:py-20 px-4 md:px-6 overflow-hidden ${bgClass} ${className}`}>
      <div className="max-w-4xl mx-auto w-full">
        {children}
      </div>
    </section>
  );
};
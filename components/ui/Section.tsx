import React from 'react';

interface SectionProps {
  theme: 'dark' | 'light';
  children: React.ReactNode;
  className?: string;
  id?: string;
  maxWidth?: string;
}

export const Section: React.FC<SectionProps> = ({ theme, children, className = '', id, maxWidth = 'max-w-4xl' }) => {
  const bgClass = theme === 'dark'
    ? "bg-slate-900 text-white"
    : "bg-white text-slate-900"; // Changed to pure white for light theme as per request

  return (
    <section id={id} className={`py-16 md:py-24 px-4 md:px-6 overflow-hidden ${bgClass} ${className}`}>
      <div className={`${maxWidth} mx-auto w-full relative z-10`}>
        {children}
      </div>
    </section>
  );
};
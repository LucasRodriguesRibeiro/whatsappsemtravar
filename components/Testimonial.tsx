import React from 'react';

interface TestimonialProps {
  name: string;
  text: string;
  time: string;
  avatarColor?: string;
}

export const Testimonial: React.FC<TestimonialProps> = ({ name, text, time, avatarColor = "bg-purple-500" }) => {
  return (
    <div className="flex items-start space-x-2 mb-4 max-w-md mx-auto w-full">
      <div className={`w-8 h-8 rounded-full ${avatarColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-1`}>
        {name.charAt(0)}
      </div>
      <div className="flex flex-col">
        <span className="text-xs text-gray-500 ml-1 mb-0.5">{name}</span>
        <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm border border-gray-100 relative text-gray-800 text-sm">
          <p className="mr-8 mb-1 leading-snug">{text}</p>
          <span className="text-[10px] text-gray-400 absolute right-2 bottom-1">{time}</span>
        </div>
      </div>
    </div>
  );
};
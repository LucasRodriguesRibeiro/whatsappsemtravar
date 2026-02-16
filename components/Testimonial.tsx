import React from 'react';

interface TestimonialProps {
  name: string;
  text: string;
  time: string;
  image?: string;
}

export const Testimonial: React.FC<TestimonialProps> = ({ name, text, time, image }) => {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-4 max-w-lg mx-auto transform hover:scale-[1.02] transition-transform">
      <div className="flex items-center mb-2">
        <div className="w-10 h-10 rounded-full bg-gray-200 mr-3 overflow-hidden flex-shrink-0">
          {image ? (
            <img src={image} alt={name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-gray-300 flex items-center justify-center text-gray-500 font-bold">
              {name.charAt(0)}
            </div>
          )}
        </div>
        <div>
          <p className="text-sm font-bold text-[#128C7E]">{name}</p>
        </div>
      </div>
      <div className="bg-[#DCF8C6] p-3 rounded-lg rounded-tl-none inline-block relative text-gray-800 text-sm md:text-base">
        {text}
        <span className="text-[10px] text-gray-500 block text-right mt-1">{time}</span>
      </div>
    </div>
  );
};
import React from "react";
import { HiArrowRight } from "react-icons/hi"; // Using Heroicons via react-icons

const CTASection = () => {
  return (
    <div className="w-full py-16 px-4 bg-white">
      <div className="max-w-6xl mx-auto relative bg-[#090909] rounded-[40px] overflow-hidden px-6 py-20 md:py-28 text-center flex flex-col items-center justify-center">
        {/* Background Geometric Accents */}
        {/* Left Side Shape */}
        <div className="absolute left-[-2%] bottom-[-10%] w-48 h-80 border-l border-t border-white/10 -skew-x-[15deg] pointer-events-none"></div>

        {/* Right Side Shape */}
        <div className="absolute right-[2%] top-[-10%] w-40 h-72 border-r border-b border-indigo-500/20 skew-x-[15deg] pointer-events-none"></div>

        {/* Content */}
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-[3rem] font-bold text-white mb-8 tracking-tight">
            Wondering how versatile <br className="hidden md:block" /> no-code
            can be?
          </h2>

          <p className="text-gray-300 text-base md:text-lg mb-10 leading-relaxed px-4">
            Get in touch with our experts for a no-commitment consultation{" "}
            <br className="hidden md:block" />
            and discover your project's potential!
          </p>

          {/* Buttons Container */}
          <div className="flex flex-row items-center justify-center gap-3">
            {/* Arrow Icon Button */}
            <button className="w-12 h-12 bg-[#b8d96c] rounded-full flex items-center justify-center hover:scale-105 transition-transform duration-300">
              <HiArrowRight className="text-black text-xl" />
            </button>

            {/* Main CTA Button */}
            <button className="bg-[#6366f1] hover:bg-[#5558e3] text-white font-medium px-8 py-3.5 rounded-full transition-colors duration-300 shadow-lg shadow-indigo-500/20">
              Free discovery call
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CTASection;

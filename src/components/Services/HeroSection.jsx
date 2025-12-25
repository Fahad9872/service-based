import React, { useState } from "react";
import { FiCheck } from "react-icons/fi";
import { AiFillStar } from "react-icons/ai";
import Trusted from "../CaseStudies/Trusted";

const HeroSection = () => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    // Get container dimensions
    const { width, height, left, top } =
      e.currentTarget.getBoundingClientRect();

    // Calculate mouse position from -1 to 1 relative to center
    const x = ((e.clientX - left) / width - 0.5) * 2;
    const y = ((e.clientY - top) / height - 0.5) * 2;

    setCoords({ x, y });
  };

  const handleMouseLeave = () => {
    setCoords({ x: 0, y: 0 });
  };

  return (
    <section>
      <div
        className="bg-black text-white py-20 px-6 md:px-20 overflow-hidden  flex items-center"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          {/* Left Content Side */}
          <div className="flex-1 space-y-8 z-10">
            <h1 className="md:text-[45px] text-[25px] font-medium leading-[1.1] tracking-tight">
              Transform your <br className="md:block hidden" /> business with AI
            </h1>

            <p className="text-gray-400 md:text-[20px] text-[18px] max-w-xl">
              Unlock growth, efficiency, and smarter decisions — powered by AI
            </p>

            <div className="flex flex-wrap gap-x-8 gap-y-4 text-base font-bold">
              <span className="flex items-center gap-2">
                <FiCheck className="stroke-[3px]" /> Strategy
              </span>
              <span className="flex items-center gap-2">
                <FiCheck className="stroke-[3px]" /> Intelligent Apps
              </span>
              <span className="flex items-center gap-2">
                <FiCheck className="stroke-[3px]" /> Built in weeks
              </span>
            </div>

            <button className="bg-[#6B5AED] hover:bg-[#5a49d6] text-white px-6 py-2 rounded-full text-[20px] font-medium transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-indigo-500/20">
              Free discovery call
            </button>

            <div className="pt-10 border-t border-white/10 mt-12">
              <p className="text-gray-400 italic mb-3 max-w-md text-[14px] leading-relaxed">
                "One agency that truly delivers results - Jesus and his team
                helped us achieve a 45% increase in lead conversion rates with
                our new app."
              </p>
              <div className="flex flex-col gap-1">
                <p className="font-bold text-white">
                  Harrys Kenny,{" "}
                  <span className="text-gray-500 font-normal">
                    Founder @ IntroCRM
                  </span>
                </p>
                <div className="flex text-yellow-400 text-xl">
                  {[...Array(5)].map((_, i) => (
                    <AiFillStar key={i} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Animated Side */}
          <div className="flex-1 relative w-full h-[500px] flex items-center justify-center">
            {/* Laptop - Moves moderately */}
            <div
              className="relative z-10 w-full transition-transform duration-300 ease-out"
              style={{
                transform: `translate(${coords.x * 15}px, ${coords.y * 15}px)`,
              }}
            >
              <img
                src="https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/66abcc6906ec1f4b3560c268_hero_mockup-ph.avif"
                alt="Dashboard"
                className="w-full rounded-xl "
              />
            </div>

            {/* Phone - Moves faster for Parallax depth */}

            {/* Background Glow Effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#6B5AED]/10 blur-[120px] rounded-full z-0" />
          </div>
        </div>
      </div>

      <div className="bg-white py-5">
        <p className="text-[20px] text-gray-500 text-center">
          Brands that work with us
        </p>
        <Trusted />
      </div>
    </section>
  );
};

export default HeroSection;

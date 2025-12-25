import React from "react";

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[500px] flex items-center overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.9) 30%, rgba(0,0,0,0.4) 100%), url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=2070')`,
          // Replace URL with your worker/industrial image
        }}
      />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-20 w-full py-20">
        <div className="max-w-2xl space-y-6">
          {/* Main Heading */}
          <h2 className="text-white text-3xl md:text-[3rem] font-normal leading-tight">
            Our work speaks for itself: <br />
            <span className="text-[#B4D455] font-semibold">
              350+ projects. 20+ industries. <br />
              35,000+ users.
            </span>
          </h2>

          {/* Subtext */}
          <p className="text-gray-300 text-lg md:text-xl max-w-xl leading-relaxed">
            Each case shows what happens when business insight meets product
            expertise:
            <span className="text-white font-bold block mt-1">
              measurable progress, deliberately achieved
            </span>
          </p>

          {/* Button */}
          <div className="pt-6">
            <button className="flex items-center gap-2 px-8 py-3 bg-[#7C74FF] hover:bg-[#6b62ff] text-white rounded-full font-medium transition-all group">
              Let's Talk
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 transform transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 17L17 7M17 7H7M17 7v10"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

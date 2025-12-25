import React from "react";

const Hero = () => (
  <section
    id="hero"
    className="relative pt-24 pb-32 bg-gray-900 overflow-hidden"
  >
    <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://img.freepik.com/free-vector/abstract-digital-science-fiction-matrix-like-background_587448-573.jpg?semt=ais_hybrid&w=740&q=80')] bg-cover bg-center"></div>

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
      <span className="inline-block px-3 py-1 text-sm font-semibold text-cyan-400 bg-gray-800 rounded-full mb-4 ring-2 ring-cyan-500/50">
        Future-Proof Your Business
      </span>
      <h1 className="text-[3rem] md:text-7xl font-extrabold text-white leading-tight mb-6">
        <span className="text-cyan-400">Digital Solutions</span> That Drive
        Growth.
      </h1>
      <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10">
        We are a full-service agency specializing in bespoke software
        development, strategic consulting, and cutting-edge design.
      </p>
      <div className="flex justify-center space-x-4">
        <a
          href="#services"
          className="px-8 py-4 text-lg font-semibold text-white bg-cyan-600 rounded-xl shadow-2xl shadow-cyan-600/50 hover:bg-cyan-500 transition duration-300 transform hover:scale-[1.02]"
        >
          Explore Our Services
        </a>
        <a
          href="#contact"
          className="px-8 py-4 text-lg font-semibold text-cyan-400 border border-cyan-400 rounded-xl hover:bg-gray-800 transition duration-300"
        >
          Schedule a Call
        </a>
      </div>
    </div>
  </section>
);

export default Hero;

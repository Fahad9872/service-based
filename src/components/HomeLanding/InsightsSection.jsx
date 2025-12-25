import React from "react";
import { motion } from "framer-motion";

const InsightsSection = () => {
  return (
    <section className="bg-black text-white py-24 px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Side: Book Mockup */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Image Wrapper */}
          <div className="relative">
            <img
              src="https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68df0c88713dcba53a6e3bef_waitlist_image.avif"
              alt="Tech, AI & Growth Book"
              className="w-full relative z-10"
              loading="lazy"
            />

            {/* Vignette Overlay */}
            <div
              className="absolute inset-0 z-20 pointer-events-none"
              style={{
                backgroundImage: `
                  linear-gradient(90deg, #000, #0000 33%),
                  linear-gradient(270deg, #000, #0000 33%),
                  linear-gradient(#000, #0000 33%),
                  linear-gradient(#0000 66%, #000)
                `,
              }}
            />
          </div>

          {/* Subtle Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#6e51e4]/20 blur-[100px] rounded-full -z-10" />
        </motion.div>

        {/* Right Side: Content */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="md:text-[45px] text-[25px] font-medium leading-tight">
              Tech is moving faster <br /> than ever.
            </h2>
            <h2 className="md:text-[45px] text-[25px] font-medium text-[#b4ff39]">
              We keep it clear.
            </h2>
          </div>

          <p className="text-zinc-400 text-lg md:text-xl max-w-md">
            Low-code, AI, and product growth: weekly insights from our expert
            team.
          </p>

          <form className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 p-1.5 bg-zinc-900 border border-zinc-800 rounded-2xl sm:rounded-full max-w-lg">
              <input
                type="email"
                placeholder="janedoe@email.com"
                className="bg-transparent px-6 py-3 flex-grow outline-none text-zinc-300 placeholder:text-zinc-600"
              />
              <button className="bg-white text-black font-bold px-8 py-3 rounded-xl sm:rounded-full hover:bg-[#b4ff39] transition-colors whitespace-nowrap">
                Stay in the loop
              </button>
            </div>

            <p className="text-zinc-500 text-xs flex items-center gap-2 px-4">
              <span className="w-4 h-4 rounded-full border border-zinc-700 flex items-center justify-center text-[10px]">
                ✓
              </span>
              No spam, unsubscribe at any time
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default InsightsSection;

import React from "react";
import { motion } from "framer-motion";

const LastingPartners = () => {
  const cards = [
    {
      id: 1,
      title: "Low-code as a way to",
      highlight: "empower your business",
      description:
        "We use the best low-code tools in the market to build fast and strategically, selecting the tools that match your goals and systems, not the other way around.",
      videoSrc:
        "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2%2F625946199859f5188f5885a0_low-code-transcode.webm",
    },
    {
      id: 2,
      title: "Smarter apps",
      highlight: "powered by AI",
      description:
        "We integrate AI into your tools and our own process: simplifying ops, reducing busywork, and building smarter from day one.",
      videoSrc:
        "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2%2F6259463583688127397980b4_ai-apps-transcode.webm",
    },
  ];

  return (
    <section className="bg-black text-white py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:text-[45px] text-[25px] font-medium mb-6 tracking-tight"
          >
            What defines us as{" "}
            <span className="text-zinc-500">lasting partners</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-lg md:text-xl font-medium"
          >
            A philosophy built on clarity and intent,{" "}
            <span className="text-[#b4ff39]">
              reflected in every product we create.
            </span>
          </motion.p>
        </div>

        {/* Grid Layout for Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="flex flex-col items-center"
            >
              {/* Video/Mockup Container */}
              <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900 shadow-2xl mb-10 group">
                <video
                  src={card.videoSrc}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                />

                {/* Center Badge Icon Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-16 h-16 bg-black/80 rounded-full flex items-center justify-center border border-zinc-700 backdrop-blur-md">
                    <span className="text-white font-bold text-2xl">b</span>
                  </div>
                </div>

                {/* Specific UI Overlays for AI Card (Card 2) */}
                {card.id === 2 && (
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 space-y-3 max-w-[200px] pointer-events-none">
                    <div className="bg-zinc-800/90 p-3 rounded-2xl border border-zinc-700 backdrop-blur-sm text-[10px] text-zinc-300">
                      Analyze these spreadsheets and give me the P&L for each
                      project.
                    </div>
                    <div className="bg-white p-2 rounded-xl flex items-center gap-2 text-black font-bold text-[9px]">
                      <div className="w-4 h-4 bg-zinc-900 rounded-full flex items-center justify-center text-white text-[6px]">
                        b
                      </div>
                      <span>All done! Click Here</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Text Description Section */}
              <div className="text-center max-w-lg">
                <h3 className="text-3xl font-bold mb-4 leading-tight">
                  {card.title} <br />
                  <span className="text-[#b4ff39]">{card.highlight}</span>
                </h3>
                <p className="text-zinc-400 text-lg leading-relaxed">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LastingPartners;

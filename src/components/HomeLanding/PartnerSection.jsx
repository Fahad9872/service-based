import React from "react";
import { motion } from "framer-motion";

const PartnerSection = () => {
  const partners = [
    {
      id: 1,
      title: "Low-code as a way to",
      highlight: "empower your business",
      description:
        "We use the best low-code tools in the market to build fast and strategically, selecting the tools that match your goals and systems, not the other way around.",
      videoSrc:
        "https://res.cloudinary.com/dg2higifc/video/upload/v1760074949/offers_video-1_m_mpukz3.webm",
    },
    {
      id: 2,
      title: "Smarter apps",
      highlight: "powered by AI",
      description:
        "We integrate AI into your tools and our own process: simplifying ops, reducing busywork, and building smarter from day one.",
      videoSrc:
        "https://res.cloudinary.com/dg2higifc/video/upload/v1760074949/offers_video-2_m_qi8av6.webm",
    },
    {
      id: 3,
      title: "Low-code as a way to",
      highlight: "empower your business",
      description:
        "We use the best low-code tools in the market to build fast and strategically, selecting the tools that match your goals and systems, not the other way around.",
      videoSrc:
        "https://res.cloudinary.com/dg2higifc/video/upload/v1760074949/offers_video-3_m_sbw2ni.webm",
    },
    {
      id: 4,
      title: "Smarter apps",
      highlight: "powered by AI",
      description:
        "We integrate AI into your tools and our own process: simplifying ops, reducing busywork, and building smarter from day one.",
      videoSrc:
        "https://res.cloudinary.com/dg2higifc/video/upload/v1760074950/offers_video-4_m_aosisl.webm",
    },
  ];

  return (
    <section className="bg-black text-white py-24 px-6 font-sans">
      <div className="max-w-7xl mx-auto text-center mb-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[20px] md:text-[3rem] font-bold mb-6"
        >
          What defines us as{" "}
          <span className="text-zinc-400">lasting partners</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-zinc-400 text-lg md:text-xl max-w-3xl mx-auto"
        >
          A philosophy built on clarity and intent,{" "}
          <span className="text-[#a3e635]">
            reflected in every product we create.
          </span>
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
        {partners.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            {/* Video Container */}
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 mb-8 group">
              <video
                src={item.videoSrc}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500"
                autoPlay
                loop
                muted
                playsInline
              />
              {/* Optional Overlay for that 'Glass' look */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
            </div>

            {/* Text Content */}
            <div className="text-center max-w-lg">
              <h3 className="text-2xl md:text-3xl font-semibold mb-4">
                {item.title} <br />
                <span className="text-[#a3e635]">{item.highlight}</span>
              </h3>
              <p className="text-zinc-400 leading-relaxed text-base md:text-lg">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PartnerSection;

import React, { useRef, useState } from "react";
import Slider from "react-slick";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowRight, FiArrowLeft, FiX } from "react-icons/fi";
import { FaPlay } from "react-icons/fa"; // Standard Play Icon
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const testimonials = [
  {
    id: 1,
    name: "Gray Anderson",
    role: "CEO",
    company: "Draft Castle",
    quote:
      "You took my idea and ran with it. Your process, your communication, your structure: it made all the difference.",
    stat: "40%",
    statDesc: "Reduced project timeline with agile iteration",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Example URL
  },
  {
    id: 2,
    name: "Robb Miller",
    role: "Founder",
    quote:
      "They partnered me to turn an idea into a live AI-powered app, used and loved by real users.",
    stat: "70%",
    statDesc: "More focused study time for Bar candidates",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1000&auto=format&fit=crop",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
];

const PartnerCarousel = () => {
  const sliderRef = useRef(null);
  const [activeVideo, setActiveVideo] = useState(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
  };

  return (
    <section className="bg-[#f9fafb] py-24 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-end mb-16">
          <div className="space-y-2">
            <h2 className="text-[#6e51e4] text-[20px] md:text-2xl font-medium">
              Hear our
            </h2>
            <p className="text-4xl md:text-[3rem] font-semibold text-zinc-900">
              Success Stories
            </p>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => sliderRef.current.slickPrev()}
              className="p-3 rounded-full border border-zinc-200 text-zinc-400 hover:text-black transition-all"
            >
              <FiArrowLeft size={24} />
            </button>
            <button
              onClick={() => sliderRef.current.slickNext()}
              className="p-3 rounded-full border border-zinc-200 text-zinc-400 hover:text-black transition-all"
            >
              <FiArrowRight size={24} />
            </button>
          </div>
        </div>

        <Slider ref={sliderRef} {...settings}>
          {testimonials.map((item) => (
            <div key={item.id} className="outline-none">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* Left Content */}
                <div className="space-y-8 pr-0 lg:pr-12">
                  <p className="text-zinc-800 text-xl font-medium">
                    Low-code as a way to empower your business
                  </p>
                  <div className="relative">
                    <span className="text-4xl absolute -top-4 -left-2 opacity-20 italic">
                      "
                    </span>
                    <p className="text-2xl md:text-3xl text-zinc-700 leading-relaxed italic">
                      {item.quote}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-[3rem] font-bold text-[#6e51e4]">
                      {item.stat}
                    </span>
                    <p className="text-zinc-500 text-sm max-w-[180px] leading-tight">
                      {item.statDesc}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-zinc-200 inline-block">
                    <p className="font-bold text-zinc-900">{item.name}</p>
                    <p className="text-zinc-400 text-sm uppercase tracking-wider">
                      {item.role}
                    </p>
                  </div>
                </div>

                {/* Right Image with Custom Play Button */}
                <div
                  className="relative group aspect-square lg:aspect-[5/5] h-[550px] rounded-2xl overflow-hidden shadow-xl bg-zinc-200 cursor-pointer"
                  onClick={() => setActiveVideo(item.videoUrl)}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/30 transition-all">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-20 h-20 bg-white/20 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center text-white shadow-2xl"
                    >
                      <FaPlay size={28} className="ml-1" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* Video Modal Popup */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-10"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute -top-12 right-0 text-white hover:text-[#6e51e4] transition-colors flex items-center gap-2 font-medium"
                onClick={() => setActiveVideo(null)}
              >
                Close <FiX size={24} />
              </button>
              <iframe
                src={`${activeVideo}?autoplay=1`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PartnerCarousel;

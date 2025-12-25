import React, { useState } from "react";
import { FaPlay } from "react-icons/fa"; // Importing from Font Awesome
import { IoMdClose } from "react-icons/io"; // Importing from Ionicons

const TestimonialSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = () => setIsOpen(!isOpen);

  return (
    <section className=" p-8 md:p-20 py-40 bg-[#ffffff]  font-sans">
      {/* Left Content: Text */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16">
        <div className="w-full md:w-1/2">
          <h2 className="text-[20px] md:text-[24px] leading-snug text-[#1a1a1a] font-medium mb-6">
            “We've been profoundly impressed with the exceptional communication
            and management skills exhibited throughout our project. The team's
            meticulous attention to process has exceeded our expectations.”
          </h2>
          <p className="text-gray-900 font-bold text-lg">
            Gray Anderson,{" "}
            <span className="text-gray-500 font-normal ml-1">Daft Castle</span>
          </p>
        </div>

        {/* Right Content: Interactive Card */}
        <div className="w-full md:w-1/2">
          <div
            onClick={toggleModal}
            className="relative bg-black rounded-[25px] p-10 md:p-12 h-[320px] flex items-center cursor-pointer overflow-hidden group hover:scale-[1.01] transition-transform duration-300"
          >
            {/* Card Text Content */}
            <div className="relative z-10 w-1/2">
              <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">
                Client Testimonial
              </span>
              <h3 className="text-white text-3xl font-semibold mt-2">
                Gray Anderson
              </h3>
              <p className="text-gray-400 text-lg">CEO Draft Castle</p>
            </div>

            {/* Portrait Image Container */}
            <div className="absolute right-4 top-4 bottom-4 w-[48%]">
              <img
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=800"
                alt="Gray Anderson"
                className="w-full h-full object-cover rounded-[35px] grayscale"
              />
            </div>

            {/* The Play Button (React Icons) */}
            <div className="absolute left-[50%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="w-16 h-16 bg-[#c4e456] grayscale group-hover:grayscale-0 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                <FaPlay className="text-black text-xl ml-1" />
              </div>
            </div>

            {/* The Geometric Shape (The subtle border in the bottom left) */}
            <div className="absolute bottom-[-10%] left-6 w-32 h-44 border-l-[1px] border-t-[1px] border-white/20 -skew-x-[15deg] pointer-events-none"></div>
          </div>
        </div>

        {/* Video Popup Modal */}
        {isOpen && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-10"
            onClick={toggleModal}
          >
            {/* Close Button (React Icons) */}
            <button className="absolute top-10 right-10 text-white text-[3rem] hover:rotate-90 transition-transform duration-300">
              <IoMdClose />
            </button>

            <div
              className="w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0"
                title="Testimonial Video"
                allow="autoplay; encrypted-media"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TestimonialSection;

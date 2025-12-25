import React, { useState, useEffect } from "react";
import Slider from "react-slick";

// 1. Custom Arrow Components (Matching your lime-green request)
// 1. Updated Custom Arrow Components
const SlickArrow = ({ onClick, direction }) => (
  <button
    onClick={onClick}
    className={`absolute z-30 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full transition-all bg-[#D4F444] hover:scale-110 shadow-lg 
      /* Mobile: Positioned top-left */
      -top-16 md:top-1/2 md:-translate-y-1/2 
      /* Desktop: Side positioning | Mobile: Side-by-side at left */
      ${
        direction === "next"
          ? "left-12 md:left-auto md:right-10"
          : "left-0 md:left-10"
      }`}
  >
    <svg
      className="w-5 h-5 md:w-6 md:h-6 text-black"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      {direction === "next" ? (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
          d="M9 5l7 7-7 7"
        />
      ) : (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="3"
          d="M15 19l-7-7 7-7"
        />
      )}
    </svg>
  </button>
);

const CaseStudiesCarousel = () => {
  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SlickArrow direction="next" />,
    prevArrow: <SlickArrow direction="prev" />,
  };

  // --- Case Study Data --- (Keep your existing data)
  // --- Case Study Data ---
  const caseStudies = [
    {
      id: 1,
      items: [
        {
          title: "CHIIP",
          cat: "Community Challenges",
          size: "large",
          img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80",
        },
        {
          title: "The Attributes",
          cat: "Leadership Training",
          size: "small",
          img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80",
        },
        {
          title: "August Point",
          cat: "Hospitality",
          size: "small",
          img: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80",
        },
        {
          title: "Zapier Hub",
          cat: "Human Resources",
          size: "vertical",
          img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80",
        },
      ],
    },
    {
      id: 2,
      items: [
        {
          title: "CHIIP",
          cat: "Community Challenges",
          size: "large",
          img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80",
        },
        {
          title: "The Attributes",
          cat: "Leadership Training",
          size: "small",
          img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80",
        },
        {
          title: "August Point",
          cat: "Hospitality",
          size: "small",
          img: "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80",
        },
        {
          title: "Zapier Hub",
          cat: "Human Resources",
          size: "vertical",
          img: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80",
        },
      ],
    },
  ];

  return (
    <div className="bg-white font-sans selection:bg-[#D4F444]">
      <section className="py-20 px-4 md:px-10">
        {/* Adjusted margin and alignment for mobile arrow space */}
        <p className="text-left md:text-center text-zinc-500 text-xs font-bold uppercase tracking-widest mb-20 md:mb-10">
          Our case studies
        </p>

        <div className="relative">
          <Slider {...sliderSettings}>
            {caseStudies.map((slide) => (
              <div key={slide.id} className="outline-none px-2">
                {/* Changed h-[550px] to min-h-[550px] or md:h-[550px] so mobile can expand */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:h-[550px]">
                  {/* Left Big Card */}
                  <div className="h-[300px] md:h-auto md:col-span-2 relative rounded-[2rem] overflow-hidden group">
                    <img
                      src={slide.items[0].img}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      alt=""
                    />
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="absolute bottom-8 left-8 text-white">
                      <p className="text-[10px] uppercase font-bold mb-1">
                        {slide.items[0].cat}
                      </p>
                      <h3 className="text-3xl font-bold">
                        {slide.items[0].title}
                      </h3>
                    </div>
                  </div>

                  {/* Middle Column */}
                  <div className="flex flex-col gap-4">
                    {slide.items.slice(1, 3).map((item, i) => (
                      <div
                        key={i}
                        className="h-[250px] md:flex-1 relative rounded-[1.5rem] overflow-hidden group"
                      >
                        <img
                          src={item.img}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          alt=""
                        />
                        <div className="absolute inset-0 bg-black/40" />
                        <div className="absolute bottom-6 left-6 text-white text-sm font-bold">
                          {item.title}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Right Vertical Card */}
                  <div className="h-[300px] md:h-auto relative rounded-[2rem] overflow-hidden group">
                    <img
                      src={slide.items[3].img}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      alt=""
                    />
                    <div className="absolute inset-0 bg-black/40" />
                    <div className="absolute bottom-8 left-8 text-white text-xl font-bold">
                      {slide.items[3].title}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      <style>{`
        .slick-prev:before, .slick-next:before { display: none !important; }
        .slider-container .slick-list { overflow: visible; }
      `}</style>
    </div>
  );
};

export default CaseStudiesCarousel;

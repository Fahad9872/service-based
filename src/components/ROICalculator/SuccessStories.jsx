import React, { useState, useMemo } from "react";
import Slider from "react-slick";

// 1. Expanded Mock Data with Category Tags
const testimonialsData = [
  {
    category: "Business apps",
    quote:
      "Managing multiple construction projects simultaneously required jumping between different tools. We needed a unified platform.",
    stats: [
      { value: "45%", label: "reduction in document retrieval time" },
      { value: "70%", label: "increase in project capacity" },
    ],
    author: "Que El-Amin",
    role: "Founder",
    company: "BuildGenius",
    image:
      "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/680864b0466db18e8141a5c6_cs_buildgenius_mockup.avif",
  },
  {
    category: "AI for business",
    quote:
      "Implementing AI-driven analytics transformed how we interpret consumer behavior in real-time.",
    stats: [
      { value: "3x", label: "faster data processing speed" },
      { value: "25%", label: "growth in customer retention" },
    ],
    author: "Sarah Chen",
    role: "CTO",
    company: "DataStream",
    image:
      "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/67fc5cd4760b53e12fc79972_cs_redzone_mockup.avif",
  },
  {
    category: "Business automation",
    quote:
      "Automating our backend workflows saved us hundreds of manual hours every month.",
    stats: [
      { value: "120h", label: "saved per month on admin tasks" },
      { value: "100%", label: "accuracy in automated reporting" },
    ],
    author: "Marcus Thorne",
    role: "Operations Director",
    company: "AutoFlow",
    image:
      "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/68633e127e733476d5b7f912_cs_chiip_mockup.avif",
  },
  {
    category: "MVP Development",
    quote:
      "We went from a concept to a fully functional marketplace in just 8 weeks.",
    stats: [
      { value: "8wks", label: "from design to launch" },
      { value: "$2M", label: "raised in seed funding post-launch" },
    ],
    author: "Elena Rodriguez",
    role: "Co-Founder",
    company: "SwiftMarket",
    image:
      "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/680864b0466db18e8141a5c6_cs_buildgenius_mockup.avif",
  },
];

const SuccessStories = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  // 2. Generate categories dynamically from data
  const categories = useMemo(() => {
    const uniqueCats = [
      "All",
      ...new Set(testimonialsData.map((t) => t.category)),
    ];
    return uniqueCats;
  }, []);

  // 3. Filtered Content Logic
  const filteredTestimonials = useMemo(() => {
    if (activeFilter === "All") return testimonialsData;
    return testimonialsData.filter((t) => t.category === activeFilter);
  }, [activeFilter]);

  const settings = {
    dots: true,
    infinite: filteredTestimonials.length > 1, // Disable infinite if only 1 slide
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    customPaging: (i) => (
      <div className="w-3 h-3 mx-1 rounded-full bg-zinc-200 transition-colors mt-8" />
    ),
    dotsClass: "slick-dots custom-dots",
  };

  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-[30px] font-medium text-zinc-900 tracking-tight">
            Proven results on every single project we've worked on
          </h2>
        </div>

        {/* Dynamic Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeFilter === cat
                  ? "bg-[#7c7fff] text-white shadow-lg"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Slider */}
        <div className="testimonial-slider min-h-[600px]">
          {/* Key prop on Slider forces re-mount when filter changes to fix slick-slide indexing */}
          <Slider {...settings} key={activeFilter}>
            {filteredTestimonials.map((item, index) => (
              <div key={index} className="outline-none">
                <div className="bg-[#f3f4f6] rounded-[2.5rem] flex flex-col md:flex-row items-center gap-12 min-h-[550px] mx-2 overflow-hidden">
                  {/* Left Content */}
                  <div className="flex-1 space-y-8 p-10 md:p-16">
                    <h3 className="text-[23px] font-medium text-zinc-800 leading-tight">
                      "{item.quote}"
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {item.stats.map((stat, i) => (
                        <div key={i} className="flex flex-col">
                          <span className="text-[#6344ff] text-4xl font-bold">
                            {stat.value}
                          </span>
                          <span className="text-zinc-600 text-sm mt-1 leading-snug">
                            {stat.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-zinc-200">
                      <p className="text-zinc-900 font-bold text-xl">
                        {item.author},{" "}
                        <span className="text-zinc-500 font-medium">
                          {item.role}
                        </span>
                      </p>
                      <p className="text-zinc-500 text-lg">{item.company}</p>
                    </div>

                    <button className="bg-black text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-zinc-800 transition-all w-fit">
                      Read Case Study
                    </button>
                  </div>

                  {/* Right Image */}
                  <div className="flex-1 w-full h-full min-h-[300px] flex items-center justify-center bg-zinc-200/50">
                    <img
                      src={item.image}
                      alt={item.company}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* Footer CTA */}
        <div className="text-center pt-20 border-t border-zinc-100 mt-20">
          <h4 className="text-[20px] font-medium mb-12">
            Want to know more? See all our{" "}
            <span className="underline decoration-2 underline-offset-4 cursor-pointer">
              Case Studies
            </span>
          </h4>

          <div className="space-y-6">
            <h3 className="text-[20px] font-bold text-[#6344ff]">
              Let's talk.
            </h3>
            <button className="bg-[#7052ff] hover:bg-[#5c3cfd] text-white px-8 py-3 rounded-full font-bold text-[16px] shadow-xl shadow-purple-200 transition-all transform hover:scale-105">
              Free discovery call
            </button>
            <p className="text-zinc-500 text-[16px]">
              No commitment, just a quick chat.
            </p>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .custom-dots li.slick-active div {
          background-color: #bef264 !important;
        }
        .slick-dots {
          bottom: -50px !important;
        }
      `}</style>
    </section>
  );
};

export default SuccessStories;

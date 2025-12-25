import React from "react";
import Slider from "react-slick";

// Mock Data
const testimonials = [
  {
    quote:
      "Managing multiple construction projects simultaneously required jumping between different tools and platforms. We needed a better way to keep everything in one place.",
    stats: [
      { value: "45%", label: "reduction in document retrieval time" },
      {
        value: "70%",
        label:
          "increase in simultaneous project management capacity within six months",
      },
    ],
    author: "Que El-Amin",
    role: "Founder",
    company: "BuildGenius",
    images:
      "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/680864b0466db18e8141a5c6_cs_buildgenius_mockup.avif",
  },
  {
    quote:
      "Managing multiple construction projects simultaneously required jumping between different tools and platforms. We needed a better way to keep everything in one place.",
    stats: [
      { value: "45%", label: "reduction in document retrieval time" },
      {
        value: "70%",
        label:
          "increase in simultaneous project management capacity within six months",
      },
    ],
    author: "Que El-Amin",
    role: "Founder",
    company: "BuildGenius",
    images:
      "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/67fc5cd4760b53e12fc79972_cs_redzone_mockup.avif",
    avatar:
      "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/6658c0fc290e6c97df01bf36_65b1da6f72125d04c8200af2_known-avatar.avif",
  },
  {
    quote:
      "Managing multiple construction projects simultaneously required jumping between different tools and platforms. We needed a better way to keep everything in one place.",
    stats: [
      { value: "45%", label: "reduction in document retrieval time" },
      {
        value: "70%",
        label:
          "increase in simultaneous project management capacity within six months",
      },
    ],
    author: "Que El-Amin",
    role: "Founder",
    company: "BuildGenius",
    images:
      "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/68633e127e733476d5b7f912_cs_chiip_mockup.avif",
    avatar: "",
  },
  // Add more objects here for more slides...
];

const SuccessStories = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    customPaging: (i) => (
      <div className="w-3 h-3 mx-1 rounded-full bg-zinc-200 transition-colors mt-8" />
    ),
    dotsClass: "slick-dots custom-dots", // We style the active dot in CSS below
  };

  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <p className="text-zinc-500 text-lg mb-4">
            Our client's success stories
          </p>
          <h2 className="md:text-[45px] text-[25px] font-medium text-zinc-900 tracking-tight">
            Proven results on every single project we've worked on
          </h2>
        </div>

        {/* Slider */}
        <div className="testimonial-slider">
          <Slider {...settings}>
            {testimonials.map((item, index) => (
              <div key={index} className="outline-none">
                <div className="bg-[#f3f4f6] rounded-[2.5rem]  flex flex-col md:flex-row items-center gap-12 min-h-[550px] mx-2">
                  {/* Left Content */}
                  <div className="flex-1 space-y-8 p-10">
                    <h3 className="md:text-[23px] text-[18px] font-medium text-zinc-800 leading-tight">
                      {item.quote}
                    </h3>

                    <div className="space-y-6">
                      {item.stats.map((stat, i) => (
                        <div key={i} className="flex items-end gap-3">
                          <span className="text-[#6344ff] md:text-4xl text-[20px] font-bold">
                            {stat.value}
                          </span>
                          <span className="text-zinc-600 md:text-lg leading-snug">
                            {stat.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4">
                      <p className="text-zinc-900 font-bold md:text-xl">
                        {item.author},{" "}
                        <span className="text-zinc-500 font-medium">
                          {item.role}
                        </span>
                      </p>
                      <p className="text-zinc-500 text-lg">{item.company}</p>
                    </div>

                    <button className="bg-black text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-zinc-800 transition-all">
                      Read Case Study
                    </button>
                  </div>

                  {/* Right Images (Overlapping Laptops) */}
                  <div className="flex-1 relative w-full h-[300px] md:h-[450px]">
                    {/* Back Laptop */}

                    {/* Front Laptop */}
                    <div className="">
                      <img
                        src={item.images}
                        alt="Dashboard Front"
                        className="rounded-lg "
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
        <div className="text-center pt-20 ">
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

      {/* Custom CSS for Dots (Add to your global CSS or a styled-component) */}
      <style jsx global>{`
        .custom-dots li.slick-active div {
          background-color: #bef264 !important; /* The lime green color from your image */
        }
        .slick-dots {
          bottom: -50px !important;
        }
      `}</style>
    </section>
  );
};

export default SuccessStories;

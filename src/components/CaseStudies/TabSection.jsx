import React, { useState } from "react";
import { HiArrowRight } from "react-icons/hi";

const TabSection = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const categories = [
    "All",
    "AI for business",
    "Business apps",
    "Business automation",
    "MVP Development",
  ];

  const projects = [
    {
      id: 1,
      title: "Stylecraft",
      tags: ["Business automation"],
      description:
        "In just 6 weeks, we built a real-time inventory and sample tracking system for Stylecraft, a 70-year-old furniture retailer managing thousands of samples across six showrooms in Australia. Built on Glide, the Business Automation platform centralizes every item's location and movement history.",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 2,
      title: "Career Nerds",
      tags: ["Business apps"],
      description:
        "In just 14 weeks, we built a custom Business App on Bubble that replaced CareerNerds' spreadsheets with a centralized coaching platform. The app streamlines client management, automates routine tasks, and powers seamless collaboration resulting in a 75% cut in admin work.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    },
    {
      id: 3,
      title: "CHIIP",
      tags: ["AI for business"],
      description:
        "In just 8 weeks, we turned CHIIP from a lightweight MVP into a fully-fledged AI-powered funding platform. Built on Bubble, it gives community innovators the tools to turn ideas into solid, fundable proposals with built-in research and real-time AI support.",
      image:
        "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/68633e142a77bb122e95864e_cs_chiip_cover.avif",
    },
    {
      id: 4,
      title: "BuildGenius",
      tags: [
        "AI for business",
        "Business automation",
        "MVP Development",
        "Business apps",
      ],
      description:
        "Using Glide, we developed a construction management app that enabled a real estate developer to save $50,000 in lost time and consolidate multiple projects under one platform. See how this solution brought order to property development.",
      image:
        "https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/680a9780226ac299b870f9b0_V2gI056ZMS4lbqRfJ2dIv8GcsFhRxjRawMsSiVRU3yI.avif",
    },
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.tags.includes(activeFilter));

  return (
    <div className="w-full font-sans">
      {/* Header & Filter Section - Always White */}
      <div className="bg-white md:pt-20 md:pb-10 md:px-6 px-3 text-center">
        <p className="text-gray-400 font-medium mb-4 uppercase tracking-widest text-sm">
          Experience
        </p>
        <h1 className="md:text-[45px] text-[25px] font-medium text-gray-900 mb-6">
          Case studies
        </h1>
        <p className="text-gray-500 max-w-3xl mx-auto mb-12 text-lg">
          We've helped hundreds of new startups, fast-growing businesses, and
          Fortune 500 enterprises launch complex, production-grade applications.
        </p>

        {/* Dynamic Filters */}
        <div className="flex flex-wrap justify-center gap-3 ">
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
      </div>

      {/* Alternating Project Sections */}
      {filteredProjects.map((project, index) => {
        const isBlackBg = index % 2 !== 0; // Alternates based on filtered list index

        return (
          <section
            key={project.id}
            className={`py-20 px-6 transition-colors duration-500 ${
              isBlackBg ? "bg-[#090909] text-white" : "bg-white text-gray-900"
            }`}
          >
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
              {/* Text Side */}
              <div className="w-full lg:w-1/2 order-2 lg:order-1">
                <h2 className="md:text-[45px] text-[25px] font-medium mb-6">
                  {project.title}
                </h2>
                <p
                  className={`text-lg leading-relaxed mb-8 ${
                    isBlackBg ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-10">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold border ${
                        isBlackBg
                          ? "border-white/20 bg-white/5 text-gray-300"
                          : "border-gray-200 bg-gray-50 text-gray-500"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="flex items-center gap-3 bg-[#7c7fff] hover:bg-[#686bff] text-white px-8 py-4 rounded-full font-bold transition-all transform hover:scale-105">
                  Read case study
                </button>
              </div>

              {/* Image Side */}
              <div className="w-full lg:w-1/2 order-1 lg:order-2">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-auto rounded-2xl shadow-2xl object-cover aspect-[4/3]"
                />
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default TabSection;

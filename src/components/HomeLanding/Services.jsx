import React from "react";
import { FiCode, FiSettings, FiPieChart, FiArrowRight } from "react-icons/fi";

const services = [
  {
    title: "Custom Web Development",
    description:
      "Building scalable, high-performance web applications using modern frameworks like React and Node.js.",
    icon: FiCode,
  },
  {
    title: "Digital Strategy & Consulting",
    description:
      "Expert guidance on technology adoption, market positioning, and full digital transformation plans.",
    icon: FiPieChart,
  },
  {
    title: "UI/UX Design Excellence",
    description:
      "Crafting intuitive and engaging user interfaces that prioritize usability and conversion rates.",
    icon: FiSettings,
  },
  {
    title: "Cloud Infrastructure Setup",
    description:
      "Designing and deploying robust, cost-effective cloud solutions on AWS, Azure, and Google Cloud.",
    icon: FiCode,
  },
];

const Services = () => (
  <section id="services" className="py-20 bg-gray-950">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-base text-cyan-400 font-semibold tracking-wide uppercase">
          What We Offer
        </h2>
        <p className="mt-2 text-4xl leading-8 font-extrabold tracking-tight text-white sm:text-[3rem]">
          Our Core Competencies
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="p-8 bg-gray-900 border border-gray-800 rounded-3xl shadow-xl hover:border-cyan-600 transition duration-500 transform hover:scale-[1.01]"
          >
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-cyan-600 text-white mb-6">
              <service.icon className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">
              {service.title}
            </h3>
            <p className="text-gray-400">{service.description}</p>
            <a
              href="#contact"
              className="mt-4 text-cyan-400 hover:text-cyan-300 flex items-center text-sm font-medium transition duration-300"
            >
              Learn More <FiArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;

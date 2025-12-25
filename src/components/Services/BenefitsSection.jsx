import React from "react";
// Importing specific icons that match your design
import { FiTrendingUp, FiZap, FiShield, FiLayers } from "react-icons/fi";
import { MdLightbulbOutline } from "react-icons/md";

const BenefitsSection = () => {
  const benefits = [
    {
      title: "Customer Insights",
      description: "Respond faster and better.",
      icon: <FiTrendingUp />,
    },
    {
      title: "Process Automation",
      description:
        "Your workflow 100% AI optimized. Get more done in less time.",
      icon: <FiZap />,
    },
    {
      title: "Data security and compliance",
      description:
        "Meet industry standards and protect your valuable information.",
      icon: <FiShield />,
    },
    {
      title: "Faster decision-making",
      description: "60% faster with near-zero human errors.",
      icon: <MdLightbulbOutline />,
    },
    {
      title: "Clean and functional design",
      description:
        "Not an ugly chatbot. Really useful, friendly design optimized for you.",
      icon: <FiLayers />,
    },
    {
      title: "Always up to date",
      description:
        "Your AI system is always up to date with the latest LLM models.",
      icon: <FiLayers />,
    },
  ];

  return (
    <section className="bg-white py-24 px-6 md:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-gray-500 text-sm font-medium mb-3 tracking-wide">
            Benefits
          </p>
          <h2 className="md:text-[45px] text-[25px] font-medium text-[#1a1a1a] max-w-3xl mx-auto leading-[1.1]">
            What our experts can do for your business
          </h2>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group p-10 rounded-[2.5rem] bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)] transition-all duration-500 flex flex-col items-start"
            >
              {/* Icon Container */}
              <div className="text-4xl text-slate-800 mb-6 group-hover:scale-110 transition-transform duration-300">
                {benefit.icon}
              </div>

              <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">
                {benefit.title}
              </h3>

              <p className="text-gray-500 leading-relaxed text-base font-medium">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <button className="px-10 py-4 bg-[#7C74FF] hover:bg-[#6b62ff] text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-indigo-100">
            Free discovery call
          </button>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;

import React from "react";
import { motion } from "framer-motion";

const services = [
  {
    title: "AI Strategy & Integration",
    description:
      "Stop wasting time on trial and error. We audit your processes, pinpoint where AI adds value, and build systems that align with your goals.",
    image:
      "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/67b89313fe08469034e6b1df_Title%20Page.jpg",
    color: "bg-white",
  },
  {
    title: "Smart Data Compilation",
    description:
      "Turn fragmented data into actionable insight. We unify data sources and build pipelines that fuel AI models that work for you.",
    image:
      "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/67b893f5817081bd27c7d1f2_Title%20Page%20(1).jpg",
    color: "bg-white",
  },
  {
    title: "AI Powered Interfaces (AI apps)",
    description:
      "Your teams, making informed decisions in seconds, not days. Cut analysis time by 60% and reduce human error to near-zero.",
    image:
      "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/654069904ae74de54ed7c457_appsforbusiness-3.avif",
    color: "bg-white",
  },
  {
    title: "MVPs powered by AI",
    description:
      "AI-powered apps that wow your customers. Personalized recommendations, predictive features, smart chatbots - built in weeks, not months.",
    image:
      "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/67b896ee669543a3cc0f3941_Title%20Page%20(2).jpg",
    color: "bg-white",
  },
];

const StickyCard = ({ service, index }) => {
  // This "top" value creates the stacking offset effect
  // Adjust the multiplier (index * 20) to change how much of the card stays visible
  const topOffset = 120 + index * 32;

  return (
    <div className="sticky w-full mb-12" style={{ top: `${topOffset}px` }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 50 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`group relative ${service.color} rounded-[2.5rem] overflow-hidden  min-h-[400px] grid md:grid-cols-2 shadow-2xl border border-zinc-200/50`}
      >
        {/* Content Side */}
        <div className=" p-10 md:p-16 flex flex-col justify-center">
          <div className="mb-6 w-12 h-12 bg-zinc-100 rounded-xl flex items-center justify-center">
            {/* Replace with your icons */}
            <div className="w-6 h-6 border-2 border-zinc-400 rounded-full" />
          </div>
          <h3 className="text-[25px] font-bold text-zinc-900 mb-6 tracking-tight leading-tight">
            {service.title}
          </h3>
          <p className="text-zinc-500 text-[16px] leading-relaxed max-w-md">
            {service.description}
          </p>
        </div>

        {/* Image Side */}
        <div className="p-5">
          <img
            src={service.image}
            alt={service.title}
            className=" w-full h-full rounded-[2.5rem]  transition-transform duration-700 "
          />
        </div>
      </motion.div>
    </div>
  );
};

export default function WhatAICanDo() {
  return (
    <div className="bg-black  py-24 px-4 sm:px-6 lg:px-8">
      <p className="text-[16px] text-white text-center">
        Real results, not hype
      </p>
      <p className="text-[35px] text-white text-center font-semibold mb-20">
        What AI can do for you
      </p>
      <div className="max-w-6xl mx-auto relative">
        {services.map((service, index) => (
          <StickyCard key={index} service={service} index={index} />
        ))}

        {/* Footer CTA */}
      </div>

      <div className="flex justify-center">
        <button className="bg-[#6344ff] hover:bg-[#4f35cc] text-white px-10 py-5 rounded-full font-semibold text-lg transition-all transform hover:scale-105 shadow-2xl">
          Free discovery call
        </button>
      </div>
    </div>
  );
}

import React from "react";
import { FiDribbble, FiGitBranch, FiClock } from "react-icons/fi";

const FeatureCard = ({ icon: Icon, title, description }) => (
  <div className="flex flex-col items-center text-center p-8 bg-gray-950 rounded-2xl border border-gray-800 hover:bg-gray-800 transition duration-300">
    <div className="p-4 bg-cyan-600/20 text-cyan-400 rounded-full mb-6 ring-4 ring-cyan-600/30">
      <Icon className="w-8 h-8" />
    </div>
    <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
);

const Features = () => (
  <section id="features" className="py-20 bg-gray-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-base text-cyan-400 font-semibold tracking-wide uppercase">
          The POWERPUSH Difference
        </h2>
        <p className="mt-2 text-4xl leading-8 font-extrabold tracking-tight text-white sm:text-[3rem]">
          Why Choose Our Agency?
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <FeatureCard
          icon={FiDribbble}
          title="Design-First Approach"
          description="Every project starts with human-centric design, ensuring solutions are beautiful, accessible, and highly effective."
        />
        <FeatureCard
          icon={FiGitBranch}
          title="Transparent Process"
          description="We believe in full transparency. Clients have real-time access to progress, codebase, and constant communication."
        />
        <FeatureCard
          icon={FiClock}
          title="Scalable Architecture"
          description="Our solutions are built to grow. We architect systems that handle massive traffic and future feature expansions without rework."
        />
      </div>
    </div>
  </section>
);

export default Features;

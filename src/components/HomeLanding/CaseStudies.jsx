import React from "react";
import { FiArrowRight } from "react-icons/fi";

const CaseStudies = () => {
  const projects = [
    {
      title: "E-commerce Platform Relaunch",
      description:
        "Increased conversion rates by 40% using a headless architecture and modern UI/UX.",
      image:
        "https://softwaresindemand.com/assets/images/how_it_works_images/6780c93b22a5e1736493371.png",
    },
    {
      title: "AI-Powered Data Dashboard",
      description:
        "Developed a secure dashboard for visualizing complex, real-time machine learning data streams.",
      image:
        "https://miro.medium.com/v2/resize:fit:1400/1*mhaRkZVulbHNfzdvXOwWgA.jpeg",
    },
  ];

  return (
    <section id="portfolio" className="py-20 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-cyan-400 font-semibold tracking-wide uppercase">
            Our Work
          </h2>
          <p className="mt-2 text-4xl leading-8 font-extrabold tracking-tight text-white sm:text-[3rem]">
            Featured Case Studies
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900 rounded-3xl overflow-hidden shadow-2xl border border-gray-800 hover:shadow-cyan-600/20 transition duration-500"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://placehold.co/600x400/0f172a/0e7490?text=Project+Image";
                }}
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <a
                  href="#contact"
                  className="text-cyan-400 hover:text-cyan-300 flex items-center font-medium transition duration-300"
                >
                  View Full Study <FiArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;

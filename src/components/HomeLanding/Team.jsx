import React from "react";
import { FiDribbble, FiGithub } from "react-icons/fi";
const Team = () => {
  const members = [
    {
      name: "Elias Vance",
      role: "CEO & Lead Strategist",
      image: "https://placehold.co/100x100/1f2937/d1d5db?text=EV",
    },
    {
      name: "Sarah Chen",
      role: "Head of Engineering",
      image: "https://placehold.co/100x100/1f2937/d1d5db?text=SC",
    },
    {
      name: "Mark Russo",
      role: "Creative Director",
      image: "https://placehold.co/100x100/1f2937/d1d5db?text=MR",
    },
  ];

  return (
    <section id="team" className="py-20 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-cyan-400 font-semibold tracking-wide uppercase">
            Meet Our Experts
          </h2>
          <p className="mt-2 text-4xl leading-8 font-extrabold tracking-tight text-white sm:text-[3rem]">
            The Driving Force
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-10">
          {members.map((member, index) => (
            <div
              key={index}
              className="w-full sm:w-64 p-6 bg-gray-900 rounded-3xl border border-gray-800 text-center shadow-lg hover:border-cyan-600 transition duration-300"
            >
              <img
                className="w-24 h-24 rounded-full mx-auto object-cover border-4 border-cyan-600/50"
                src={member.image}
                alt={member.name}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src =
                    "https://placehold.co/100x100/1f2937/d1d5db?text=User";
                }}
              />
              <h3 className="mt-4 text-xl font-bold text-white">
                {member.name}
              </h3>
              <p className="text-cyan-400 text-sm">{member.role}</p>
              <div className="mt-3 flex justify-center space-x-3 text-gray-400">
                <FiGithub className="w-5 h-5 hover:text-white transition duration-200 cursor-pointer" />
                <FiDribbble className="w-5 h-5 hover:text-white transition duration-200 cursor-pointer" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Team;

import React from "react";

const TrustSection = () => {
  const features = [
    {
      title: "Expertise",
      desc: "We've built 330+ amazing projects with no-code.",
      icon: (
        <svg
          className="w-12 h-12 text-blue-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
      ),
    },
    {
      title: "Process",
      desc: "Our process-oriented approach ensures a stress-free experience.",
      icon: (
        <svg
          className="w-12 h-12 text-blue-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M9 20l-5.447-2.724A2 2 0 013 15.382V5.618a2 2 0 011.553-1.944l5.447-2.724m0 19.448l5.447-2.724a2 2 0 001.053-1.782V5.618a2 2 0 00-1.553-1.944L9 1.553m0 19.448V1.553"
          />
        </svg>
      ),
    },
    {
      title: "Support",
      desc: "With a 30+ strong team, we'll support your business growth.",
      icon: (
        <svg
          className="w-12 h-12 text-blue-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-black text-white py-24 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="md:text-[45px] text-[25px] font-medium mb-20 tracking-tight">
          Why customers trust us for no-code development
        </h2>
        <div className="grid md:grid-cols-3 gap-16">
          {features.map((f, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="mb-6">{f.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
              <p className="text-zinc-400 text-lg leading-relaxed max-w-xs">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default TrustSection;

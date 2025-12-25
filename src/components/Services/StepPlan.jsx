import React from "react";

const StepPlan = () => {
  const steps = [
    {
      number: "1.",
      title: "Discover",
      subtitle: "Contact Us",
      // Placeholder for the team image
      graphic: (
        <div className="">
          <img
            src={`https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/66aad0b46ada0eb94a9d1fab_process-step1-1.avif`}
            alt="team"
            className="grayscale"
          />
        </div>
      ),
    },
    {
      number: "2.",
      title: "Design & Develop",
      subtitle: "Our Process",
      graphic: (
        <img
          src="https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/6711690d887bf4c3dba7d081_step-2-image.avif"
          className="mb-[-100px] mr-[-200px] z-10"
        />
      ),
    },
    {
      number: "3.",
      title: "Launch & Growth",
      subtitle: "Outcome",
      graphic: (
        <img
          src="https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/6711690d653d5094f8044dad_step-3-image.avif"
          className="mb-[-48px] z-10"
        />
      ),
    },
  ];

  return (
    <section className="bg-black py-24 px-6 relative overflow-hidden">
      {/* Background Grid Pattern */}
      <div
        className="absolute inset-0 max-w-4xl mx-auto opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      ></div>

      <div className="max-w-4xl mx-auto relative z-10">
        <header className="text-center mb-16">
          <p className="text-gray-400 text-sm font-medium mb-4">
            No Disruptions. Just Results.
          </p>
          <h2 className="text-white text-4xl md:text-[3rem] font-bold leading-tight">
            Get your AI app in 5 weeks with a 3-step plan
          </h2>
        </header>

        <div className="space-y-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group border border-indigo-500/30 md:rounded-[100px] rounded-[20px] py-8 md:py-12 grid md:grid-cols-2 items-center justify-between hover:bg-white/5 transition-all z-40 overflow-hidden h-[350px]"
            >
              <div className="flex md:items-center items-start gap-8 mb-6 md:mb-0 pl-10">
                <span className="md:text-6xl text-[20px] font-black text-white">
                  {step.number}
                </span>
                <div>
                  <h4 className="text-white md:text-xl text-[20px] font-bold">
                    {step.title}
                  </h4>
                  <p className="text-[#B4D455] font-bold cursor-pointer hover:underline">
                    {step.subtitle}
                  </p>
                </div>
              </div>

              <div className="">{step.graphic}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StepPlan;

"use client";
import { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import TechStack from "./TechStack";

const GREEN = "#C7F000";
const INTERVAL = 5000;

const STEPS_DATA = {
  1: {
    title: "Strategic Foundation",
    tagline: "Don't screw up on day 0!",
    description:
      "We begin by understanding what success looks like for you and your team, ensuring we build exactly what you need.",
    bullets: [
      'Define clear goals and success metrics (like "reduce employee onboarding time from 2 days to 2 hours" ⏱️)',
      "Map out your current processes and identify exactly where automation will save you the most time",
      "Plan for future needs - so your solution can grow with you (from 20 to 20,000 users? No problem)",
    ],
    buttons: [
      "Assessment of your needs",
      "Platform selection",
      "Definition of user roles and functionality",
    ],
    images: [
      "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/66aad0b3b8c7340e7f8281c0_process-step1-3.avif",
      "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68ed977daa24d44417c4c5a1_process-step1-2.avif",
      "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/66aad0b3b8c7340e7f8281c0_process-step1-3.avif",
    ],
  },
  2: {
    title: "Visual Framework",
    tagline: "Make sure users love 🥰 your product and it's easy to use.",
    description:
      "We design your solution to be so intuitive that new users can start using it with minimal training.",
    bullets: [
      "Create designs that match how your team actually works, like combining three separate spreadsheets into one seamless view",
      "Focus on user adoption - creating interfaces so intuitive that your team actually enjoys using them every day",
      "Design for efficiency - turning complex workflows into simple, streamlined processes ⚡ that save hours every week",
    ],
    buttons: [
      "User flow refinement",
      "Low-fidelity wireframe",
      "High-fidelity mockup and UI kit",
    ],
    images: [
      "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68ed977daa24d44417c4c5a1_process-step1-2.avif",
      "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/66aad0b3b8c7340e7f8281c0_process-step1-3.avif",
      "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68ed977daa24d44417c4c5a1_process-step1-2.avif",
    ],
  },
  3: {
    title: "Development & Build",
    tagline: "High-performance code that lasts",
    description:
      "We turn designs into a living product using modern technology stacks that ensure speed and security.",
    bullets: [
      "Clean, scalable architecture built for enterprise-grade performance",
      "Rigorous testing protocols to ensure a bug-free experience across all devices",
      "Seamless integration with your existing tools and APIs",
    ],
    buttons: [
      "Front-end engineering",
      "Back-end & API development",
      "QA & performance testing",
    ],
    images: [
      "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/66aad0b3b8c7340e7f8281c0_process-step1-3.avif",
      "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68ed977daa24d44417c4c5a1_process-step1-2.avif",
      "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/66aad0b3b8c7340e7f8281c0_process-step1-3.avif",
    ],
  },
  4: {
    title: "Partnership & Success",
    tagline: "Because we're only getting started",
    description:
      "The day you launch is when the real journey begins - we're here to ensure your solution keeps delivering value as your business grows.",
    bullets: [
      "Train your team to be self-sufficient: From basic operations to advanced features",
      "Quarterly check-ins: To identify new opportunities for automation",
      "Dedicated support team: Responds within hours, not days",
      "White-Glove User Support: Reducing your operational load by 40%",
      "Proactive Maintenance: Regular scalability, UX & UI audits included",
    ],
    buttons: ["Free discovery call"],
    images: [
      "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68ed977daa24d44417c4c5a1_process-step1-2.avif",
    ],
    isSpecial: true,
  },
};

export default function FourStepProcess() {
  const [activeStep, setActiveStep] = useState(1);
  const [stepBtnStates, setStepBtnStates] = useState({
    1: 1,
    2: 1,
    3: 1,
    4: 1,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setStepBtnStates((prev) => {
        const newState = { ...prev };
        Object.keys(STEPS_DATA).forEach((key) => {
          const stepId = Number(key);
          const totalBtns = STEPS_DATA[stepId].buttons.length;
          newState[stepId] = prev[stepId] >= totalBtns ? 1 : prev[stepId] + 1;
        });
        return newState;
      });
    }, INTERVAL);
    return () => clearInterval(timer);
  }, []);

  const handleInnerButtonClick = (stepId, btnIdx) => {
    setActiveStep(stepId);
    setStepBtnStates((prev) => ({ ...prev, [stepId]: btnIdx }));
  };

  return (
    <section className="bg-black text-white overflow-hidden min-h-screen relative">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto md:py-32 py-10 px-6">
        <h2 className="md:text-[3rem] text-[25px] font-semibold mb-24">
          Our <span style={{ color: GREEN }}>4-step</span> process
        </h2>

        {/* CONTAINER FOR ALL STEPS */}
        <div className="relative">
          {Object.entries(STEPS_DATA).map(([key, data], index) => {
            const stepId = Number(key);
            const currentActiveBtn = stepBtnStates[stepId];
            const isLast = index === Object.entries(STEPS_DATA).length - 1;

            return (
              <div key={key} className="flex md:gap-16 gap-2 group">
                {/* LEFT SIDE: NUMBER + DYNAMIC LINE */}
                <div className="relative flex flex-col items-center">
                  {/* Vertical Line - Only shows until the last item starts */}
                  {!isLast && (
                    <div className="absolute top-12 bottom-0 w-[1px] bg-[#7c7cff]/30 -z-0" />
                  )}
                  {/* Purple active line overlay (optional effect) */}
                  {!isLast && activeStep > stepId && (
                    <div className="absolute top-12 bottom-0 w-[1px] bg-[#7c7cff] -z-0" />
                  )}

                  <div className="relative z-10">
                    <StepCircle
                      num={stepId}
                      active={activeStep === stepId}
                      onClick={() => setActiveStep(stepId)}
                    />
                  </div>
                </div>

                {/* RIGHT SIDE: CONTENT (This controls the height of the line) */}
                <div className={`md:flex-1 ${!isLast ? "pb-40" : "pb-0"}`}>
                  <div className="grid grid-cols-1 md:grid-cols-2 md:gap-12 items-start">
                    {/* TEXT BLOCK */}
                    <div>
                      <h3
                        className="md:text-[3rem] text-[1rem] font-medium mb-3"
                        style={{ color: GREEN }}
                      >
                        {data.title}
                      </h3>
                      <p className="text-gray-100 md:text-2xl text-[20px] font-light mb-8">
                        {data.tagline}
                      </p>
                      <p className="text-gray-400 mb-8 leading-relaxed max-w-lg">
                        {data.description}
                      </p>

                      {data.isSpecial ? (
                        <button className="bg-[#7c7cff] text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-opacity-90 transition mb-10">
                          {data.buttons[0]}
                        </button>
                      ) : (
                        <ul className="space-y-4 text-gray-300 mb-10 max-w-lg">
                          {data.bullets.map((bullet, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="text-white mt-1.5">•</span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {!data.isSpecial && (
                        <div className="space-y-4">
                          {data.buttons.map((label, idx) => (
                            <InnerButton
                              key={idx}
                              active={currentActiveBtn === idx + 1}
                              label={label}
                              onClick={() =>
                                handleInnerButtonClick(stepId, idx + 1)
                              }
                            />
                          ))}
                        </div>
                      )}
                    </div>

                    {/* IMAGE BLOCK */}
                    <div className="flex items-center justify-center pt-20 lg:pt-0">
                      {data.isSpecial ? (
                        <ul className="space-y-6 text-gray-300 max-w-lg">
                          {data.bullets.map((bullet, i) => (
                            <li key={i} className="flex flex-col gap-1">
                              <span className="text-white font-medium flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
                                {bullet.split(":")[0]}
                              </span>
                              {bullet.includes(":") && (
                                <span className="text-gray-400 text-sm ml-4">
                                  {bullet.split(":")[1]}
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="relative w-full aspect-square max-w-[600px]">
                          <img
                            src={
                              data.images[currentActiveBtn - 1] ||
                              data.images[0]
                            }
                            alt={`${data.title} Image`}
                            className="w-full h-full object-contain transition-all duration-700"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <TechStack />
    </section>
  );
}

function StepCircle({ num, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`md:w-24 md:h-24 w-12 h-12 rounded-full border-2 flex items-center justify-center md:text-[3rem] text-[1rem] font-bold transition-all duration-500 bg-black
           border-[#7c7cff] text-white`}
    >
      {num}.
    </button>
  );
}

function InnerButton({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center md:gap-4 gap-2 md:px-6 px-2 py-2.5 rounded-full border transition-all duration-300 w-full lg:w-fit
        ${
          active
            ? "border-white text-white bg-white/5"
            : "border-transparent text-gray-500 hover:text-gray-300"
        }`}
    >
      <div
        className={`md:w-7 md:h-7 w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
          active ? "bg-[#C7F000] text-black" : "bg-gray-800 text-gray-400"
        }`}
      >
        <FaArrowRight className="md:text-[20px] text-[12px]" />
      </div>
      <span className="md:text-lg text-[14px] text-left">{label}</span>
    </button>
  );
}

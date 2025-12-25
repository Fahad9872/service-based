import React from "react";
import { FiCode, FiGitBranch, FiCheckCircle } from "react-icons/fi";

const ProcessStep = ({ icon: Icon, title, description, number }) => (
  <div className="flex w-full justify-start items-center my-6">
    {number % 2 === 0 ? (
      <div className="w-full sm:w-1/2 flex justify-end">
        <div className="bg-gray-950 p-6 rounded-xl border border-gray-800 shadow-xl w-full max-w-md mr-8 sm:mr-16">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-cyan-600/20 text-cyan-400">
              <Icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">{title}</h3>
          </div>
          <p className="mt-3 text-gray-400">{description}</p>
        </div>
      </div>
    ) : (
      <div className="w-full sm:w-1/2 hidden sm:block"></div>
    )}

    {/* Connector and Number */}
    <div className="w-16 h-16 md:flex hidden flex-shrink-0 rounded-full bg-cyan-600 text-white font-bold text-2xl flex items-center justify-center z-10 ring-4 ring-gray-900">
      {number}
    </div>

    {number % 2 === 0 ? (
      <div className="w-full sm:w-1/2 hidden sm:block"></div>
    ) : (
      <div className="w-full sm:w-1/2 flex justify-end">
        <div className="bg-gray-950 p-6 rounded-xl border border-gray-800 shadow-xl w-full max-w-md mr-8 sm:mr-16">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-cyan-600/20 text-cyan-400">
              <Icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">{title}</h3>
          </div>
          <p className="mt-3 text-gray-400">{description}</p>
        </div>
      </div>
    )}
  </div>
);

const Process = () => (
  <section id="process" className="py-20 bg-gray-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-base text-cyan-400 font-semibold tracking-wide uppercase">
          Our Workflow
        </h2>
        <p className="mt-2 text-4xl leading-8 font-extrabold tracking-tight text-white sm:text-[3rem]">
          A Simple Path to Success
        </p>
      </div>

      <div className="relative flex flex-col items-center">
        <div className="absolute top-0 bottom-0 w-1 bg-gray-800 hidden sm:block"></div>

        {/* Process Step 1 */}
        <ProcessStep
          icon={FiCheckCircle}
          title="Discovery & Planning"
          description="We define objectives, analyze competitors, and create a comprehensive project roadmap."
          number={1}
        />
        {/* Process Step 2 */}
        <ProcessStep
          icon={FiGitBranch}
          title="Design & Development"
          description="Iterative design and agile development cycles with frequent client feedback loops."
          number={2}
        />
        {/* Process Step 3 */}
        <ProcessStep
          icon={FiCheckCircle}
          title="Testing & Quality Assurance"
          description="Rigorous testing ensures the solution is bug-free, secure, and performs flawlessly across all devices."
          number={3}
        />
        {/* Process Step 4 */}
        <ProcessStep
          icon={FiCode}
          title="Deployment & Launch"
          description="Seamless deployment to your preferred cloud environment with zero downtime."
          number={4}
        />
      </div>
    </div>
  </section>
);

export default Process;

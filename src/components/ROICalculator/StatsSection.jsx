import React from "react";

const StatsSection = () => {
  return (
    <div className="bg-black text-white py-20 px-4 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Top Card: Sotheby's Case Study */}
        <div className="mb-24 mt-[-250px]">
          <img
            src="https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/67bc23e54307addd1f68916b_Sothebys.avif"
            alt=""
            srcset=""
          />
        </div>

        {/* Middle Section: "See our numbers" */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-[3rem] font-medium mb-8">
            See our numbers
          </h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <span className="text-[#7c7fff] text-[3rem] font-bold">330+</span>
            <p className="text-xl text-zinc-300 text-left leading-tight">
              entrepreneurs and businesses <br />
              <span className="font-bold text-white">trust LowCode Agency</span>
            </p>
          </div>
        </div>

        {/* Bottom Grid: ROI Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-medium leading-tight">
              Investing in custom business software pays off
            </h3>
          </div>

          {/* Purple Card */}
          <div className="bg-[#7c7fff] p-8 rounded-2xl h-48 flex flex-col justify-between text-white">
            <h4 className="text-[3rem] font-bold">33%+</h4>
            <p className="font-medium">Operational Efficiency</p>
          </div>

          {/* White Card */}
          <div className="bg-white p-8 rounded-2xl h-48 flex flex-col justify-between text-black">
            <h4 className="text-[3rem] font-bold">50%</h4>
            <p className="font-medium text-zinc-600">Faster Decision Making</p>
          </div>

          {/* Lime Card */}
          <div className="bg-[#bef264] p-8 rounded-2xl h-48 flex flex-col justify-between text-black">
            <h4 className="text-[3rem] font-bold">
              $176K<span className="text-2xl">/yr</span>
            </h4>
            <p className="font-medium text-zinc-700">In savings</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsSection;

import React from "react";

const StatsBentoGrid = () => {
  return (
    <section className="py-20 px-6 bg-white  mx-auto font-sans">
      {/* Header */}
      <div className="text-center mb-12">
        <p className="text-gray-500 text-sm mb-2 font-medium">
          Cracking the code
        </p>
        <h2 className="md:text-[45px] text-[25px] font-medium text-gray-900">
          By the numbers
        </h2>
      </div>

      {/* Bento Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[160px]">
        {/* Item 1: Worker Image (Top Left) */}
        <div className="md:col-span-2 overflow-hidden rounded-2xl">
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80"
            className="w-full h-full object-cover"
            alt="Productivity"
          />
        </div>

        {/* Item 2: Productivity Stat */}
        <div className="md:col-span-4 bg-[#f8f9fa] p-8 rounded-2xl flex flex-col justify-center">
          <h3 className="text-4xl font-bold text-gray-900">30%</h3>
          <p className="text-gray-900 font-semibold mt-2">
            Increase in productivity
          </p>
          <p className="text-gray-500 text-sm mt-1">
            in companies after app deployment.
          </p>
        </div>

        {/* Item 3: Clients Stat */}
        <div className="md:col-span-2 bg-[#e9ecef] p-8 rounded-2xl flex flex-col justify-center">
          <h3 className="text-4xl font-bold text-[#7c7fff]">331</h3>
          <p className="text-gray-900 font-semibold mt-2">Clients</p>
          <p className="text-gray-500 text-xs mt-1">
            since we started in 2020.
          </p>
        </div>

        {/* Item 4: Countries (Purple) */}
        <div className="md:col-span-2 bg-[#7c7fff] p-8 rounded-2xl flex flex-col justify-center text-white">
          <h3 className="text-4xl font-bold">17</h3>
          <p className="font-semibold mt-2">Countries</p>
          <p className="text-white/80 text-xs mt-1">we've worked with.</p>
        </div>

        {/* Item 5: Chefs Image (Right Side) */}
        <div className="md:col-span-2  overflow-hidden rounded-2xl">
          <img
            src="https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/64dbfab138e01a135756440b_Figure%20%E2%8F%B5%20image-1.avif"
            className="w-full h-full object-cover"
            alt="Global Team"
          />
        </div>

        {/* Item 6: Mobile App Image (Bottom Left) */}
        <div className="md:col-span-2 overflow-hidden rounded-2xl">
          <img
            src="https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/64dbfab17a3bd16fe7717d62_OIH9WN0%201.avif"
            className="w-full h-full object-cover"
            alt="Mobile App"
          />
        </div>

        {/* Item 7: Hours of Dev */}
        <div className="md:col-span-2 bg-[#e9ecef] p-8 rounded-2xl flex flex-col justify-center">
          <h3 className="text-4xl font-bold text-[#7c7fff]">46,080</h3>
          <p className="text-gray-900 font-semibold mt-2">Hours</p>
          <p className="text-gray-500 text-xs mt-1">of development.</p>
        </div>

        {/* Item 8: Kid Image (Center Bottom) */}
        <div className="md:col-span-2 overflow-hidden rounded-2xl">
          <img
            src="https://images.unsplash.com/photo-1453306458620-5bbef13a5bca?auto=format&fit=crop&q=80"
            className="w-full h-full object-cover"
            alt="Learning"
          />
        </div>

        {/* Item 9: People Using Apps */}
        <div className="md:col-span-4 bg-white border border-gray-100 shadow-sm p-8 rounded-2xl flex flex-col justify-center">
          <h3 className="text-4xl font-bold text-gray-900">35,000</h3>
          <p className="text-gray-900 font-semibold mt-2">
            People using the apps
          </p>
          <p className="text-gray-500 text-sm mt-1">we've built every day.</p>
        </div>

        {/* Item 10: Team Members (Purple) */}
        <div className="md:col-span-2 bg-[#7c7fff] p-8 rounded-2xl flex flex-col justify-center text-white">
          <h3 className="text-4xl font-bold">29</h3>
          <p className="font-semibold mt-2">Team members</p>
          <p className="text-white/80 text-xs mt-1">from across the globe.</p>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="mt-16 text-center space-y-4">
        <button className="bg-[#7c7fff] hover:bg-[#6a6df4] text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:scale-105">
          Free discovery call
        </button>
        <p className="text-gray-900 font-medium">
          Let's talk.{" "}
          <span className="text-gray-500 font-normal">
            No commitment, just a quick chat.
          </span>
        </p>
      </div>
    </section>
  );
};

export default StatsBentoGrid;

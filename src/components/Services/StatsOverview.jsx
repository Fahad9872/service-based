import React from "react";

const StatsOverview = () => {
  const stats = [
    {
      value: "33%+",
      label: "Operational Efficiency",
      bgColor: "bg-[#7C74FF]",
      textColor: "text-white",
    },
    {
      value: "50%",
      label: "Faster Decision Making",
      bgColor: "bg-white border border-gray-300",
      textColor: "text-slate-900",
    },
    {
      value: "$176K/yr",
      label: "In savings",
      bgColor: "bg-[#B4D455]",
      textColor: "text-slate-900",
    },
  ];

  return (
    <section className="bg-white py-16 px-6 md:px-20">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 mb-10 bg-[#f5f5f5] p-5 rounded-lg justify-between  items-center gap-12">
        {/* Left Content Side */}
        <div className="">
          <header>
            <h2 className="md:text-[20px] text-[16px] leading-[30px] font-medium text-slate-900  mb-3">
              The team behind <span className="text-blue-600">LowCode</span> is
              amazing. They took our project management headaches away with our
              custom app, integrating it seamlessly with Salesforce. We're
              really impressed with your work!
            </h2>
          </header>

          {/* Statistics */}
          <div className="space-y-4">
            <div className="flex items-baseline gap-3">
              <span className="md:text-4xl text-[18px] font-bold text-indigo-500">
                25%
              </span>
              <p className="text-slate-600 md:text-lg text-sm">
                increase in collaboration efficiency
              </p>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="md:text-4xl text-[18px] font-bold text-indigo-500">
                30%
              </span>
              <p className="text-slate-600 md:text-lg text-sm">
                improvement in project visibility and tracking accuracy
              </p>
            </div>
          </div>

          {/* Profile Section */}
          <div className="flex items-center gap-4 pt-4">
            <img
              src="https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/6658c107dc8aa6f7f11f99af_65b1da162605aa74272f0222_herzig-avatar.avif" // Replace with actual image
              alt="Jake Stansbury"
              className="w-14 h-14 rounded-full border-2 border-white shadow-md"
            />
            <div>
              <h4 className="md:text-lg text-sm font-bold text-slate-900 leading-tight">
                Jake Stansbury,{" "}
                <span className="font-normal text-gray-500">
                  Vice President of Operations
                </span>
              </h4>
              <p className="text-gray-400 md:text-lg text-sm">Herzig</p>
            </div>
          </div>

          {/* CTA Button */}
        </div>

        {/* Right Image Side (Mockups) */}
        <div className="  min-h-[400px] mb-[-20px]">
          {/* Background Laptop */}

          {/* Foreground Laptop */}

          <img
            src="https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/67fc5e518f972ca151c70521_cs_herzig_mockup.avif" // Replace with foreground laptop image
            alt="Dashboard Preview 2"
            className=""
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-6 gap-6 items-center">
        {/* Title Column */}
        <div className="lg:col-span-2">
          <h2 className="text-[20px] font-medium text-slate-900 leading-tight">
            Investing in custom business software pays off
          </h2>
        </div>

        {/* Cards Columns */}
        <div className="lg:col-span-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`${stat.bgColor} rounded-[2rem] py-5 px-4  flex flex-col justify-center shadow-sm`}
            >
              <h3 className={`text-[45px] font-black  ${stat.textColor}`}>
                {stat.value}
              </h3>
              <p className={`text-lg font-medium opacity-90 ${stat.textColor}`}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsOverview;

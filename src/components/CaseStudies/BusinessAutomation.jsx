import React from "react";

const BusinessAutomation = () => {
  return (
    <section className="bg-gray-50 py-16 px-6 md:px-20 lg:px-32 font-sans">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 justify-between  items-center gap-12">
        {/* Left Content Side */}
        <div className="">
          <header>
            <p className="text-gray-500 font-medium mb-4 uppercase tracking-wide">
              Business Automation
            </p>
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
              <p className="text-slate-600 md:text-4xl text-[18px]">
                increase in collaboration efficiency
              </p>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="md:text-4xl text-[18px] font-bold text-indigo-500">
                30%
              </span>
              <p className="text-slate-600 md:text-4xl text-[18px]">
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
              <h4 className="md:text-4xl text-[18px] font-bold text-slate-900 leading-tight">
                Jake Stansbury,{" "}
                <span className="font-normal text-gray-500">
                  Vice President of Operations
                </span>
              </h4>
              <p className="text-gray-400 md:text-4xl text-[18px]">Herzig</p>
            </div>
          </div>

          {/* CTA Button */}
          <button className="mt-4 px-8 py-4 bg-black text-white rounded-full font-semibold hover:bg-gray-800 transition-colors">
            Read Case Study
          </button>
        </div>

        {/* Right Image Side (Mockups) */}
        <div className="  min-h-[400px]">
          {/* Background Laptop */}

          {/* Foreground Laptop */}

          <img
            src="https://cdn.prod.website-files.com/61cbe22a00483909d327afc6/67fc5e518f972ca151c70521_cs_herzig_mockup.avif" // Replace with foreground laptop image
            alt="Dashboard Preview 2"
            className=""
          />
        </div>
      </div>
    </section>
  );
};

export default BusinessAutomation;

import React from "react";

const TechStack = () => {
  const stack = [
    {
      name: "Glide",
      role: "Premium Expert",
      logo: "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68e70a3ac4b9986bd0401a02_logo-glide-color.svg",
    },
    {
      name: ".bubble",
      role: "Silver Agency Partner",
      logo: "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68df4da2600d6ff11380daec_logo-bubble-color.svg",
    },
    {
      name: "FlutterFlow",
      role: "Certified Agency",
      logo: "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68df4d48d5582a7af74cdf1b_logo-flutterflow-color.svg",
    },
    {
      name: "make",
      role: "Silver Agency Partner",
      logo: "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68df4d4891c77bbf86072fb6_logo-make-color.svg",
    },
    {
      name: "Webflow",
      role: "Certified Agency",
      logo: "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68e70b745b0336acc81b0d30_logo-webflow-color.svg",
    },
    {
      name: "XANO",
      role: "Certified Partner",
      logo: "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/68df4d48336dddb189f8561c_logo-xano-color.svg",
    },
  ];

  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading Section */}
        <h2 className="text-4xl font-semibold mb-4">
          <span className="text-[#6e51e4]">Our</span> tech stack
        </h2>
        <p className="text-zinc-600 mb-16 font-medium">
          The platforms we use to launch and grow your digital product.
        </p>

        {/* Logo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-zinc-100">
          {stack.map((item, index) => (
            <div
              key={index}
              className="group flex flex-col items-center justify-center p-12 border-b border-r border-zinc-100 transition-all duration-300 hover:bg-zinc-50/50"
            >
              {/* Grayscale to Color Transition */}
              <div className="mb-4 transition-all duration-500 grayscale group-hover:grayscale-0 opacity-60 group-hover:opacity-100 transform group-hover:scale-105">
                <img
                  src={item.logo}
                  alt={`${item.name} logo`}
                  className="h-12 w-auto object-contain"
                />
              </div>

              {/* Text Labels */}
              {/* <p className="text-zinc-400 text-sm font-medium tracking-wide">
                {item.role}
              </p> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;

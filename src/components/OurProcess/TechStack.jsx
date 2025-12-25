import React from "react";

const TechStack = () => {
  const stack = [
    {
      name: "Glide",
      role: "Premium Expert",
      logo: "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/64c2f5a4c8b5a5a8b3df10d8_Vector.webp",
    },
    {
      name: ".bubble",
      role: "Silver Agency Partner",
      logo: "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/64c2f5a41f3ad420378fcb13_64501d1ec334d5694cf075c8_Bubble%2520logo.svg.webp",
    },
    {
      name: "FlutterFlow",
      role: "Certified Agency",
      logo: "",
    },
    {
      name: "make",
      role: "Silver Agency Partner",
      logo: "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/64d25368ad1178f957d6f104_Make-Logo-RGB-White.svg",
    },
    {
      name: "Webflow",
      role: "Certified Agency",
      logo: "https://cdn.prod.website-files.com/61cbac3939c94d3d3a94b3d2/64c2f5a4761d2d11e1ebe907_image%2017.avif",
    },
    {
      name: "XANO",
      role: "Certified Partner",
      logo: "",
    },
  ];

  return (
    <section className="md:py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading Section */}
        <h2 className="md:text-[26px]  mb-4">
          Our cutting-edge <span className="text-[#b0ef48]">tech stack</span>{" "}
        </h2>

        {/* Logo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 ">
          {stack.map((item, index) => (
            <div
              key={index}
              className="group flex flex-col items-center justify-center p-12 transition-all duration-300"
            >
              {/* Grayscale to Color Transition */}
              <div className="mb-4 transition-all duration-500    transform ">
                <img
                  src={item.logo}
                  alt={``}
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

import React from "react";
import { FiZap } from "react-icons/fi";

const Testimonials = () => {
  const quotes = [
    {
      text: "POWERPUSH transformed our legacy system into a modern, scalable platform. The results exceeded all expectations. Highly recommended!",
      client: "Alex R., CEO of Quantalytics",
    },
    {
      text: "Their design-first approach gave us a stunning, intuitive app that users love. The communication throughout the project was seamless.",
      client: "Jamie L., Product Manager at Innovate360",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-cyan-400 font-semibold tracking-wide uppercase">
            Client Success Stories
          </h2>
          <p className="mt-2 text-4xl leading-8 font-extrabold tracking-tight text-white sm:text-[3rem]">
            Trusted by Industry Leaders
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {quotes.map((quote, index) => (
            <div
              key={index}
              className="relative p-8 bg-gray-950 rounded-3xl border-l-4 border-cyan-600 shadow-xl"
            >
              <FiZap className="absolute top-4 left-4 w-10 h-10 text-cyan-600/30 opacity-70" />
              <p className="text-gray-300 italic text-lg pt-4 leading-relaxed">
                "{quote.text}"
              </p>
              <p className="mt-6 text-base font-semibold text-white">
                - {quote.client}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

import React, { useState } from "react";
import { FiHelpCircle } from "react-icons/fi";
const faqItems = [
  {
    question: "What is your typical project timeline?",
    answer:
      "Simple projects usually take 4-6 weeks, while large-scale custom applications can range from 3 to 6 months, depending on complexity.",
  },
  {
    question: "Do you provide post-launch support?",
    answer:
      "Yes, we offer flexible maintenance packages, including bug fixes, security updates, and feature enhancements.",
  },
  {
    question: "How is the pricing determined?",
    answer:
      "Pricing is typically based on the project scope, required technologies, and estimated hours. We provide a detailed quote after the initial discovery phase.",
  },
];
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-cyan-400 font-semibold tracking-wide uppercase">
            Quick Answers
          </h2>
          <p className="mt-2 text-4xl leading-8 font-extrabold tracking-tight text-white sm:text-[3rem]">
            Frequently Asked Questions
          </p>
        </div>

        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="bg-gray-950 rounded-xl border border-gray-800 shadow-lg overflow-hidden"
            >
              <button
                className="flex justify-between items-center w-full p-5 text-left text-white hover:bg-gray-800 transition duration-200"
                onClick={() => toggleFAQ(index)}
              >
                <span className="text-lg font-semibold">{item.question}</span>
                {/* Using FiHelpCircle for the toggle icon */}
                <FiHelpCircle
                  className={`w-6 h-6 transform transition-transform ${
                    openIndex === index
                      ? "rotate-180 text-cyan-400"
                      : "rotate-0 text-gray-400"
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="p-5 border-t border-gray-800">
                  <p className="text-gray-400">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

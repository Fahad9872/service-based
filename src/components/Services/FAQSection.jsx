import React, { useState } from "react";

const FAQSection = () => {
  // Manage which accordion item is open
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question:
        "Are no-code apps built by your agency robust and secure, like coded apps?",
      answer:
        "Yes. We integrate AI without compromising security. The platforms we use offer enterprise-grade security, and we follow strict development standards to protect your data. Whether it's OpenAI, Google Cloud, or custom APIs, every integration is handled with care, so your app is secure, scalable, and future-ready.",
    },
    {
      question:
        "What is your development process and how do you ensure communication?",
      answer:
        "Our process is highly collaborative, involving regular sprints and dedicated communication channels to keep you updated at every stage.",
    },
    {
      question: "How much does it cost?",
      answer:
        "Pricing depends on the complexity of the project. We offer competitive rates and transparent project-based or milestone-based billing.",
    },
    {
      question:
        "Do you provide ongoing support and maintenance after the handoff?",
      answer:
        "Absolutely. We offer various post-launch support packages to ensure your app continues to run smoothly as your business scales.",
    },
    {
      question: "How long does it take to build my app with no-code?",
      answer:
        "No-code drastically reduces development time. Most projects are completed within 4 to 8 weeks, depending on the scope.",
    },
  ];

  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-gray-500 text-sm font-medium uppercase tracking-widest mb-2">
            FAQs
          </p>
          <h2 className="text-4xl md:text-[3rem] font-semibold text-slate-900">
            Frequently asked questions
          </h2>
        </div>

        {/* Accordion List */}
        <div className="border-t border-gray-200">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-200">
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full py-7 flex justify-between items-center text-left group"
              >
                <span
                  className={`text-lg md:text-xl font-semibold transition-colors ${
                    openIndex === index
                      ? "text-slate-900"
                      : "text-slate-800 group-hover:text-blue-600"
                  }`}
                >
                  {faq.question}
                </span>

                {/* Icon: Plus/Minus */}
                <div className="ml-4 flex-shrink-0">
                  {openIndex === index ? (
                    <span className="text-2xl font-light text-indigo-900">
                      —
                    </span>
                  ) : (
                    <span className="text-2xl font-light text-indigo-900">
                      +
                    </span>
                  )}
                </div>
              </button>

              {/* Animated Answer Section */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? "max-h-96 pb-8" : "max-h-0"
                }`}
              >
                <p className="text-gray-600 leading-relaxed text-base md:text-lg max-w-3xl">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

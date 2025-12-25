import React, { useState } from "react";
import { FiSend } from "react-icons/fi";

const Contact = () => {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend API endpoint.
    setStatus("success");
    setTimeout(() => setStatus(""), 5000);
  };

  return (
    <section id="contact" className="py-20 bg-gray-950">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-base text-cyan-400 font-semibold tracking-wide uppercase">
            Get In Touch
          </h2>
          <p className="mt-2 text-4xl leading-8 font-extrabold tracking-tight text-white sm:text-[3rem]">
            Start Your Project Today
          </p>
          <p className="mt-4 text-xl text-gray-400">
            Tell us about your challenge. We'll find the solution.
          </p>
        </div>

        <div className="bg-gray-900 p-8 md:p-12 rounded-3xl shadow-2xl border border-gray-800">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                required
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition duration-200"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Email Address
              </label>
              <input
                type="email"
                id="email"
                required
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition duration-200"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Project Details
              </label>
              <textarea
                id="message"
                rows="4"
                required
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition duration-200"
                placeholder="Describe your needs and budget..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl shadow-sm text-white bg-cyan-600 hover:bg-cyan-500 transition duration-300 transform hover:scale-[1.01]"
            >
              <FiSend className="w-5 h-5 mr-3" /> Submit Proposal
            </button>

            {status === "success" && (
              <div className="mt-4 p-3 rounded-lg bg-green-900 text-green-300 text-center">
                Thank you! Your inquiry has been successfully sent. We will be
                in touch shortly.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

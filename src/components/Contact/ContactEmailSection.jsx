import React from "react";

const ContactEmailSection = () => {
  return (
    /* Main container with dark background overlay to match the image context */
    <div className="min-h-screen bg-black flex items-center justify-center p-4 font-sans">
      {/* Modal/Section Container */}
      <div className="bg-[#1a1a1a] w-full max-w-3xl rounded-[2.5rem] p-8 md:p-12 text-center text-white shadow-2xl">
        {/* Header Section */}
        <header className="mb-10">
          <p className="text-zinc-400 text-sm font-medium mb-2">
            Other questions or ideas?
          </p>
          <h2 className="text-4xl md:text-[3rem] font-medium tracking-tight">
            Send us an email
          </h2>
        </header>

        {/* Contact Form */}
        <form
          className="space-y-6 text-left"
          onSubmit={(e) => e.preventDefault()}
        >
          {/* Name Input */}
          <div className="flex flex-col space-y-2">
            <label htmlFor="name" className="text-sm font-bold opacity-90 ml-1">
              Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Jane Doe"
              className="w-full bg-[#2a2a2a] border border-zinc-800 rounded-xl p-4 text-zinc-300 placeholder-zinc-500 focus:outline-none focus:border-[#7c7fff] transition-colors"
            />
          </div>

          {/* Email Input */}
          <div className="flex flex-col space-y-2">
            <label
              htmlFor="email"
              className="text-sm font-bold opacity-90 ml-1"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="janedoe@email.com"
              className="w-full bg-[#2a2a2a] border border-zinc-800 rounded-xl p-4 text-zinc-300 placeholder-zinc-500 focus:outline-none focus:border-[#7c7fff] transition-colors"
            />
          </div>

          {/* Message Textarea */}
          <div className="flex flex-col space-y-2">
            <label
              htmlFor="message"
              className="text-sm font-bold opacity-90 ml-1"
            >
              Message
            </label>
            <textarea
              id="message"
              rows="4"
              placeholder="Write your message here"
              className="w-full bg-[#2a2a2a] border border-zinc-800 rounded-xl p-4 text-zinc-300 placeholder-zinc-500 focus:outline-none focus:border-[#7c7fff] transition-colors resize-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="flex justify-center pt-4">
            <button
              type="submit"
              className="bg-[#7c7fff] hover:bg-[#6b6eff] text-white px-10 py-3 rounded-full font-bold text-lg transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-purple-500/20"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactEmailSection;

import React from "react";

const Footer = () => (
  <footer className="bg-gray-950 border-t border-gray-800 mt-10">
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
        <div className="text-center md:text-left">
          <a href="#hero" className="text-2xl font-bold text-cyan-400">
            <span className="text-white">POWERPUSH</span>AI
          </a>
          <p className="mt-2 text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} POWERPUSH. All rights reserved.
          </p>
        </div>

        <div className="flex space-x-6">
          <a
            href="#"
            className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm"
          >
            Terms of Service
          </a>
          <a
            href="mailto:info@POWERPUSH.tech"
            className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm"
          >
            info@POWERPUSH.tech
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;

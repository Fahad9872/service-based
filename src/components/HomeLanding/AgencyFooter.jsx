import React from "react";
import {
  FaInstagram,
  FaLinkedinIn,
  FaFacebookF,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const AgencyFooter = () => {
  const sections = [
    {
      title: "Services",
      links: [
        "AI for business",
        "Business apps",
        "Business automation",
        "Mobile apps",
        "MVP development",
        "Web design",
      ],
    },
    {
      title: "Platforms",
      links: [
        "Glide Apps agency",
        "Bubble agency",
        "FlutterFlow agency",
        "Webflow development agency",
      ],
    },
    {
      title: "Resources",
      links: ["Blog", "Podcast", "No-code tools", "Case studies"],
    },
    {
      title: "Guides",
      links: [
        "No-code development",
        "What is Bubble.io?",
        "FlutterFlow development",
        "Webflow development",
        "Glide Apps development",
      ],
    },
  ];

  return (
    <footer className="bg-black text-white pt-20 pb-10 px-6 md:px-12 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
        {/* Logo & Socials */}
        <div className="lg:col-span-1 space-y-24">
          <div className="text-2xl font-bold flex items-center">
            LOW<span className="text-[#6e51e4]">/</span>CODE
            <span className="text-zinc-500 text-xs ml-1 font-normal self-end mb-1">
              agency
            </span>
          </div>

          <div className="flex gap-2">
            {[
              FaInstagram,
              FaLinkedinIn,
              FaFacebookF,
              FaXTwitter,
              FaYoutube,
            ].map((Icon, idx) => (
              <a
                key={idx}
                href="#"
                className="w-10 h-10 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:bg-zinc-800 transition-colors"
              >
                <Icon
                  size={18}
                  className="text-zinc-400 hover:text-white transition-colors"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Link Columns */}
        {sections.map((section) => (
          <div key={section.title} className="space-y-6">
            <h4 className="text-zinc-100 font-bold text-lg">{section.title}</h4>
            <ul className="space-y-4">
              {section.links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-zinc-500 hover:text-white transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center text-zinc-600 text-xs gap-4">
        <p>© 2012 - 2025 LowCode Agency. All Rights Reserved.</p>
        <a href="#" className="hover:text-white transition-colors">
          Privacy Policy
        </a>
      </div>
    </footer>
  );
};

export default AgencyFooter;

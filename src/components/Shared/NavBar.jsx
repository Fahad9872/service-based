"use client";
import React, { useState, useEffect, useRef } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import {
  FiChevronDown,
  FiMenu,
  FiX,
  FiBriefcase,
  FiCpu,
  FiLayout,
  FiSmartphone,
} from "react-icons/fi";

const NavBar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navRef = useRef(null);
  const navigate = useNavigate();

  const isHomePage = location.pathname === "/";
  const themeClass = isHomePage ? "bg-white text-black" : "bg-black text-white";

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  // Close menus on navigation or outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    };

    setIsMobileMenuOpen(false);
    setActiveDropdown(null);

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [location.pathname]);

  const toggleDropdown = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const servicesData = [
    {
      title: "Businesses",
      description:
        "Custom software to streamline operations, from internal tools and CRMs to AI-powered automation.",
      links: [
        {
          name: "Business Apps",
          icon: <FiBriefcase />,
          url: "/services",
          sub: "Scale operations with custom internal tools.",
        },
        {
          name: "AI Implementation",
          icon: <FiCpu />,
          url: "/services",
          sub: "Embed intelligence into your existing workflow.",
        },
        {
          name: "Business Automation",
          icon: <FiCpu />,
          url: "/services",
          sub: "Automate tasks and free your team to focus on growth.",
        },
        {
          name: "MVPs",
          icon: <FiCpu />,
          url: "/services",
          sub: "Quickly launch core features to test the market.",
        },
        {
          name: "Website Development",
          icon: <FiLayout />,
          url: "/services",
          sub: "High-performance web presence built to convert.",
        },
      ],
    },
    {
      title: "Startups",
      description:
        "From idea to launch. We build the high-impact digital products that define your vision.",
      links: [
        {
          name: "Mobile Applications",
          icon: <FiSmartphone />,
          url: "/services",
          sub: "Native iOS and Android experiences.",
        },
        {
          name: "MVPs",
          icon: <FiSmartphone />,
          url: "/services",
          sub: "Launch fast and iterate with real user data.",
        },
        {
          name: "Website Development",
          icon: <FiLayout />,
          url: "/services",
          sub: "Modern web platforms for high-growth startups.",
        },
      ],
    },
  ];

  const servicesInternalLinks = [
    { name: "AI for business", href: "/services" },
    { name: "Business apps", href: "/services" },
    { name: "Business automation", href: "/services" },
    { name: "Mobile apps", href: "/services" },
    { name: "MVP development", href: "/services" },
    { name: "Web design", href: "/services" },
  ];

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 transition-colors duration-300 ${themeClass} border-b ${
        isHomePage ? "border-gray-100" : "border-gray-800"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center relative">
        {/* Logo */}
        <div
          onClick={() => navigate("/")}
          className="text-2xl font-bold tracking-tighter flex items-center cursor-pointer z-[60]"
        >
          <span
            className={
              isHomePage || isMobileMenuOpen ? "text-black" : "text-white"
            }
          >
            LOW
          </span>
          <span className="text-indigo-600 mx-0.5">/</span>
          <span className="text-indigo-600">CODE</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          <div className="relative h-20 flex items-center">
            <button
              onClick={() => toggleDropdown("services")}
              className="flex items-center gap-1 hover:opacity-70 transition py-2 font-medium"
            >
              Services{" "}
              <FiChevronDown
                className={`transition-transform duration-300 ${
                  activeDropdown === "services" ? "rotate-180" : ""
                }`}
              />
            </button>

            {activeDropdown === "services" &&
              (isHomePage ? (
                <div className="fixed left-0 top-20 w-screen bg-white border-b border-gray-100 shadow-2xl animate-in fade-in slide-in-from-top-1 duration-200">
                  <div className="max-w-7xl mx-auto grid grid-cols-2 py-12 px-6 text-black">
                    {servicesData.map((section, idx) => (
                      <div
                        key={section.title}
                        className={`grid grid-cols-2 ${
                          idx === 0
                            ? "pr-16 border-r border-gray-100 "
                            : "pl-16"
                        }`}
                      >
                        <div className="flex flex-col mb-8">
                          <h3 className="text-xl font-semibold mb-2">
                            For{" "}
                            <span className="text-indigo-600">
                              {section.title}
                            </span>
                          </h3>
                          <p className="text-gray-500 text-sm max-w-sm leading-relaxed">
                            {section.description}
                          </p>
                        </div>
                        <div className="space-y-2">
                          {section.links.map((item) => (
                            <div
                              onClick={() => navigate(item.url)}
                              key={item.name}
                              className="group relative flex items-start gap-4 p-3 -ml-3 rounded-xl transition-all duration-300 hover:bg-slate-50 cursor-pointer"
                            >
                              <div className="w-10 h-10 shrink-0 rounded-lg border border-gray-100 bg-white flex items-center justify-center group-hover:bg-indigo-600 group-hover:border-indigo-600 transition-all duration-300">
                                <span className="text-gray-600 group-hover:text-white transition-colors">
                                  {item.icon}
                                </span>
                              </div>
                              <div className="flex flex-col">
                                <span className="font-semibold text-[15px] text-gray-900 group-hover:text-indigo-600 transition-colors">
                                  {item.name}
                                </span>
                                <p className="max-h-0 overflow-hidden text-[13px] text-indigo-400 leading-tight transition-all duration-300 group-hover:max-h-12 group-hover:mt-1">
                                  {item.sub}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="absolute top-[80%] left-0 w-56 bg-white text-black shadow-xl rounded-lg py-4 border border-gray-100 animate-in fade-in slide-in-from-top-1 duration-200">
                  {servicesInternalLinks.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="block px-8 py-2.5 text-[15px] hover:text-indigo-600 font-medium transition-colors"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              ))}
          </div>

          <Dropdown
            label="Platforms"
            items={[
              { name: "FlutterFlow", url: "" },
              { name: "Bubble", url: "" },
              { name: "Webflow", url: "" },
              { name: "Make", url: "" },
            ]}
            active={activeDropdown}
            toggle={toggleDropdown}
          />
          <Dropdown
            label="Free Tools"
            items={[
              { name: "ROI Calculator", url: "/roi-calculator" },
              { name: "Smart Cost Calculator", url: "" },
            ]}
            active={activeDropdown}
            toggle={toggleDropdown}
          />

          <Link
            to="/our-process"
            className="font-medium hover:opacity-70 transition relative"
          >
            Our process
            {location.pathname === "/our-process" && (
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-lime-400 rounded-full" />
            )}
          </Link>
          <Link
            to="/case-studies"
            className="font-medium hover:opacity-70 transition relative"
          >
            Case Studies
            {location.pathname === "/case-studies" && (
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-lime-400 rounded-full" />
            )}
          </Link>

          <a href="#" className="font-medium hover:opacity-70 transition">
            About us
          </a>
          <span className="opacity-30">|</span>
          <Link
            to="/contact"
            className="font-medium hover:opacity-70 transition text-indigo-600 relative"
          >
            Contact
            {location.pathname === "/contact" && (
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-lime-400 rounded-full" />
            )}
          </Link>
        </nav>

        {/* Mobile Hamburger Menu Button */}
        <button
          className="lg:hidden z-[60] p-2 -mr-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? (
            <FiX size={28} className="text-black" />
          ) : (
            <FiMenu
              size={28}
              className={isHomePage ? "text-black" : "text-white"}
            />
          )}
        </button>

        {/* Mobile Menu Overlay Drawer */}
        <div
          className={`fixed inset-0 bg-white text-black transition-transform duration-500 ease-in-out transform ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          } lg:hidden z-50 overflow-y-auto`}
        >
          <div className="flex flex-col pt-28 pb-12 px-8 space-y-2">
            {/* Services Accordion for Mobile */}
            <div className=" ">
              <button
                onClick={() => toggleDropdown("mobile-services")}
                className="w-full flex justify-between items-center text-[20px] font-medium tracking-tight"
              >
                Services
                <FiChevronDown
                  className={`transition-transform ${
                    activeDropdown === "mobile-services" ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  activeDropdown === "mobile-services"
                    ? "max-h-[500px] mt-2"
                    : "max-h-0"
                }`}
              >
                <div className="grid grid-cols-1 gap-4 pl-2">
                  {servicesInternalLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.href}
                      className="text-[16px] text-gray-600 hover:text-indigo-600 transition-colors"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              to="/our-process"
              className="text-[20px] font-medium tracking-tight"
            >
              Our Process
            </Link>
            <Link
              to="/case-studies"
              className="text-[20px] font-medium tracking-tight"
            >
              Case Studies
            </Link>
            <Link
              to="/contact"
              className="text-[20px] font-medium tracking-tight text-indigo-600"
            >
              Contact
            </Link>
            <a href="#" className="text-[20px] font-medium tracking-tight">
              About Us
            </a>

            {/* Platform Badges for Mobile */}
            <div className="pt-10">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-4">
                Platforms We Use
              </p>
              <div className="flex flex-wrap gap-2">
                {["FlutterFlow", "Bubble", "Webflow", "Make"].map((p) => (
                  <span
                    key={p}
                    className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const Dropdown = ({ label, items, active, toggle }) => {
  const isOpen = active === label;
  return (
    <div className="relative h-20 flex items-center">
      <button
        onClick={() => toggle(label)}
        className="flex items-center gap-1 hover:opacity-70 transition py-2 font-medium"
      >
        {label}{" "}
        <FiChevronDown
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      {isOpen && (
        <div className="absolute top-[80%] left-0 w-64 bg-white text-black shadow-xl rounded-lg py-4 border border-gray-100 animate-in fade-in slide-in-from-top-1 duration-200">
          {items.map((item) => (
            <a
              key={item.name}
              href={item.url}
              className="block px-8 py-2 hover:text-indigo-600 font-medium transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export default NavBar;

import React from "react";
import NavBar from "../components/Shared/NavBar";
import AgencyFooter from "../components/HomeLanding/AgencyFooter";
import HeroSection from "@/components/Contact/HeroSection";
import ContactEmailSection from "@/components/Contact/ContactEmailSection";
import Features from "@/components/Contact/Features";
import LocationSection from "@/components/Contact/LocationSection";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gray-950 font-sans antialiased">
      {/* Global Dark Mode Reset */}
      <NavBar />
      <main>
        <HeroSection />
        <ContactEmailSection />
        <Features />
        <LocationSection />
      </main>

      <AgencyFooter />
    </div>
  );
};

export default Contact;

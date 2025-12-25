import React from "react";
import NavBar from "../components/Shared/NavBar";
import FourStepProcess from "../components/OurProcess/FourStepProcess";
import AgencyFooter from "../components/HomeLanding/AgencyFooter";
import TestimonialSection from "../components/OurProcess/TestimonialSection";
import CTASection from "../components/OurProcess/CTASection";

const OurProcess = () => {
  return (
    <div className="min-h-screen bg-gray-950 font-sans antialiased">
      {/* Global Dark Mode Reset */}
      <NavBar />
      <main>
        <FourStepProcess />
        <TestimonialSection />
        <CTASection />
      </main>
      <AgencyFooter />
    </div>
  );
};

export default OurProcess;

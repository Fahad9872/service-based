import React from "react";
import NavBar from "../components/Shared/NavBar";
import AgencyFooter from "../components/HomeLanding/AgencyFooter";
import SuccessStories from "@/components/ROICalculator/SuccessStories";
import HeroSection from "@/components/ROICalculator/HeroSection";
import StatsSection from "@/components/ROICalculator/StatsSection";

const ROICalculator = () => {
  return (
    <div className="min-h-screen bg-gray-950 font-sans antialiased">
      {/* Global Dark Mode Reset */}
      <NavBar />
      <main>
        <HeroSection />
        <StatsSection />
        <SuccessStories />
      </main>
      <AgencyFooter />
    </div>
  );
};

export default ROICalculator;

import React from "react";
import NavBar from "../components/Shared/NavBar";
import AgencyFooter from "../components/HomeLanding/AgencyFooter";
import TabSection from "@/components/CaseStudies/TabSection";
import StatsBentoGrid from "@/components/CaseStudies/StatsBentoGrid";
import BusinessAutomation from "@/components/CaseStudies/BusinessAutomation";
import Trusted from "@/components/CaseStudies/Trusted";
import HeroSection from "@/components/CaseStudies/HeroSection";

const CaseStudies = () => {
  return (
    <div className="min-h-screen bg-gray-950 font-sans antialiased">
      {/* Global Dark Mode Reset */}
      <NavBar />
      <main>
        <HeroSection />
        <Trusted />
        <TabSection />
        <StatsBentoGrid />
        <BusinessAutomation />
      </main>

      <AgencyFooter />
    </div>
  );
};

export default CaseStudies;

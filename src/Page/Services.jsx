import React from "react";
import NavBar from "../components/Shared/NavBar";
import AgencyFooter from "../components/HomeLanding/AgencyFooter";
import FAQSection from "@/components/Services/FAQSection";
import StatsOverview from "@/components/Services/StatsOverview";
import StepPlan from "@/components/Services/StepPlan";
import BenefitsSection from "@/components/Services/BenefitsSection";
import HeroSection from "@/components/Services/HeroSection";
import WhatAICanDo from "@/components/Services/WhatAICanDo";
import SuccessStories from "@/components/Services/SuccessStories";
import TrustSection from "@/components/Services/TrustSection";
import AutomationCalculator from "@/components/Services/AutomationCalculator";
import CaseStudiesCarousel from "@/components/Services/CaseStudiesCarousel";
import AppBuildSection from "@/components/Services/AppBuildSection";

const Services = () => {
  return (
    <div className="min-h-screen bg-gray-950 font-sans antialiased">
      {/* Global Dark Mode Reset */}
      <NavBar />
      <main>
        <HeroSection />
        <StatsOverview />
        <AppBuildSection />
        <WhatAICanDo />
        <SuccessStories />
        <StepPlan />
        <BenefitsSection />
        <CaseStudiesCarousel />
        <TrustSection />
        <AutomationCalculator />
        <FAQSection />
      </main>
      <AgencyFooter />
    </div>
  );
};

export default Services;

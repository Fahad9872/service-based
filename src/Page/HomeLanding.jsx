import React from "react";
import NavBar from "../components/Shared/NavBar";
import HeroSection from "../components/HomeLanding/HeroSection";
import Footer from "../components/Shared/Footer";
import Hero from "../components/HomeLanding/Hero";
import Services from "../components/HomeLanding/Services";
import Process from "../components/HomeLanding/Process";
import TechStack from "../components/HomeLanding/TechStack";
import Features from "../components/HomeLanding/Features";
import Team from "../components/HomeLanding/Team";
import Testimonials from "../components/HomeLanding/Testimonials";
import CaseStudies from "../components/HomeLanding/CaseStudies";
import FAQ from "../components/HomeLanding/Faq";
import Contact from "../components/HomeLanding/Contact";
import ScrollSection from "../components/HomeLanding/ScrollSection";
import FeatureSection from "../components/HomeLanding/FeatureSection";
import PartnerSection from "../components/HomeLanding/PartnerSection";
import PartnerCarousel from "../components/HomeLanding/PartnerCarousel";
import LastingPartners from "../components/HomeLanding/LastingPartners";
import InsightsSection from "../components/HomeLanding/InsightsSection";
import GrowBusinessCTA from "../components/HomeLanding/GrowBusinessCTA";
import AgencyFooter from "../components/HomeLanding/AgencyFooter";
import FourStepProcess from "../components/OurProcess/FourStepProcess";
import FAQSection from "@/components/Services/FAQSection";

const HomeLanding = () => {
  return (
    <div className="min-h-screen bg-gray-950 font-sans antialiased">
      {/* Global Dark Mode Reset */}
      <NavBar />
      <main>
        {/* Total 10 Content Sections */}
        <HeroSection />
        <ScrollSection />
        <FeatureSection />
        <PartnerSection />
        <PartnerCarousel />
        {/* <LastingPartners /> */}
        <TechStack />
        <InsightsSection />
        <GrowBusinessCTA />
        {/* <Hero />
        <Services />
        <Process />
        <TechStack />
        <Features /> 
        <Team />
        <Testimonials />
        <CaseStudies /> 
        <FAQ />
        <Contact /> */}
      </main>
      {/* <Footer /> */}
      <FAQSection />
      <AgencyFooter />
    </div>
  );
};

export default HomeLanding;

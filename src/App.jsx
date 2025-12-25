import React, { useState } from "react";
// Import necessary icons from react-icons/fi (Feather Icons)
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomeLanding from "./Page/HomeLanding";
import OurProcess from "./Page/OurProcess";
import CaseStudies from "./Page/CaseStudies";
import Services from "./Page/Services";
import ROICalculator from "./Page/ROICalculator";
import Contact from "./Page/Contact";

// Main App Component
const AppContent = () => {
  return (
    <Routes>
      {/* All your routes */}
      <Route path="/" element={<HomeLanding />} />
      <Route path="/our-process" element={<OurProcess />} />
      <Route path="/case-studies" element={<CaseStudies />} />
      <Route path="/services" element={<Services />} />
      <Route path="/roi-calculator" element={<ROICalculator />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
};

function App() {
  return (
    <div className="">
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </div>
  );
}

export default App;

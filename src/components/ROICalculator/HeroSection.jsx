import React, { useState } from "react";

const HeroSection = () => {
  const [step, setStep] = useState(1);

  // State for selections
  const [selections, setSelections] = useState({
    manualTasks: [],
    documentation: "",
    management: [],
  });

  // Data for the bubbles
  const data = {
    manualTasks: [
      "Data entry/management",
      "Report creation",
      "Approval workflows",
      "Document management",
      "Communication/updates",
      "Inventory tracking",
      "Customer/client management",
      "Other (specify)",
    ],
    documentation: [
      "No documentation exists",
      "Basic written procedures",
      "Detailed documentation with screenshots",
      "Video tutorials",
      "Other (specify)",
    ],
    management: [
      "Spreadsheets",
      "Email",
      "Paper forms",
      "Multiple software systems",
      "Verbal communication",
      "Other (specify)",
    ],
  };

  const toggleSelection = (category, item, multi = true) => {
    setSelections((prev) => {
      if (!multi) return { ...prev, [category]: item };

      const current = prev[category];
      const exists = current.includes(item);
      return {
        ...prev,
        [category]: exists
          ? current.filter((i) => i !== item)
          : [...current, item],
      };
    });
  };

  return (
    <section className="bg-white min-h-screen font-sans pb-[100px]">
      {/* Hero Header */}
      <div
        className="relative h-[300px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2000')",
        }}
      >
        <h1 className="text-white text-[3rem] font-medium tracking-tight">
          ROI Calculator
        </h1>
      </div>

      {/* Intro Text */}
      <div className="max-w-3xl mx-auto text-center py-16 px-6">
        <p className="text-[20px] leading-relaxed font-semibold text-zinc-800">
          Give us some context about your business so we can calculate the ROI
          of investing in custom, AI enabled software.
        </p>
      </div>

      {/* Form Container */}
      <div className="max-w-5xl mx-auto px-4 pb-24">
        <div className="bg-white border border-zinc-100 rounded-2xl shadow-sm p-10 md:p-16">
          <h2 className="text-center text-xl font-bold mb-12 text-zinc-800">
            Step 1: Current Process
          </h2>

          <div className="space-y-12">
            {/* Question 1 */}
            <QuestionBlock
              title="Which manual tasks are part of your current workflow?"
              items={data.manualTasks}
              selectedItems={selections.manualTasks}
              onToggle={(item) => toggleSelection("manualTasks", item)}
            />

            {/* Question 2 */}
            <QuestionBlock
              title="How are your processes currently documented?"
              items={data.documentation}
              selectedItems={selections.documentation}
              onToggle={(item) => toggleSelection("documentation", item, false)} // Single select
              isSingle
            />

            {/* Question 3 */}
            <QuestionBlock
              title="How do you currently manage these processes?"
              items={data.management}
              selectedItems={selections.management}
              onToggle={(item) => toggleSelection("management", item)}
            />
          </div>

          {/* Next Button */}
          <div className="mt-16 flex justify-center">
            <button
              className="bg-[#c2b5ff] text-white px-12 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-[#a899ff] transition-colors"
              onClick={() => console.log("Next Step", selections)}
            >
              Next
              <span className="text-lg">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// Reusable Sub-component for Question Blocks
const QuestionBlock = ({ title, items, selectedItems, onToggle, isSingle }) => (
  <div className="space-y-4">
    <label className="block text-[15px] font-bold text-zinc-800 mb-4">
      {title}{" "}
      <span className="text-zinc-400 font-normal text-xs ml-1">Required</span>
    </label>
    <div className="flex flex-wrap gap-3">
      {items.map((item) => {
        const isActive = isSingle
          ? selectedItems === item
          : selectedItems.includes(item);
        return (
          <button
            key={item}
            onClick={() => onToggle(item)}
            className={`px-5 py-2 rounded-full text-[14px] font-medium border transition-all duration-200 ${
              isActive
                ? "bg-zinc-800 text-white border-zinc-800 shadow-md"
                : "bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400"
            }`}
          >
            {item}
          </button>
        );
      })}
    </div>
  </div>
);

export default HeroSection;

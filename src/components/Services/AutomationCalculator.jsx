import React, { useState, useEffect } from "react";

const AutomationCalculator = () => {
  const [employees, setEmployees] = useState(1);
  const [hours, setHours] = useState(0);
  const [rate, setRate] = useState(0);
  const [automation, setAutomation] = useState(45);
  const [frequency, setFrequency] = useState("Weekly");
  const [timesPerWeek, setTimesPerWeek] = useState(1);
  const [savings, setSavings] = useState(0);

  const calculate = () => {
    // Determine annual occurrences based on frequency
    let multiplier = 0;
    if (frequency === "Daily") multiplier = 260; // Working days
    if (frequency === "Weekly") multiplier = 52;
    if (frequency === "Monthly") multiplier = 12;
    if (frequency === "Custom") multiplier = timesPerWeek * 52;

    const totalAnnualHours = employees * hours * multiplier;
    const annualCost = totalAnnualHours * rate;
    const annualSavings = annualCost * (automation / 100);

    setSavings(Math.round(annualSavings / 12)); // Monthly savings
  };

  return (
    <section className="bg-black text-white py-24 px-6">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="md:text-[45px] text-[25px] font-medium mb-6">
          Discover your savings with automation
        </h2>
        <p className="text-zinc-500 max-w-2xl mx-auto">
          Is your team doing repetitive tasks? Stop wasting money and get a
          custom solution!
        </p>
      </div>

      <div className="max-w-3xl mx-auto bg-[#1a1a1a] rounded-[2rem] p-8 md:p-12 border border-zinc-800">
        <div className="space-y-8">
          {/* Inputs */}
          <div>
            <label className="block text-sm font-medium mb-3">
              Number of employees
            </label>
            <input
              type="number"
              value={employees}
              onChange={(e) => setEmployees(e.target.value)}
              className="w-full bg-transparent border border-zinc-700 rounded-xl p-4 outline-none focus:border-purple-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-3">
              Time to complete the process (hours)
            </label>
            <input
              type="number"
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className="w-full bg-transparent border border-zinc-700 rounded-xl p-4 outline-none focus:border-purple-500 transition-colors"
            />
          </div>

          {/* Frequency Toggle */}
          <div>
            <label className="block text-sm font-medium mb-3">
              Process frequency
            </label>
            <div className="flex flex-wrap gap-3">
              {["Daily", "Weekly", "Monthly", "Custom"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFrequency(f)}
                  className={`px-6 py-2 rounded-lg border transition-all ${
                    frequency === f
                      ? "bg-purple-600 border-purple-600"
                      : "border-zinc-700 hover:border-zinc-500"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-3">
              Employee hourly rate ($)
            </label>
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="$"
              className="w-full bg-transparent border border-zinc-700 rounded-xl p-4 outline-none focus:border-purple-500 transition-colors"
            />
          </div>

          {/* Range Slider */}
          <div>
            <div className="flex justify-between mb-3">
              <label className="text-sm font-medium">
                Expected level of process automation
              </label>
              <span className="text-purple-400 font-bold">{automation}%</span>
            </div>
            <input
              type="range"
              min="1"
              max="100"
              value={automation}
              onChange={(e) => setAutomation(e.target.value)}
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
          </div>

          <button
            onClick={calculate}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-5 rounded-2xl text-xl shadow-lg transition-all transform hover:scale-[1.01]"
          >
            Calculate my savings
          </button>

          {savings > 0 && (
            <div className="mt-8 p-8 bg-zinc-900/50 rounded-2xl border border-dashed border-zinc-700 text-center">
              <p className="text-zinc-400 mb-2 text-lg">
                Potential Monthly Savings
              </p>
              <h3 className="text-[3rem] font-bold text-white">
                ${savings.toLocaleString()}
              </h3>
              <p className="text-purple-400 mt-4 font-medium underline cursor-pointer">
                Book a free discovery call
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AutomationCalculator;

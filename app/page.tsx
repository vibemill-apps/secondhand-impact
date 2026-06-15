"use client";

import React, { useState } from "react";
import { impactData, methodologyNote } from "@/lib/data";

const accentColor = "#2b6f4e";

export default function HomePage() {
  const [showMethodology, setShowMethodology] = useState(false);
  const [saved, setSaved] = useState(false);

  const { month, totalCO2, totalWater, totalSaved, items, goalPercent } = impactData;

  return (
    <main className="max-w-[700px] mx-auto px-7 py-12 font-serif text-gray-900 leading-relaxed">
      {/* Image placeholder */}
      <div className="mb-8">
        <div className="w-full h-48 bg-gradient-to-br from-emerald-100 to-teal-200 rounded-lg flex items-center justify-center text-gray-500 text-sm italic">
          [Image: A thrift store rack of clothes, warm lighting]
        </div>
        <p className="text-xs text-gray-400 mt-1">A secondhand clothing rack at a local thrift store. Photo: Tracker Bureau</p>
      </div>

      {/* Headline */}
      <h1 className="text-4xl font-bold leading-tight text-gray-900 mb-2">
        Log your secondhand purchases, see your impact
      </h1>
      <p className="text-lg text-gray-600 mb-1">
        A simple tracker calculates avoided CO₂ and water usage from buying used goods
      </p>
      <div className="text-sm text-gray-500 mb-6">
        <span>Staff Report</span> &middot; <span>Tracker Bureau</span> &middot; <span>April 1, 2025</span>
      </div>

      {/* Body prose */}
      <div className="space-y-5 text-base">
        <p>
          The idea is almost embarrassingly simple: buy something used instead of new, and the planet breathes a little easier. A new tracker, quietly launched in recent weeks, lets users log their secondhand purchases — a denim jacket, an iPhone, a wooden desk — and see exactly how much carbon and water they&apos;ve avoided. According to data shared by the app&apos;s creator, the average user who logs consistently can avoid hundreds of kilograms of CO₂ per year. Environmental researchers say the approach fills a gap in personal sustainability tools, which have long focused on energy use or diet but rarely on the circular economy of everyday goods.
        </p>

        <div className="border-l-4 border-emerald-600 pl-4 py-2 my-6 italic text-xl text-gray-700">
          &ldquo;Every secondhand purchase is a small act of climate action that most people don&apos;t track. This tool makes it visible.&rdquo;
          <div className="text-sm not-italic font-sans text-gray-500 mt-1">— a senior researcher in sustainable consumption</div>
        </div>

        <p>
          For the month of March 2025, one early adopter logged seven purchases — clothing, electronics, and furniture — that together avoided an estimated <span className="font-semibold text-emerald-700">{totalCO2} kg of CO₂</span> and saved <span className="font-semibold text-emerald-700">{totalWater.toLocaleString()} liters of water</span>. The financial tally? Over <span className="font-semibold text-emerald-700">${totalSaved.toLocaleString()}</span> not spent on new retail prices. The app&apos;s built-in formulas, based on lifecycle analysis data, assign each item category a carbon and water factor per dollar of estimated original price.
        </p>

        {/* Inline data panel */}
        <div className="bg-emerald-50 border border-emerald-200 rounded p-4 my-6 text-sm">
          <div className="font-sans font-semibold text-emerald-800 mb-2">March 2025 impact summary</div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-emerald-700">{totalCO2} kg</div>
              <div className="text-gray-600">CO₂ avoided</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-700">{totalWater.toLocaleString()} L</div>
              <div className="text-gray-600">Water saved</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-emerald-700">${totalSaved.toLocaleString()}</div>
              <div className="text-gray-600">Not spent on new</div>
            </div>
          </div>
        </div>

        <p>
          Users can set personal sustainability goals — &ldquo;buy 80% secondhand this year&rdquo; — and the dashboard tracks progress month by month. Our early adopter is currently at <span className="font-semibold">{goalPercent}%</span> secondhand for 2025, well above the average. The app deliberately avoids social features; it&apos;s a private ledger. For those who want to dig deeper, a CSV export lets the data nerds run their own analyses.
        </p>

        <div className="border-l-4 border-emerald-600 pl-4 py-2 my-6 italic text-xl text-gray-700">
          &ldquo;The numbers are conservative. The real impact is likely higher because manufacturing supply chains are opaque.&rdquo;
          <div className="text-sm not-italic font-sans text-gray-500 mt-1">— an industry analyst</div>
        </div>

        <p>
          The tracker uses a simple formula: for each item logged, the user selects a category (clothing, electronics, furniture) and enters an estimated price for the equivalent new item. The app multiplies that by a pre-calculated factor — 0.23 kg CO₂ per dollar for clothing, 0.12 for electronics, 0.18 for furniture — and assumes the secondhand version causes only 10% of that impact. Water savings follow a similar logic. The methodology is transparent and, the creator says, intentionally conservative.
        </p>

        <p>
          &ldquo;It&apos;s not a scientific instrument, it&apos;s a motivational tool,&rdquo; the creator told Tracker Bureau. &ldquo;The goal is to make people feel good about their choices and maybe nudge them to buy used more often.&rdquo; Early users seem to agree. One logged a single purchase — a used iPhone — and saw an immediate 85 kg CO₂ avoidance. &ldquo;It felt like I&apos;d done something real,&rdquo; they said.
        </p>

        {/* Methodology toggle */}
        <div className="border-t border-gray-300 pt-4 mt-6">
          <button
            onClick={() => setShowMethodology(!showMethodology)}
            className="text-sm font-sans text-emerald-700 underline hover:text-emerald-800 transition"
          >
            {showMethodology ? "Hide methodology" : "Show methodology"}
          </button>
          {showMethodology && (
            <div className="mt-2 p-3 bg-gray-50 rounded text-xs font-sans text-gray-600">
              {methodologyNote}
            </div>
          )}
        </div>

        {/* Save / share */}
        <div className="flex gap-4 items-center text-sm font-sans text-gray-500 mt-4">
          <button
            onClick={() => setSaved(!saved)}
            className={`px-3 py-1 rounded border transition ${saved ? "bg-emerald-100 border-emerald-300 text-emerald-700" : "border-gray-300 hover:bg-gray-100"}`}
          >
            {saved ? "Saved ✓" : "Save for later"}
          </button>
          <button
            onClick={() => alert("Share link copied (simulated)")}
            className="px-3 py-1 rounded border border-gray-300 hover:bg-gray-100 transition"
          >
            Share
          </button>
        </div>
      </div>
    </main>
  );
}

"use client";

import React from "react";
import BeforeAfterSlider from "../ui/BeforeAfterSlider";
import { Sparkles, CheckSquare, Award } from "lucide-react";

export default function BeforeAfterSection() {
  const highlights = [
    "Factory-trained Carrier installation specialists",
    "Comprehensive 10-year parts & equipment warranties",
    "Digital calibration ensuring perfect home air distribution",
    "Complete disposal of old refrigerant and metal units",
  ];

  return (
    <section className="py-20 px-4 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-slate-100 pb-10">
          <div className="lg:col-span-8 space-y-3 text-center lg:text-left">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
              System Upgrades & Installs
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-primary leading-tight">
              Interactive Before & After HVAC Upgrades
            </h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed">
              Older heating and air conditioning units drag down energy performance and leak expensive refrigerants. Drag the slider below to compare a typical outdated outdoor unit with our high-efficiency, whisper-quiet Carrier systems.
            </p>
          </div>
          <div className="lg:col-span-4 space-y-3 font-semibold text-slate-700 text-xs sm:text-sm pl-4 border-l-2 border-accent/25 max-w-sm mx-auto lg:mx-0">
            {highlights.map((h, i) => (
              <div key={i} className="flex gap-2 items-center">
                <CheckSquare className="h-4 w-4 text-accent shrink-0" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Embedded Interactive Slider */}
        <div className="pt-4">
          <BeforeAfterSlider />
        </div>

      </div>
    </section>
  );
}

"use client";

import React from "react";
import { Phone, AlertTriangle, ShieldCheck, Clock } from "lucide-react";

export default function EmergencyBanner() {
  return (
    <div className="w-full bg-gradient-to-r from-red-600 via-orange-600 to-red-700 text-white py-12 px-4 shadow-lg border-y border-red-500/10">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
        
        {/* Left Column: Heading and description */}
        <div className="flex gap-4 items-center text-center lg:text-left flex-col sm:flex-row">
          <div className="h-14 w-14 rounded-full bg-white/10 text-white flex items-center justify-center shrink-0 animate-pulse">
            <AlertTriangle className="h-7 w-7" />
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-orange-200 bg-white/10 px-2.5 py-0.5 rounded-full">
              Urgent Service Alert
            </span>
            <h3 className="text-xl md:text-2xl font-black font-heading text-white mt-1">
              Need HVAC or Heating Help Fast? We're Active Now!
            </h3>
            <p className="text-orange-100 text-xs sm:text-sm max-w-xl">
              Alabama heat wait times can be dangerous. Our radio-dispatched service vans are active 24/7/365, including weekends and holidays.
            </p>
          </div>
        </div>

        {/* Right Column: CTA */}
        <div className="flex flex-col sm:flex-row gap-3 items-center w-full lg:w-auto justify-center">
          <a
            href="tel:3342649666"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-xl bg-white text-red-600 py-3.5 px-8 font-black hover:bg-orange-50 active:scale-[0.98] transition-all text-base shadow-lg"
          >
            <Phone className="h-5 w-5 fill-current" /> Call Dispatch: (334) 264-9666
          </a>
          
          <div className="flex items-center gap-2 text-xs font-bold text-orange-100 mt-2 sm:mt-0 bg-white/5 border border-white/10 rounded-xl p-2.5">
            <Clock className="h-4.5 w-4.5" />
            <span>Average Arrival Time: &lt; 90 Mins</span>
          </div>
        </div>

      </div>
    </div>
  );
}

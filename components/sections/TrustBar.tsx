"use client";

import React from "react";
import { Star, ShieldCheck, Award, ThumbsUp, DollarSign } from "lucide-react";

export default function TrustBar() {
  const trustPillars = [
    { icon: Award, label: "40+ Years Experience", desc: "Serving Montgomery since 1983" },
    { icon: Star, label: "4.9 Star Reputation", desc: "800+ Verified 5-star reviews" },
    { icon: ShieldCheck, label: "Licensed & Insured", desc: "Complete bond coverage and safety" },
    { icon: DollarSign, label: "Financing Available", desc: "Low monthly pricing programs" },
    { icon: ThumbsUp, label: "Satisfaction Guaranteed", desc: "100% comfort service promise" },
  ];

  return (
    <div className="w-full bg-white border-y border-slate-200 py-6 px-4">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-center lg:justify-between items-center gap-6 md:gap-8">
        {trustPillars.map((pillar, i) => (
          <div key={i} className="flex items-center gap-3 text-slate-800 min-w-[200px] shrink-0">
            <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
              <pillar.icon className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold font-heading text-slate-900">{pillar.label}</div>
              <div className="text-[11px] text-slate-500">{pillar.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

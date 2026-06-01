"use client";

import React from "react";
import { 
  Users, 
  Wrench, 
  DollarSign, 
  Clock, 
  ShieldAlert, 
  Award,
  BadgePercent
} from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      title: "Family Rooted Since 1983",
      desc: "Over 40 years of continuous service under the same local ownership. We treat your house like our own.",
      icon: Award,
    },
    {
      title: "Licensed & NATE-Certified",
      desc: "Our technicians undergo background checks, drug screenings, and rigorous NATE qualifications to ensure high safety standards.",
      icon: Wrench,
    },
    {
      title: "100% Upfront Pricing",
      desc: "We present a comprehensive diagnosis and flat repair price before starting work. Absolutely no surprise billing or hidden surcharges.",
      icon: DollarSign,
    },
    {
      title: "24/7 Emergency Dispatch",
      desc: "A broken AC in mid-July is a health emergency. Our operators route local comfort trucks 24 hours a day, 7 days a week.",
      icon: Clock,
    },
    {
      title: "Flexible Financing Packages",
      desc: "Convenient Wells Fargo credit approvals and low interest payment plans to make heating or plumbing system replacements stress-free.",
      icon: BadgePercent,
    },
    {
      title: "Commercial Contracting Experts",
      desc: "Deep engineering resources to design, maintain, and overhaul commercial rooftop systems, refrigeration, and hydronics.",
      icon: Users,
    },
  ];

  return (
    <section className="py-20 px-4 bg-white relative overflow-hidden">
      {/* Decorative Grid Layer */}
      <div className="absolute top-0 right-0 h-96 w-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 h-96 w-96 bg-secondary/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto space-y-12 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
            Our Business Principles
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-primary">
            Why Montgomery Chooses Luquire
          </h2>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed">
            Since opening our doors in 1983, we have prioritized high craftsmanship, clear honesty, and absolute long-term dependability above all else.
          </p>
        </div>

        {/* Dynamic Card Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {points.map((point, index) => (
            <div 
              key={index}
              className="group relative bg-slate-50 rounded-2xl p-6 md:p-8 hover:bg-white hover:shadow-premium border border-slate-100 group-hover:border-primary/10 transition-all duration-300"
            >
              {/* Card Accent Lines */}
              <div className="absolute top-0 left-0 w-0 h-[3px] bg-accent transition-all duration-300 group-hover:w-full rounded-t-2xl" />

              <div className="space-y-4">
                
                {/* Icon wrapper */}
                <div className="h-11 w-11 rounded-xl bg-primary/5 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <point.icon className="h-5.5 w-5.5" />
                </div>

                {/* Typography */}
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 font-heading">
                    {point.title}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    {point.desc}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

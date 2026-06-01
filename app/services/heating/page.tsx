"use client";

import React from "react";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { useBooking } from "@/components/context/BookingContext";
import { Flame, Wrench, ShieldCheck, Calendar, Phone, ArrowRight, CheckCircle } from "lucide-react";

export default function Heating() {
  const { openBooking } = useBooking();

  const services = [
    { name: "Gas Furnace Repair", desc: "Expert troubleshooting of pilot lights, electronic igniters, burners, gas valves, and control boards." },
    { name: "Heat Pump Diagnostics", desc: "Reversing valve diagnostics, defrost control troubleshooting, and auxiliary strip calibrations." },
    { name: "Furnace Tune-Ups", desc: "Spring or autumn cleaning and safety checks to prevent carbon monoxide leakage." },
    { name: "High-Efficiency Installs", desc: "Factory Carrier heat pumps and heating installations with complete 10-year guarantees." },
  ];

  const criticalSigns = [
    "Furnace blowing cold air during standard cycles",
    "Yellow or flickering burner flames (instead of clean blue)",
    "Frequent system cycling (turning on and off rapidly)",
    "Metallic banging, rattling, or squealing during ignition",
    "Gas odors near your furnace or indoor closet unit",
    "Sudden, unexplained spikes in gas or electric utility bills",
  ];

  return (
    <>
      {/* Breadcrumbs Schema */}
      <SchemaMarkup 
        type="Breadcrumbs" 
        data={{
          items: [
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
            { name: "Heating & Furnace Service", url: "/services/heating" }
          ]
        }} 
      />

      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-primary-dark to-slate-950 text-white py-16 md:py-24 px-4 text-center bg-pattern">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
            Heating Solutions
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white">
            Heating & Furnace Repair in Montgomery, AL
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Ensure safety and winter comfort with licensed heating technicians, furnace calibrations, and ultra-efficient Carrier heat pumps.
          </p>
        </div>
      </div>

      {/* Main details split */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
              Warm Comfort
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-primary leading-tight">
              Honest Furnace Repair & Precision Carrier Installations
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              While Alabama is famous for its sweltering summer heat, central Alabama winter nights frequently drop below freezing. A malfunctioning furnace or heat pump is more than uncomfortable—it is a critical safety issue. Since 1983, we have helped Montgomery families stay warm and safe.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {services.map((svc, i) => (
                <div key={i} className="flex gap-3">
                  <div className="h-9 w-9 rounded-lg bg-primary/5 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Flame className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 font-heading">{svc.name}</h3>
                    <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">{svc.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4 pt-4">
              <button
                onClick={openBooking}
                className="flex items-center gap-2 rounded-xl bg-accent text-white px-6 py-3.5 font-bold shadow-accent-glow hover:bg-accent-dark active:scale-[0.98] transition-all text-sm"
              >
                <Calendar className="h-4.5 w-4.5" /> Book Heating Repair
              </button>
              <a
                href="tel:3342649666"
                className="flex items-center gap-2 rounded-xl border border-slate-200 text-slate-700 px-6 py-3.5 font-bold hover:bg-slate-50 active:scale-[0.98] transition-all text-sm"
              >
                <Phone className="h-4.5 w-4.5 text-accent" /> Call (334) 264-9666
              </a>
            </div>
          </div>

          {/* Alert Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-slate-950 text-white p-6 sm:p-8 shadow-premium border-l-4 border-accent relative overflow-hidden bg-pattern">
              <div className="space-y-6 relative z-10">
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-accent uppercase tracking-widest block">Furnace Checklist</span>
                  <h3 className="text-lg font-black font-heading text-white">6 Signs Your Furnace Needs Checkup</h3>
                </div>
                <ul className="space-y-3 font-semibold text-slate-300 text-xs sm:text-sm">
                  {criticalSigns.map((sign, index) => (
                    <li key={index} className="flex gap-2.5 items-start">
                      <CheckCircle className="h-4.5 w-4.5 text-accent shrink-0 mt-0.5" />
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                  <p className="text-[11px] text-slate-400">
                    ⚠️ Gas leaks or cracked heat exchangers can trigger carbon monoxide risks. Schedule diagnostics if you suspect furnace issues.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

    </>
  );
}

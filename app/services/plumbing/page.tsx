"use client";

import React from "react";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { useBooking } from "@/components/context/BookingContext";
import { Droplet, Wrench, ShieldCheck, Calendar, Phone, ArrowRight, CheckCircle } from "lucide-react";

export default function Plumbing() {
  const { openBooking } = useBooking();

  const services = [
    { name: "Leak Detection & Repair", desc: "Digital inspection and fast containment of copper pipes, slab leaks, wall leaks, or toilet cracks." },
    { name: "Water Heater Upgrades", desc: "Expert swap of standard gas/electric water heaters or continuous flow tankless configurations." },
    { name: "Sewer & Drain Cleaning", desc: "Hydro-jet cleanings and motorized cabling to remove grease, hair, and stubborn tree roots." },
    { name: "Fixture Replacement", desc: "Clean install of high-end sinks, faucets, garbage disposals, and low-flow smart toilets." },
  ];

  const plumbingChecklist = [
    "Dripping faucets wasting gallons of water per day",
    "Running toilets triggering high water bills",
    "Slow drainage in bathroom showers or kitchen sinks",
    "Losing hot water mid-shower or rusty warm water",
    "Sewer odors rising from floor drains",
    "Low water pressure across faucets",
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
            { name: "Plumbing Services", url: "/services/plumbing" }
          ]
        }} 
      />

      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-primary-dark to-slate-950 text-white py-16 md:py-24 px-4 text-center bg-pattern">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
            Plumbing Care
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white">
            Professional Plumbing Services in Montgomery, AL
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Licensed plumbers, upfront pricing, fast clog clearance, and high-efficiency tankless water heaters.
          </p>
        </div>
      </div>

      {/* Main details split */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
              Licensed Plumbers
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-primary leading-tight">
              Montgomery's Dependable Residential Plumbing Solutions
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              At Air Conditioning by Luquire, our comfort experts do more than just heating and cooling. We are fully licensed, bonded, and insured master plumbers. From fixing a persistent toilet leak to installing state-of-the-art tankless water heaters, we execute every plumbing project cleanly and honestly.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {services.map((svc, i) => (
                <div key={i} className="flex gap-3">
                  <div className="h-9 w-9 rounded-lg bg-primary/5 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Droplet className="h-4.5 w-4.5" />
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
                <Calendar className="h-4.5 w-4.5" /> Book Plumbing Route
              </button>
              <a
                href="tel:3342649666"
                className="flex items-center gap-2 rounded-xl border border-slate-200 text-slate-700 px-6 py-3.5 font-bold hover:bg-slate-50 active:scale-[0.98] transition-all text-sm"
              >
                <Phone className="h-4.5 w-4.5 text-accent" /> Call (334) 264-9666
              </a>
            </div>
          </div>

          {/* Checklist Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-slate-950 text-white p-6 sm:p-8 shadow-premium border-l-4 border-accent relative overflow-hidden bg-pattern">
              <div className="space-y-6 relative z-10">
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-accent uppercase tracking-widest block">Utility Check</span>
                  <h3 className="text-lg font-black font-heading text-white">Common Plumbing Alerts</h3>
                </div>
                <ul className="space-y-3 font-semibold text-slate-300 text-xs sm:text-sm">
                  {plumbingChecklist.map((item, index) => (
                    <li key={index} className="flex gap-2.5 items-start">
                      <CheckCircle className="h-4.5 w-4.5 text-accent shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                  <p className="text-[11px] text-slate-400">
                    💧 Master Plumbing License AL Plb #29482. Upfront pricing before starting any repair.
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

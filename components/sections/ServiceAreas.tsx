"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Calendar, ArrowRight } from "lucide-react";

export default function ServiceAreas() {
  const areas = [
    { name: "Montgomery", desc: "Main central office and 24/7 dispatcher scheduling.", status: "Fast Dispatch" },
    { name: "Prattville", desc: "Dedicated daily routes ensuring same-day repairs.", status: "Within 1 Hour" },
    { name: "Pike Road", desc: "Elite Carrier installations and zoning calibration.", status: "Preferred Service" },
    { name: "Wetumpka", desc: "Emergency furnace repairs and plumbing solutions.", status: "Rapid Route" },
    { name: "Millbrook", desc: "AC diagnostics, cleanings, and water heater swaps.", status: "Same-Day Fix" },
    { name: "Auburn", desc: "Residential systems zoning and student residential services.", status: "Weekly Routes" },
    { name: "Tuskegee", desc: "Local heat pump system tune-ups and pipe repairs.", status: "Fast Dispatch" },
    { name: "Tallassee", desc: "Heating maintenance agreements and drain cleanings.", status: "Within 2 Hours" },
  ];

  return (
    <section className="py-20 px-4 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Title details */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
            Local Coverage Map
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-primary">
            Serving Montgomery & The River Region
          </h2>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed">
            Our fully equipped service vans route daily throughout central Alabama. Get fast, reliable residential and commercial technicians at your door in minutes.
          </p>
        </div>

        {/* Communities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {areas.map((area) => (
            <div 
              key={area.name}
              className="bg-white rounded-2xl p-6 shadow-premium border border-slate-100 hover:border-primary/15 hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                
                {/* Header info */}
                <div className="flex justify-between items-center">
                  <div className="h-9 w-9 rounded-xl bg-primary/5 text-primary flex items-center justify-center">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <span className="text-[9px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-100 uppercase tracking-widest">
                    {area.status}
                  </span>
                </div>

                {/* Typography */}
                <div className="space-y-1">
                  <h3 className="text-base font-bold text-slate-900 font-heading">
                    {area.name}, AL
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {area.desc}
                  </p>
                </div>

              </div>

              {/* Action route */}
              <div className="pt-4 border-t border-slate-50 mt-4 flex items-center justify-between text-xs font-semibold text-slate-400">
                <span>River Region</span>
                <Link 
                  href="/contact"
                  className="flex items-center gap-0.5 text-primary hover:text-accent font-bold transition-colors group"
                >
                  <span>Book Route</span>
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>

            </div>
          ))}
        </div>

        {/* Local SEO Text Box */}
        <div className="bg-slate-100 rounded-2xl p-5 border border-slate-200 text-center max-w-2xl mx-auto">
          <p className="text-xs text-slate-600 leading-relaxed font-semibold">
            📍 Don't see your community listed above? If you are located in the greater River Region area, our radio-dispatched trucks can still reach you! Call <a href="tel:3342649666" className="text-primary hover:underline font-bold">(334) 264-9666</a> to verify routing schedules for your location.
          </p>
        </div>

      </div>
    </section>
  );
}

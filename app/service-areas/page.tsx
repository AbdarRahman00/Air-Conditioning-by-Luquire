"use client";

import React from "react";
import Link from "next/link";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { useBooking } from "@/components/context/BookingContext";
import { MapPin, Phone, Calendar, ArrowRight, ShieldCheck } from "lucide-react";

export default function ServiceAreas() {
  const { openBooking } = useBooking();

  const locations = [
    { name: "Montgomery", phone: "(334) 264-9666", desc: "Central headquarters, emergency dispatch center, and commercial project managers.", zip: "36117" },
    { name: "Prattville", phone: "(334) 264-9666", desc: "Daily maintenance routes, AC repairs, furnace safety tune-ups, and plumbing checkups.", zip: "36067" },
    { name: "Pike Road", phone: "(334) 264-9666", desc: "High-efficiency Carrier HVAC upgrades, ductless mini-splits, and zoning balances.", zip: "36064" },
    { name: "Wetumpka", phone: "(334) 264-9666", desc: "Residential emergency HVAC support, heat pump repairs, drain clearing, and leaks.", zip: "36092" },
    { name: "Millbrook", phone: "(334) 264-9666", desc: "Comfort Club maintenance callouts, compressor swaps, water heaters, and fixture repairs.", zip: "36054" },
  ];

  return (
    <>
      {/* Breadcrumbs Schema */}
      <SchemaMarkup 
        type="Breadcrumbs" 
        data={{
          items: [
            { name: "Home", url: "/" },
            { name: "Service Areas", url: "/service-areas" }
          ]
        }} 
      />

      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-primary-dark to-slate-950 text-white py-16 md:py-24 px-4 text-center bg-pattern">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
            Our Territory
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white">
            HVAC & Plumbing Service Areas in Central Alabama
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Our radio-dispatched service vans cover Montgomery, Prattville, Pike Road, Wetumpka, Millbrook, and the River Region daily.
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
              River Region Coverage
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-primary">
              Select Your Local Service Hub
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              We ensure fast dispatch windows and upfront flat-rate pricing regardless of which community you live in. Select your area below to book standard comfort repairs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {locations.map((loc) => (
              <div 
                key={loc.name}
                className="bg-white rounded-3xl p-6 md:p-8 shadow-premium border border-slate-100/50 hover:border-primary/10 hover:shadow-premium-hover transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="h-10 w-10 rounded-xl bg-primary/5 text-primary flex items-center justify-center">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      AL Zip {loc.zip}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-slate-900 font-heading">
                      {loc.name}, AL
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {loc.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-50 mt-5 flex flex-col sm:flex-row gap-3">
                  <a
                    href={`tel:3342649666`}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 text-slate-700 py-2.5 font-bold hover:bg-slate-50 transition-all text-xs"
                  >
                    <Phone className="h-3.5 w-3.5 text-accent" /> Call Dispatch
                  </a>
                  <button
                    onClick={openBooking}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-primary text-white py-2.5 font-bold hover:bg-primary-dark transition-all text-xs"
                  >
                    <Calendar className="h-3.5 w-3.5" /> Book Service
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Trust Quote */}
      <section className="py-16 bg-slate-950 text-white relative overflow-hidden bg-pattern border-t-4 border-accent">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-xl sm:text-2xl font-black font-heading">
            24/7 Comfort Service in Montgomery Since 1983
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Our comfort technicians are fully certified and ready to repair central cooling, heating systems, heat pumps, furnaces, and drain piping, backed by our complete satisfaction guarantee.
          </p>
          <div className="inline-flex items-center gap-1.5 text-xs text-slate-400 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
            🛡️ Authorized Carrier mechanical experts serving Montgomery and Prattville.
          </div>
        </div>
      </section>
    </>
  );
}

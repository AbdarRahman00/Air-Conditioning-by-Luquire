"use client";

import React from "react";
import { useBooking } from "@/components/context/BookingContext";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { Award, Clock, Heart, ShieldCheck, Users, Calendar, Phone, ArrowRight } from "lucide-react";

export default function About() {
  const { openBooking } = useBooking();

  const values = [
    { icon: Heart, label: "Family Focused", desc: "We are locally family-owned and operate on high personal integrity." },
    { icon: ShieldCheck, label: "Strict Safety Benchmarks", desc: "All employees undergo drug screenings and background checks." },
    { icon: Award, label: "Carrier Approved Experts", desc: "Factory-authorized dealer specializing in high-efficiency engineering." },
    { icon: Clock, label: "Always On Time", desc: "No multi-hour waiting windows. We route technicians at exact times." },
  ];

  const milestones = [
    { year: "1983", title: "Luquire Founded", desc: "Opened doors in Montgomery with one truck and a commitment to honest pricing." },
    { year: "1995", title: "Service Fleet Expansion", desc: "Acquired new diagnostic trucks to cover Prattville, Wetumpka, and Millbrook." },
    { year: "2010", title: "Carrier Factory Authorized Status", desc: "Certified as a premier regional dealer for elite Carrier equipment." },
    { year: "Present", title: "Montgomery's Comfort Leader", desc: "Over 800+ 5-star Google ratings and a full suite of HVAC & plumbing solutions." },
  ];

  return (
    <>
      {/* Breadcrumbs Schema */}
      <SchemaMarkup 
        type="Breadcrumbs" 
        data={{
          items: [
            { name: "Home", url: "/" },
            { name: "About Us", url: "/about" }
          ]
        }} 
      />

      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-primary-dark to-slate-950 text-white py-16 md:py-24 px-4 text-center bg-pattern">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
            Our Legacy
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white">
            Montgomery's Comfort Crew Since 1983
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            For over four decades, Air Conditioning by Luquire has stood for honest diagnostics, fast response times, and premium residential and commercial HVAC and plumbing.
          </p>
        </div>
      </div>

      {/* History and Story split */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
              Our Journey
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-primary leading-tight">
              A Trusted Family Legacy of Heating, Cooling & Plumbing Excellence
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              When we started in 1983, we had a simple mission: treat every customer like family. In an industry where people often worry about pushy sales scripts and hidden diagnostic fees, we wanted to build a company Montgomery residents could trust implicitly.
            </p>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Today, our fleet of service vans routes throughout Montgomery, Prattville, Pike Road, Wetumpka, and the entire River Region daily. While heating and cooling technologies have changed, our commitment to clean, high-craftsmanship service has never wavered.
            </p>

            <div className="flex gap-4 pt-2">
              <button
                onClick={openBooking}
                className="flex items-center gap-2 rounded-xl bg-accent text-white px-6 py-3.5 font-bold shadow-accent-glow hover:bg-accent-dark active:scale-[0.98] transition-all"
              >
                <Calendar className="h-4.5 w-4.5" /> Book Service Now
              </button>
              <a
                href="tel:3342649666"
                className="flex items-center gap-2 rounded-xl border border-slate-200 text-slate-700 px-6 py-3.5 font-bold hover:bg-slate-50 active:scale-[0.98] transition-all text-sm"
              >
                <Phone className="h-4.5 w-4.5 text-accent" /> Call (334) 264-9666
              </a>
            </div>
          </div>

          {/* Core Values grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <div key={i} className="bg-slate-50 rounded-2xl p-6 border border-slate-100/50 shadow-premium">
                <div className="h-10 w-10 rounded-xl bg-primary/5 text-primary flex items-center justify-center mb-4">
                  <v.icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 font-heading">
                  {v.label}
                </h3>
                <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Historical Milestones timeline */}
      <section className="py-20 px-4 bg-slate-50 relative overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
              Timeline Progress
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-primary">
              Our Milestones & Growth
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Take a look back at how we have grown alongside the central Alabama communities we serve.
            </p>
          </div>

          <div className="space-y-8 relative before:absolute before:top-0 before:bottom-0 before:left-4 sm:before:left-1/2 before:w-0.5 before:bg-slate-200">
            {milestones.map((m, idx) => (
              <div key={idx} className={`relative flex flex-col sm:flex-row gap-4 sm:gap-8 items-start ${idx % 2 === 0 ? "sm:flex-row-reverse" : ""}`}>
                
                {/* Center marker */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 h-4.5 w-4.5 rounded-full bg-accent border-4 border-white shadow-md z-10" />

                {/* Card Container */}
                <div className="w-full sm:w-[calc(50%-2rem)] bg-white rounded-2xl p-6 shadow-premium border border-slate-100/50 pl-10 sm:pl-6">
                  <span className="text-xs font-black text-accent font-heading block mb-1">
                    {m.year}
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 font-heading">
                    {m.title}
                  </h4>
                  <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">
                    {m.desc}
                  </p>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-16 bg-slate-950 text-white relative overflow-hidden bg-pattern border-t-4 border-accent">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black font-heading">
            Our 100% Comfort Service Promise
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            If you are not completely satisfied with the repair quality or performance of our technician, we will do whatever it takes to correct the issue—absolutely free of charge. Your comfort is our family guarantee.
          </p>
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-400 bg-white/5 border border-white/10 px-4 py-2 rounded-xl">
            🛡️ Licensed Master HVAC Lic #84729 | Master Plb Lic #29482
          </div>
        </div>
      </section>
    </>
  );
}

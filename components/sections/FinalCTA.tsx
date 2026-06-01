"use client";

import React from "react";
import { useBooking } from "../context/BookingContext";
import { Phone, Calendar, ShieldCheck, Award } from "lucide-react";

export default function FinalCTA() {
  const { openBooking } = useBooking();

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-slate-900 via-primary-dark to-slate-950 text-white relative overflow-hidden bg-pattern">
      {/* Glow elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[350px] rounded-full bg-accent/5 blur-[120px] -z-10" />

      <div className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
        
        {/* Shield Icon */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 text-accent border border-accent/20">
          <ShieldCheck className="h-7 w-7" />
        </div>

        {/* Text Area */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
            Get Started Now
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white leading-tight">
            Schedule Your Service Today
          </h2>
          <p className="text-slate-300 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Experience honest flat-rate pricing, certified Carrier technical expertise, and complete peace of mind. Let Montgomery&rsquo;s trusted HVAC and plumbing team restore your comfort today!
          </p>
        </div>

        {/* Dual Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={openBooking}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-xl bg-accent text-white px-8 py-4 font-extrabold text-base shadow-accent-glow hover:bg-accent-dark active:scale-[0.98] transition-all"
          >
            <Calendar className="h-5 w-5" /> Request Appointment
          </button>
          
          <a
            href="tel:3342649666"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-xl bg-white/10 text-white border border-white/20 px-8 py-4 font-extrabold text-base hover:bg-white/20 active:scale-[0.98] transition-all"
          >
            <Phone className="h-5 w-5 text-accent" /> Call Now: (334) 264-9666
          </a>
        </div>

        {/* Credibility Footnote */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs text-slate-400 font-semibold">
          <span className="flex items-center gap-1.5">
            <Award className="h-4.5 w-4.5 text-accent" /> Serving Central Alabama Since 1983
          </span>
          <span className="hidden sm:inline">|</span>
          <span className="flex items-center gap-1.5 text-success-light">
            <ShieldCheck className="h-4.5 w-4.5 text-success" /> 100% Satisfaction Guarantee
          </span>
        </div>

      </div>
    </section>
  );
}

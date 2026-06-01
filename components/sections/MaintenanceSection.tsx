"use client";

import React from "react";
import { useBooking } from "../context/BookingContext";
import { 
  ShieldCheck, 
  Sparkles, 
  AlertCircle, 
  Wrench, 
  Flame, 
  Wind,
  Heart,
  TrendingDown,
  Check
} from "lucide-react";

export default function MaintenanceSection() {
  const { openBooking } = useBooking();

  const benefits = [
    { title: "Priority Call Dispatch", desc: "Comfort Club members jump to the very front of the line during severe summer heatwaves." },
    { title: "15% Repair Discounts", desc: "Save 15% immediately on all parts, filters, diagnostic callouts, and repair labors." },
    { title: "Bi-Annual Cleanings", desc: "Includes two comprehensive checks: a Spring AC tune-up and a Fall heating checkup." },
    { title: "Zero Diagnostic Fees", desc: "No diagnostic charges during regular scheduled tune-up operations." },
    { title: "Lower Monthly Bills", desc: "A clean system consumes up to 15% less power, lowering your electric bills." },
    { title: "Extended HVAC Life", desc: "Routine lubrication and calibration reduces compressor strain, extending system life by years." },
  ];

  return (
    <section className="py-20 px-4 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header split details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-b border-slate-100 pb-10">
          <div className="lg:col-span-8 space-y-3 text-center lg:text-left">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
              Luquire Comfort Club
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-primary leading-tight">
              Residential Service & Maintenance Agreements
            </h2>
            <p className="text-slate-500 text-sm md:text-base max-w-3xl leading-relaxed">
              Don't wait for your cooling or heating system to break down in peak summer or winter. Our preventive maintenance plans keep your HVAC equipment running efficiently, lower your energy expenses, and extend system lifespan.
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <button
              onClick={openBooking}
              className="flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-light text-white py-3.5 px-7 font-bold shadow-md active:scale-[0.98] transition-all"
            >
              Sign Up For Comfort Club
            </button>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex gap-4">
              <div className="h-10 w-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                <Check className="h-5 w-5 stroke-[3px]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900 font-heading">
                  {benefit.title}
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic value offer card */}
        <div className="rounded-3xl bg-slate-950 p-6 md:p-8 text-white relative overflow-hidden bg-pattern border-l-4 border-accent">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <div className="text-[10px] text-accent font-bold uppercase tracking-widest">Special Pre-Season Promotion</div>
              <h4 className="text-xl md:text-2xl font-black font-heading text-white">
                Spring AC Cleaning & Tune-Up Only $99!
              </h4>
              <p className="text-slate-400 text-xs sm:text-sm max-w-xl">
                Get your air conditioner professionally calibrated, lubricated, and checked before summer heatwaves strike. Schedule your standalone $99 tune-up today.
              </p>
            </div>
            <button
              onClick={openBooking}
              className="rounded-xl bg-accent text-white px-6 py-3 font-extrabold shadow-accent-glow hover:bg-accent-dark active:scale-[0.98] transition-all shrink-0 text-sm"
            >
              Claim $99 AC Tune-Up
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}

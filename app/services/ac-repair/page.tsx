"use client";

import React from "react";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { useBooking } from "@/components/context/BookingContext";
import { Wind, Wrench, ShieldCheck, Calendar, Phone, ArrowRight, CheckCircle, HelpCircle } from "lucide-react";

export default function ACRepair() {
  const { openBooking } = useBooking();

  const services = [
    { name: "AC Diagnostic & Repairs", desc: "Fast tracking of electrical shorts, dead capacitors, blown blowers, or frozen evaporators." },
    { name: "Carrier Central Air Upgrades", desc: "Precision custom engineering of high-efficiency Carrier SEER cooling systems." },
    { name: "Refrigerant Leak Tracking", desc: "Electronic scanning of copper coolant lines, joint welding, and eco-compliant recharging." },
    { name: "Ductless Mini Splits", desc: "Zoned direct heating and cooling ideal for home additions and specific sunrooms." },
    { name: "Precision Condenser Cleanings", desc: "Removal of brush, grass, and dust buildup from outer condenser fins." },
    { name: "Indoor Air Quality Filters", desc: "Mounting UV sanitizers and whole-home MERV 13 media filter tracks." },
  ];

  const criticalSigns = [
    "AC blows warm or barely cool air",
    "Strange screeching, rattling, or thumping noises",
    "Weak airflow coming out of ceiling vents",
    "Musty or metallic smells during compressor cycle",
    "Thermostat screen blank or losing connection",
    "Water leaking under indoor furnace coils",
  ];

  return (
    <>
      {/* Dynamic SEO Breadcrumbs Schema */}
      <SchemaMarkup 
        type="Breadcrumbs" 
        data={{
          items: [
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
            { name: "AC Repair & Installation", url: "/services/ac-repair" }
          ]
        }} 
      />

      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-primary-dark to-slate-950 text-white py-16 md:py-24 px-4 text-center bg-pattern">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
            Cooling Excellence
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white">
            Air Conditioning Repair & Installation in Montgomery, AL
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Beat the Alabama summer heat with fast, honest diagnostics, upfront flat-rate pricing, and high-efficiency Carrier central air systems.
          </p>
        </div>
      </div>

      {/* Intro and List Split */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
              Cooling Solutions
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-primary leading-tight">
              Montgomery's Premier AC Repair & Installation Specialists
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              When the central Alabama summer temperatures hit the mid-90s, a broken air conditioner is more than an inconvenience—it's a home comfort crisis. Since 1983, Air Conditioning by Luquire has routed fully loaded service trucks daily, ensuring fast diagnostic solutions and reliable repairs.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {services.map((svc, i) => (
                <div key={i} className="flex gap-3">
                  <div className="h-9 w-9 rounded-lg bg-primary/5 text-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Wind className="h-4.5 w-4.5" />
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
                <Calendar className="h-4.5 w-4.5" /> Book Same-Day Repair
              </button>
              <a
                href="tel:3342649666"
                className="flex items-center gap-2 rounded-xl border border-slate-200 text-slate-700 px-6 py-3.5 font-bold hover:bg-slate-50 active:scale-[0.98] transition-all text-sm"
              >
                <Phone className="h-4.5 w-4.5 text-accent" /> Call (334) 264-9666
              </a>
            </div>
          </div>

          {/* Critical Signs Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-slate-950 text-white p-6 sm:p-8 shadow-premium border-l-4 border-accent relative overflow-hidden bg-pattern">
              <div className="space-y-6 relative z-10">
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-accent uppercase tracking-widest block">Home Comfort Checklist</span>
                  <h3 className="text-lg font-black font-heading text-white">6 Signs Your AC Needs Repair</h3>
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
                    If you observe two or more of these signals, call our dispatch line to prevent severe compressor burnouts.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Promos */}
      <section className="py-12 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <div className="text-[10px] text-accent font-bold uppercase tracking-widest">Montgomery Comfort Special</div>
          <h3 className="text-xl md:text-2xl font-black font-heading text-primary">
            Get $25 Off Any Residential Air Conditioning Repair!
          </h3>
          <p className="text-slate-500 text-xs sm:text-sm max-w-xl mx-auto">
            First time booking cooling repairs with us? Mention this special offer to your technician to immediately save $25 on your final invoice.
          </p>
          <button
            onClick={openBooking}
            className="rounded-xl bg-accent text-white px-6 py-3 font-extrabold shadow-accent-glow hover:bg-accent-dark active:scale-[0.98] transition-all text-xs"
          >
            Claim $25 Discount
          </button>
        </div>
      </section>
    </>
  );
}

"use client";

import React from "react";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { useBooking } from "@/components/context/BookingContext";
import { CreditCard, ShieldCheck, CheckCircle2, ChevronRight, Phone, Calendar } from "lucide-react";

export default function Financing() {
  const { openBooking } = useBooking();

  const benefits = [
    "No down payment required on standard qualified plans",
    "Special promotional 0% APR cooling and heating replacement options",
    "Wells Fargo secure credit review system integration",
    "Low monthly commitments starting at just $89/month",
    "Protects your personal bank savings and credit card reserves",
    "Simple paperless online enrollment with instant answers",
  ];

  return (
    <>
      {/* Breadcrumbs Schema */}
      <SchemaMarkup 
        type="Breadcrumbs" 
        data={{
          items: [
            { name: "Home", url: "/" },
            { name: "Financing Plans", url: "/financing" }
          ]
        }} 
      />

      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-primary-dark to-slate-950 text-white py-16 md:py-24 px-4 text-center bg-pattern">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
            Buying Power
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white">
            Flexible HVAC & Plumbing Financing Solutions
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Upgrade your home&rsquo;s heating, cooling, or plumbing comfort today with manageable monthly options, credit partnerships, and fast paperless approvals.
          </p>
        </div>
      </div>

      {/* Main details split */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
              Credit Options
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-primary leading-tight">
              Wells Fargo Carrier Special Financing Program
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Purchasing a new central air conditioning system, furnace, or major plumbing installation is a major home investment. We have partnered with top-tier lenders like Wells Fargo to ensure you can upgrade your family&rsquo;s home comfort without drawing down your cash reserves or relying on high-interest standard credit cards.
            </p>

            <ul className="space-y-3 font-semibold text-slate-700 text-xs sm:text-sm">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex gap-2.5 items-start">
                  <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="flex gap-4 pt-2">
              <button
                onClick={openBooking}
                className="flex items-center gap-2 rounded-xl bg-accent text-white px-6 py-3.5 font-bold shadow-accent-glow hover:bg-accent-dark active:scale-[0.98] transition-all text-sm"
              >
                <Calendar className="h-4.5 w-4.5" /> Apply & Check Eligibility
              </button>
              <a
                href="tel:3342649666"
                className="flex items-center gap-2 rounded-xl border border-slate-200 text-slate-700 px-6 py-3.5 font-bold hover:bg-slate-50 active:scale-[0.98] transition-all text-sm"
              >
                <Phone className="h-4.5 w-4.5 text-accent" /> Call (334) 264-9666
              </a>
            </div>
          </div>

          {/* Graphical Calculator Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-slate-950 text-white p-6 sm:p-8 md:p-10 shadow-premium border-l-4 border-accent relative overflow-hidden bg-pattern">
              <div className="space-y-6 relative z-10">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center text-white">
                    <CreditCard className="h-5.5 w-5.5 text-accent-light" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Upgrade Tier</div>
                    <div className="text-base font-bold font-heading">Carrier Comfort Complete</div>
                  </div>
                </div>

                <div className="py-6 border-y border-white/10 text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                    Monthly Payments Starting At
                  </span>
                  <div className="flex items-baseline justify-center font-heading">
                    <span className="text-5xl font-black text-white">$89</span>
                    <span className="text-lg font-bold text-slate-400">/month</span>
                  </div>
                  <span className="text-[11px] text-slate-500 block mt-2">
                    * Available for qualified buyers on central Carrier HVAC system installations.
                  </span>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center text-xs text-slate-400 font-semibold space-y-1">
                  <div>🔐 Safe & Secure Encryption</div>
                  <div>Applications have no impact on basic safety score checks.</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { useBooking } from "../context/BookingContext";
import { ShieldCheck, Award, CreditCard, ChevronRight, CheckCircle } from "lucide-react";

export default function FinancingSection() {
  const { openBooking } = useBooking();

  const benefits = [
    "Promotional 0% APR financing options available",
    "Wells Fargo credit program partnerships",
    "Fast online applications with instant decisions",
    "Comfort upgrades starting as low as $89/month",
    "Keep emergency savings reserves untouched",
  ];

  return (
    <section className="py-20 px-4 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Heading and Checklist */}
        <div className="lg:col-span-7 space-y-6 md:space-y-8">
          
          <div className="space-y-3 text-center lg:text-left">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
              Smart Purchasing Power
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-primary leading-tight">
              Flexible HVAC & Plumbing Financing Plans
            </h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed">
              Replacing a heating or cooling system shouldn&rsquo;t deplete your household savings. We partner with elite lenders like Wells Fargo to provide promotional interest programs, low monthly commitments, and streamlined credit answers.
            </p>
          </div>

          {/* Checklist */}
          <ul className="space-y-3 font-semibold text-slate-700 max-w-lg mx-auto lg:mx-0">
            {benefits.map((benefit, idx) => (
              <li key={idx} className="flex gap-2.5 items-start text-xs sm:text-sm">
                <CheckCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button
              onClick={openBooking}
              className="flex items-center justify-center gap-2.5 rounded-xl bg-accent text-white px-7 py-3.5 font-bold shadow-accent-glow hover:bg-accent-dark active:scale-[0.98] transition-all"
            >
              Check Eligibility Now
            </button>
            <Link
              href="/financing"
              className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 px-7 py-3.5 font-bold hover:bg-slate-50 active:scale-[0.98] transition-all text-sm"
            >
              <span>Learn About Options</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

        </div>

        {/* Right Column: Visual Value Block */}
        <div className="lg:col-span-5 relative">
          <div className="rounded-3xl bg-primary text-white p-6 sm:p-8 md:p-10 shadow-premium relative overflow-hidden bg-pattern">
            
            {/* Visual background lines */}
            <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-white/5 blur-2xl" />

            <div className="space-y-6 relative z-10">
              
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center text-white">
                  <CreditCard className="h-5.5 w-5.5 text-accent-light" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-300 font-bold uppercase tracking-wider">Example Comfort Plan</div>
                  <div className="text-base font-bold font-heading">Carrier Premium AC Install</div>
                </div>
              </div>

              {/* Price Circle */}
              <div className="py-6 border-y border-white/10 text-center">
                <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest block mb-1">
                  Starting At Just
                </span>
                <div className="flex items-baseline justify-center font-heading">
                  <span className="text-5xl font-black text-white">$89</span>
                  <span className="text-lg font-bold text-slate-300">/month</span>
                </div>
                <span className="text-xs text-slate-300 block mt-2">
                  * With approved credit. 0% APR promotional cycles available.
                </span>
              </div>

              {/* Partnership Creds */}
              <div className="flex justify-between items-center text-[10px] sm:text-xs font-semibold text-slate-300">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="h-4.5 w-4.5 text-success-light" /> Carrier Approved Partner
                </span>
                <span className="flex items-center gap-1.5">
                  <Award className="h-4.5 w-4.5 text-accent-light" /> Local Montgomery Team
                </span>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

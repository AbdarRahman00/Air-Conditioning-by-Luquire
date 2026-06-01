"use client";

import React from "react";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { useBooking } from "@/components/context/BookingContext";
import { Star, MessageSquare, ShieldCheck, Calendar, Phone, Award } from "lucide-react";

export default function Reviews() {
  const { openBooking } = useBooking();

  const reviews = [
    {
      name: "Sarah M.",
      city: "Pike Road, AL",
      date: "May 2026",
      text: "Air Conditioning by Luquire is absolutely the most honest company in Montgomery. They diagnosed my heat pump compressor issues and solved a loose connection in 10 minutes instead of trying to sell me a whole new system like others did. Honesty at its best!",
    },
    {
      name: "Arthur Jenkins",
      city: "Montgomery, AL",
      date: "April 2026",
      text: "Highly recommended team! They installed a brand new Carrier high-efficiency AC system in my house. The team arrived exactly at 7:30 AM, worked cleanly, and left my backyard completely spotless. My energy bills dropped by $80 in the very first month!",
    },
    {
      name: "Marianne S.",
      city: "Prattville, AL",
      date: "March 2026",
      text: "Excellent response speed! Our cooling unit stopped working at 9 PM on a sweltering Tuesday. Their dispatcher was polite, sent a tech out immediately, and our system was blowing ice-cold air by midnight. Thank you, Luquire!",
    },
    {
      name: "David K.",
      city: "Wetumpka, AL",
      date: "February 2026",
      text: "Superb plumbing services. We had a slab leak under our kitchen floor. The plumbers detected the exact pipe break with zero structural damage, rerouted the lines, and charge a flat rate that was extremely fair.",
    },
    {
      name: "Marcus Thompson",
      city: "Millbrook, AL",
      date: "January 2026",
      text: "The Comfort Club agreement is totally worth it. They tune up my AC in spring and furnace in autumn. Since enrolling, our old heating systems haven't had a single failure and run like new.",
    },
  ];

  return (
    <>
      {/* Breadcrumbs Schema */}
      <SchemaMarkup 
        type="Breadcrumbs" 
        data={{
          items: [
            { name: "Home", url: "/" },
            { name: "Reviews & Testimonials", url: "/reviews" }
          ]
        }} 
      />

      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-primary-dark to-slate-950 text-white py-16 md:py-24 px-4 text-center bg-pattern">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
            Local Reputation
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white">
            Customer Reviews & Ratings for Luquire
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            See what our central Alabama neighbors are saying about our heating, cooling, plumbing, and honest services.
          </p>
        </div>
      </div>

      {/* Ratings summary and grid */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Aggregate Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-premium border border-slate-100 max-w-3xl mx-auto text-center space-y-6">
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <div className="space-y-1">
                <div className="text-5xl font-black text-primary font-heading">4.9</div>
                <div className="flex gap-1 justify-center text-yellow-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-5.5 w-5.5 fill-current" />)}
                </div>
                <span className="text-xs text-slate-500 font-bold block mt-1">Average Google Star Rating</span>
              </div>
              <div className="hidden sm:block h-16 w-0.5 bg-slate-200" />
              <div className="space-y-1 text-center sm:text-left">
                <h3 className="text-lg font-black font-heading text-slate-900">800+ Verified 5-Star Reviews</h3>
                <p className="text-slate-500 text-xs leading-relaxed max-w-sm">
                  We are incredibly proud to hold one of the highest HVAC and plumbing reputations in the Montgomery area, established through continuous honest service since 1983.
                </p>
              </div>
            </div>
            
            <div className="pt-5 border-t border-slate-150 flex flex-wrap gap-4 justify-center text-xs font-semibold text-slate-500">
              <span className="flex items-center gap-1.5"><ShieldCheck className="h-4.5 w-4.5 text-primary" /> 100% Verified Ratings</span>
              <span>|</span>
              <span className="flex items-center gap-1.5"><Award className="h-4.5 w-4.5 text-primary" /> Google maps certified</span>
            </div>
          </div>

          {/* List of reviews */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto pt-6">
            {reviews.map((rev, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-premium border border-slate-100 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5 text-yellow-400">
                      {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{rev.date}</span>
                  </div>
                  <p className="text-slate-600 text-xs sm:text-sm italic leading-relaxed">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-50 mt-4 flex items-center justify-between text-xs font-semibold">
                  <div>
                    <span className="text-primary font-bold">{rev.name}</span>
                    <span className="text-slate-400 ml-1.5">{rev.city}</span>
                  </div>
                  <span className="inline-flex items-center gap-0.5 text-[9px] text-success-light uppercase tracking-wider bg-success/5 border border-success/15 px-2.5 py-0.5 rounded-full">
                    Verified
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Booking prompt */}
      <section className="py-16 bg-gradient-to-br from-slate-900 to-slate-950 text-white relative overflow-hidden bg-pattern border-t-4 border-accent">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-xl sm:text-2xl font-black font-heading">
            Experience the Luquire Comfort Standard
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Ready for honest diagnostic assessments and fast repairs? Give us a call or book your dispatch appointment online in under 15 minutes!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <button
              onClick={openBooking}
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-accent text-white px-7 py-3.5 font-bold shadow-accent-glow hover:bg-accent-dark active:scale-[0.98] transition-all"
            >
              <Calendar className="h-4 w-4" /> Book Appointment
            </button>
            <a
              href="tel:3342649666"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-white/10 text-white border border-white/20 px-7 py-3.5 font-bold hover:bg-white/20 active:scale-[0.98] transition-all text-sm"
            >
              <Phone className="h-4.5 w-4.5 text-accent" /> Call (334) 264-9666
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

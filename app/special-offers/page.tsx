"use client";

import React from "react";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { useBooking } from "@/components/context/BookingContext";
import { BadgePercent, ShieldCheck, Printer, Calendar, Phone, ArrowRight } from "lucide-react";

export default function SpecialOffers() {
  const { openBooking } = useBooking();

  const coupons = [
    {
      title: "$25 OFF Any Repair Service",
      desc: "Save $25 immediately on your first AC, heating, or plumbing repair service invoice.",
      terms: "First-time residential customers only. Must mention coupon at diagnostic visit.",
      code: "LUQ25OFF",
      primary: true,
    },
    {
      title: "$99 Precision AC Tune-Up",
      desc: "Ensure your cooling system runs at top efficiency all summer. Complete 21-point tune-up and calibration.",
      terms: "Valid for single residential systems. Pre-season calendar booking required.",
      code: "LUQ99COOL",
      primary: false,
    },
    {
      title: "FREE Second Opinion",
      desc: "Has another contractor told you that you need a completely new HVAC compressor or plumbing sewer line replacement? We will diagnose it for free.",
      terms: "Must present competing quote written in the last 30 days.",
      code: "LUQFREE2ND",
      primary: false,
    },
    {
      title: "$50 OFF Water Heater Replacement",
      desc: "Upgrade to a high-efficiency gas/electric water heater or continuous tankless model and take $50 off.",
      terms: "Valid on complete replacement and installations under master plumbing codes.",
      code: "LUQ50PLB",
      primary: false,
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
            { name: "Special Offers", url: "/special-offers" }
          ]
        }} 
      />

      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-primary-dark to-slate-950 text-white py-16 md:py-24 px-4 text-center bg-pattern">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
            Comfort Coupons
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white">
            Special HVAC & Plumbing Offers & Coupons
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Save on seasonal central air checkups, water heaters, diagnostic calls, and system replacements with active local Montgomery discounts.
          </p>
        </div>
      </div>

      {/* Coupons grid */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
              Seasonal Discounts
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-primary">
              Print or Claim Digital HVAC Coupons
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              To apply any of the discounts listed below, simply present the digital coupon or code to your comfort technician during their dispatch visit.
            </p>
          </div>

          {/* Grid list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {coupons.map((coupon, idx) => (
              <div 
                key={idx}
                className={`bg-white rounded-3xl p-6 sm:p-8 border-2 ${
                  coupon.primary ? "border-accent shadow-lg" : "border-dashed border-slate-200 shadow-premium"
                } flex flex-col justify-between relative overflow-hidden`}
              >
                
                {/* Visual dotted border side */}
                <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-b from-primary to-accent" />

                <div className="space-y-4 pl-4">
                  <div className="flex justify-between items-start">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${
                      coupon.primary ? "bg-accent/15 text-accent" : "bg-primary/10 text-primary"
                    }`}>
                      Coupon Code: {coupon.code}
                    </span>
                    <button title="Print Coupon" className="text-slate-300 hover:text-slate-500 cursor-pointer">
                      <Printer className="h-4.5 w-4.5" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-black font-heading text-primary leading-tight">
                      {coupon.title}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                      {coupon.desc}
                    </p>
                  </div>

                  <div className="bg-slate-55 border border-slate-100 rounded-xl p-3 text-[10px] text-slate-400 font-semibold leading-relaxed">
                    ⚙️ **Terms:** {coupon.terms}
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-50 mt-5 pl-4 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={openBooking}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-accent text-white py-2.5 font-bold shadow-accent-glow hover:bg-accent-dark transition-all text-xs"
                  >
                    <Calendar className="h-3.5 w-3.5" /> Book With Coupon
                  </button>
                  <a
                    href="tel:3342649666"
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 text-slate-700 py-2.5 font-bold hover:bg-slate-50 transition-all text-xs"
                  >
                    <Phone className="h-3.5 w-3.5 text-accent" /> Call & Claim
                  </a>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}

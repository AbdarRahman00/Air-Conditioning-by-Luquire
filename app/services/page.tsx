"use client";

import React from "react";
import Link from "next/link";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { useBooking } from "@/components/context/BookingContext";
import { 
  Wind, 
  Flame, 
  Droplet, 
  ShieldCheck, 
  Wrench, 
  Sparkles, 
  Thermometer, 
  Home, 
  Heart,
  TrendingUp,
  ChevronRight,
  Calendar,
  Phone
} from "lucide-react";

export default function Services() {
  const { openBooking } = useBooking();

  const categories = [
    {
      title: "Heating & Cooling (HVAC)",
      desc: "High-efficiency systems designed to cut power usage and ensure perfect year-round temperatures.",
      services: [
        { name: "Air Conditioning Repair", href: "/services/ac-repair", icon: Wind },
        { name: "High-Efficiency AC Installs", href: "/services/ac-repair", icon: Wrench },
        { name: "Furnace & Heating Repair", href: "/services/heating", icon: Flame },
        { name: "Ultra-Efficient Heat Pumps", href: "/services/heating", icon: Thermometer },
        { name: "Ductless Mini Split Upgrades", href: "/services/ac-repair", icon: Home },
        { name: "Indoor Air Quality Purifiers", href: "/services/ac-repair", icon: Sparkles },
      ]
    },
    {
      title: "Plumbing & Commercial Utilities",
      desc: "Licensed plumbing repairs and professional enterprise commercial system maintenance contracts.",
      services: [
        { name: "Residential Plumbing Repairs", href: "/services/plumbing", icon: Droplet },
        { name: "Water Heater Maintenance", href: "/services/plumbing", icon: Wrench },
        { name: "Sewer & Drain Cleanings", href: "/services/plumbing", icon: Droplet },
        { name: "Commercial Rooftop Systems", href: "/services/commercial-hvac", icon: ShieldCheck },
        { name: "Preventive Maintenance Plans", href: "/", icon: Heart },
        { name: "Commercial Piping & Plumbing", href: "/services/commercial-hvac", icon: Wrench },
      ]
    }
  ];

  return (
    <>
      {/* Breadcrumbs Schema */}
      <SchemaMarkup 
        type="Breadcrumbs" 
        data={{
          items: [
            { name: "Home", url: "/" },
            { name: "Our Services", url: "/services" }
          ]
        }} 
      />

      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-primary-dark to-slate-950 text-white py-16 md:py-24 px-4 text-center bg-pattern">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
            Our Specialties
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white">
            Professional HVAC & Plumbing Services
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Authorized Carrier expertise, licensed master plumbers, and flat-rate honest pricing for any repair or installation project.
          </p>
        </div>
      </div>

      {/* Main Categories Section */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto space-y-16">
          
          {categories.map((cat, idx) => (
            <div key={idx} className="space-y-8">
              
              {/* Category Info */}
              <div className="max-w-xl space-y-2">
                <h2 className="text-2xl font-extrabold font-heading text-primary">
                  {cat.title}
                </h2>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {cat.desc}
                </p>
              </div>

              {/* Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cat.services.map((svc, sIdx) => (
                  <Link
                    key={sIdx}
                    href={svc.href}
                    className="group bg-white rounded-2xl p-6 shadow-premium hover:shadow-premium-hover border border-slate-100 hover:border-primary/10 transition-all flex items-center justify-between"
                  >
                    <div className="flex gap-4 items-center">
                      <div className="h-11 w-11 rounded-xl bg-primary/5 text-primary flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                        <svc.icon className="h-5.5 w-5.5" />
                      </div>
                      <span className="text-sm font-bold text-slate-800 font-heading group-hover:text-primary transition-colors">
                        {svc.name}
                      </span>
                    </div>

                    <div className="h-7 w-7 rounded-lg bg-slate-50 text-slate-400 flex items-center justify-center border border-slate-100 group-hover:bg-primary group-hover:text-white transition-colors">
                      <ChevronRight className="h-4.5 w-4.5" />
                    </div>
                  </Link>
                ))}
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* Global CTA Section */}
      <section className="py-16 bg-gradient-to-br from-slate-900 to-slate-950 text-white relative overflow-hidden bg-pattern border-t-4 border-accent">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
          <h2 className="text-2xl sm:text-3xl font-black font-heading text-white">
            Need Expert Diagnostics or Upgrades Today?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Our comfort technicians route daily throughout central Alabama. Let us verify your systems and restore perfect temperature today!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={openBooking}
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-accent text-white px-7 py-3.5 font-bold shadow-accent-glow hover:bg-accent-dark active:scale-[0.98] transition-all"
            >
              <Calendar className="h-4.5 w-4.5" /> Book Appointment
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

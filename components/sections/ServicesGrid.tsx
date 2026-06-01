"use client";

import React from "react";
import Link from "next/link";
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
  ChevronRight
} from "lucide-react";

export default function ServicesGrid() {
  const services = [
    {
      name: "Air Conditioning Repair",
      desc: "Fast diagnostics, leak repairs, condenser replacements, and standard cooling tune-ups to beat Montgomery summers.",
      icon: Wind,
      href: "/services/ac-repair",
      badge: "Fast Response",
      color: "text-blue-500 bg-blue-50",
    },
    {
      name: "AC Installation & Upgrades",
      desc: "Energy-efficient Carrier installations customized for your home footprint. Up to 10-year complete warranties.",
      icon: Wrench,
      href: "/services/ac-repair",
      badge: "Financing Available",
      color: "text-accent bg-accent/5",
    },
    {
      name: "Heating Repair",
      desc: "Furnace diagnostics, blower repairs, control boards, and reliable emergency heat maintenance for winter nights.",
      icon: Flame,
      href: "/services/heating",
      badge: "Emergency Service",
      color: "text-orange-600 bg-orange-50",
    },
    {
      name: "Heat Pumps",
      desc: "Ultra-efficient dual fuel systems keeping your home perfectly comfortable all year round with minimal electricity.",
      icon: Thermometer,
      href: "/services/heating",
      badge: "Eco-Friendly",
      color: "text-emerald-600 bg-emerald-50",
    },
    {
      name: "Plumbing Services",
      desc: "Expert residential leak repair, fixture upgrades, water heater service, and standard drain cleanings.",
      icon: Droplet,
      href: "/services/plumbing",
      badge: "Licensed Plumbers",
      color: "text-sky-600 bg-sky-50",
    },
    {
      name: "Commercial HVAC Solutions",
      desc: "Heavy-duty system installation, diagnostics, duct planning, and customizable PM agreements for business sites.",
      icon: ShieldCheck,
      href: "/services/commercial-hvac",
      badge: "Enterprise Grade",
      color: "text-slate-700 bg-slate-100",
    },
    {
      name: "Comfort Club Maintenance",
      desc: "Two annual precision checkups, priority emergency response, 15% repair discounts, and zero diagnostic fees.",
      icon: Heart,
      href: "/",
      badge: "Best Value",
      color: "text-red-500 bg-red-50",
    },
    {
      name: "Ductless Mini Splits",
      desc: "Zoned temperature management ideal for sunrooms, workshops, renovations, and custom room temperature preferences.",
      icon: Home,
      href: "/services/ac-repair",
      badge: "Targeted Cooling",
      color: "text-indigo-600 bg-indigo-50",
    },
    {
      name: "Indoor Air Quality",
      desc: "Whole-house filters, UV light filters, humidity controls, and advanced purifiers to capture dust, pet dander, and viruses.",
      icon: Sparkles,
      href: "/services/ac-repair",
      badge: "Pure Comfort",
      color: "text-cyan-500 bg-cyan-50",
    },
    {
      name: "Duct Maintenance & Flow",
      desc: "Airflow calibration and minor sealing upgrades to increase system efficiency and eliminate cold/hot rooms.",
      icon: TrendingUp,
      href: "/services/ac-repair",
      badge: "Energy Saver",
      color: "text-teal-600 bg-teal-50",
    },
  ];

  return (
    <section className="py-20 px-4 bg-slate-50">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
            Our Service Offerings
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-primary">
            Professional Comfort & Utilities
          </h2>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed">
            From emergency repairs in the dead of summer to complete plumbing upgrades and routine seasonal cleanings, we are your local one-stop River Region specialists.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((svc) => (
            <div 
              key={svc.name}
              className="group bg-white rounded-2xl p-6 md:p-8 shadow-premium hover:shadow-premium-hover border border-slate-100/50 hover:border-primary/10 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                
                {/* Top Badge and Icon */}
                <div className="flex items-center justify-between">
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${svc.color} shrink-0 group-hover:scale-105 transition-transform`}>
                    <svc.icon className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest bg-slate-50 border border-slate-100 px-2.5 py-1 rounded-full">
                    {svc.badge}
                  </span>
                </div>

                {/* Info Text */}
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 font-heading group-hover:text-primary transition-colors">
                    {svc.name}
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                    {svc.desc}
                  </p>
                </div>

              </div>

              {/* Action Button */}
              <div className="pt-5 border-t border-slate-50 mt-5">
                <Link
                  href={svc.href}
                  className="flex items-center gap-1 text-xs font-bold text-primary hover:text-accent transition-colors uppercase tracking-wider group/link"
                >
                  <span>Learn More</span>
                  <ChevronRight className="h-4 w-4 group-hover/link:translate-x-0.5 transition-transform" />
                </Link>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

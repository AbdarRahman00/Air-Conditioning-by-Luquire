"use client";

import React from "react";
import { useBooking } from "../context/BookingContext";
import { Phone, Calendar, Star, ShieldCheck, CheckCircle2, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  const { openBooking } = useBooking();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-primary-dark to-slate-950 text-white pt-16 pb-24 md:py-32 px-4 bg-pattern">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 h-[300px] w-[300px] rounded-full bg-secondary/10 blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 h-[350px] w-[350px] rounded-full bg-accent/5 blur-[120px]" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Heading and Messaging */}
        <div className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left">
          
          {/* Trust Banner Tag */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-semibold border border-white/10 shadow-sm"
          >
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span className="text-accent-light font-bold">40+ Years:</span> 
            <span className="text-slate-200">Montgomery's Original HVAC Crew</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black font-heading leading-tight tracking-tight text-white"
          >
            Montgomery's Trusted <br className="hidden md:inline" />
            <span className="text-gradient bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
              HVAC & Plumbing
            </span>{" "}
            Experts
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans"
          >
            Fast repairs, expert installations, and reliable heating, cooling, and plumbing solutions for River Region homes and businesses. Serving Montgomery since 1983.
          </motion.p>

          {/* Quick Core Benefits Badges */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 max-w-md sm:max-w-xl mx-auto lg:mx-0 text-slate-300 text-sm font-semibold pt-2"
          >
            <div className="flex items-center justify-center lg:justify-start gap-2 bg-white/5 border border-white/5 rounded-xl p-3">
              <Clock className="h-5 w-5 text-accent shrink-0" />
              <span>Same-Day Response</span>
            </div>
            <div className="flex items-center justify-center lg:justify-start gap-2 bg-white/5 border border-white/5 rounded-xl p-3">
              <ShieldCheck className="h-5 w-5 text-accent shrink-0" />
              <span>Licensed & Insured</span>
            </div>
            <div className="flex items-center justify-center lg:justify-start gap-2 bg-white/5 border border-white/5 rounded-xl p-3">
              <CheckCircle2 className="h-5 w-5 text-accent shrink-0" />
              <span>100% Guaranteed</span>
            </div>
          </motion.div>

          {/* Conversion CTA Group */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4"
          >
            <button
              onClick={openBooking}
              className="flex items-center justify-center gap-2.5 rounded-xl bg-accent text-white px-8 py-4 font-extrabold text-base shadow-accent-glow hover:bg-accent-dark active:scale-[0.98] transition-all hover:shadow-lg"
            >
              <Calendar className="h-5 w-5" /> Schedule Comfort Service
            </button>
            <a
              href="tel:3342649666"
              className="flex items-center justify-center gap-2.5 rounded-xl bg-white/10 text-white border border-white/20 px-8 py-4 font-extrabold text-base hover:bg-white/20 active:scale-[0.98] transition-all"
            >
              <Phone className="h-5 w-5 text-accent" /> Call (334) 264-9666
            </a>
          </motion.div>

        </div>

        {/* Right Column: Visual Trust Panel */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          {/* Main Visual Box */}
          <div className="relative rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 p-6 md:p-8 backdrop-blur-md shadow-2xl space-y-6">
            
            {/* Carrier Partner Logo Badge */}
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Equipped By</span>
                <span className="text-lg font-black tracking-tight text-white">CARRIER EXPERTS</span>
              </div>
              <div className="h-10 w-24 bg-white rounded-lg flex items-center justify-center font-black text-primary font-heading px-2 text-sm italic shadow-inner">
                Carrier
              </div>
            </div>

            {/* Google Rating Badge Card */}
            <div className="bg-slate-950/60 rounded-2xl p-5 border border-white/5">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <span className="text-lg font-black text-white">4.9 Stars</span>
                </div>
                <span className="text-xs font-semibold text-slate-400 bg-white/5 px-2.5 py-1 rounded-full">Google Rating</span>
              </div>
              <p className="text-slate-300 text-xs italic">
                &ldquo;Luquire is hands-down the most honest contractor in Montgomery. They diagnosed my heat pump and saved me hundreds!&rdquo;
              </p>
              <div className="text-[11px] font-bold text-slate-400 mt-2 text-right">— Sarah M., Pike Road</div>
            </div>

            {/* Promotional Financing callout */}
            <div className="flex gap-4 items-center bg-accent/15 border border-accent/20 rounded-2xl p-4">
              <span className="h-10 w-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent shrink-0 text-lg font-bold font-heading">
                %
              </span>
              <div className="leading-tight">
                <div className="text-sm font-bold text-white">Flexible Financing Available</div>
                <div className="text-xs text-slate-300">Affordable monthly options on Carrier installs</div>
              </div>
            </div>

          </div>

          {/* Floaters for premium layout */}
          <div className="absolute -top-4 -right-4 h-16 w-16 bg-accent rounded-full opacity-10 blur-xl animate-pulse" />
          <div className="absolute -bottom-4 -left-4 h-24 w-24 bg-primary rounded-full opacity-15 blur-2xl animate-pulse" />
        </motion.div>

      </div>
    </section>
  );
}

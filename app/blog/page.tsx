"use client";

import React from "react";
import Link from "next/link";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { BookOpen, Calendar, Clock, ArrowRight } from "lucide-react";

export default function Blog() {
  const posts = [
    {
      title: "5 Signs Your Air Conditioner Needs Repair Before Summer",
      desc: "Don't get stranded in 95-degree Alabama heat. Learn the early warning signals of failing compressors, leaking refrigerants, and failing blowers.",
      readTime: "4 Min Read",
      date: "May 2026",
      tag: "Cooling Tips",
    },
    {
      title: "How Often Should You Actually Replace Your HVAC Air Filter?",
      desc: "A clogged air filter is the number one cause of heat pump and blower failures. We break down timelines for MERV 8 filters, pets, allergies, and seasonal swaps.",
      readTime: "3 Min Read",
      date: "April 2026",
      tag: "Maintenance",
    },
    {
      title: "Carrier SEER2 Efficiency Ratings: What Montgomery Homeowners Need to Know",
      desc: "Confused by SEER2 cooling standards? Learn how switching from a 10 SEER system to a high-efficiency Carrier system can cut your summer power bill by up to 40%.",
      readTime: "5 Min Read",
      date: "March 2026",
      tag: "Energy Savings",
    },
    {
      title: "Tankless vs. Standard Tank Water Heaters: Which is Best for Your Home?",
      desc: "Compare upfront installation costs, gas vs. electric requirements, household sizing, and continuous flow benefits of tankless plumbing models.",
      readTime: "4 Min Read",
      date: "February 2026",
      tag: "Plumbing Guides",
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
            { name: "HVAC & Plumbing Blog", url: "/blog" }
          ]
        }} 
      />

      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-primary-dark to-slate-950 text-white py-16 md:py-24 px-4 text-center bg-pattern">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
            Knowledge Base
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white">
            Comfort Advice & HVAC/Plumbing Guides
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Read helpful articles, energy-saving tips, filter guides, and cooling system upgrades from our licensed technicians.
          </p>
        </div>
      </div>

      {/* Blog Cards Grid */}
      <section className="py-20 px-4 bg-slate-55">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center max-w-xl mx-auto space-y-3">
            <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
              Latest Articles
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-primary">
              Comfort Guides & Energy Saving Tips
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm">
              Keep your home running efficiently and protect your major equipment investments with these simple guidelines.
            </p>
          </div>

          {/* Cards list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {posts.map((post, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-8 shadow-premium border border-slate-100/50 hover:border-primary/10 hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-accent uppercase tracking-widest bg-accent/10 px-2.5 py-1 rounded-full">
                      {post.tag}
                    </span>
                    <div className="flex items-center gap-3 text-[10px] font-semibold text-slate-400">
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {post.date}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 font-heading leading-snug group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {post.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-50 mt-4 flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-400">By Luquire Team</span>
                  <Link 
                    href="/blog"
                    className="flex items-center gap-0.5 text-primary hover:text-accent font-bold transition-colors group"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
}

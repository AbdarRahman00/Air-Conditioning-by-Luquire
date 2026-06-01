"use client";

import React, { useState } from "react";
import SchemaMarkup from "../seo/SchemaMarkup";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FAQSection() {
  const faqs = [
    {
      q: "How quickly can you respond to an emergency service call?",
      a: "We provide fast emergency services 24 hours a day, 7 days a week. For severe cooling, heating, or plumbing failures, our dispatcher will route local comfort trucks out immediately—typically arriving at your door within 1 to 2 hours throughout Montgomery, Prattville, and Wetumpka.",
    },
    {
      q: "Do you offer financing for new HVAC systems or plumbing installations?",
      a: "Yes, we partner with leading institutions like Wells Fargo to offer flexible, low-interest financing programs on Carrier systems and major installations. Qualified buyers can take advantage of 0% APR options and monthly payment plans starting as low as $89/month.",
    },
    {
      q: "Do you provide emergency HVAC and plumbing service on weekends?",
      a: "Absolutely! Plumbing and air conditioning systems don't wait for business hours to break down. We have dedicated emergency technicians on call 24/7/365, including weekends and holidays, to ensure your family's safety and indoor comfort.",
    },
    {
      q: "What HVAC and heating brands do you service and install?",
      a: "We are an authorized dealer specializing in high-efficiency Carrier air conditioners, furnaces, heat pumps, and ductless mini-splits. However, our licensed and certified technicians have extensive training to diagnose, repair, and maintain all major HVAC brands.",
    },
    {
      q: "Are residential maintenance plans worth the investment?",
      a: "Yes! Our Comfort Club service agreements pay for themselves. Regular bi-annual maintenance lowers monthly energy bills by up to 15%, catches minor issues before they turn into costly breakdowns, ensures you maintain your equipment warranty, and gives you priority dispatch queue placement.",
    },
    {
      q: "What specific cities and communities do you serve?",
      a: "We proudly serve the entire River Region, including Montgomery, Prattville, Pike Road, Wetumpka, Millbrook, Auburn, Tuskegee, Tallassee, and all surrounding communities. Our radio-dispatched trucks route through these areas daily.",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 px-4 bg-slate-50 relative overflow-hidden">
      {/* Embed FAQ Schema Markup */}
      <SchemaMarkup type="FAQ" />

      <div className="max-w-4xl mx-auto space-y-12 relative z-10">
        
        {/* Title Heading */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
            Help Center FAQs
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-primary">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed">
            Have questions about repair timelines, brand warranties, or plumbing calls? Read quick answers to our most popular questions.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className="bg-white rounded-2xl border border-slate-100 shadow-premium overflow-hidden transition-all duration-300"
              >
                {/* Accordion Header */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left font-semibold text-slate-800 hover:text-primary transition-colors"
                >
                  <div className="flex gap-3 items-start">
                    <HelpCircle className="h-5.5 w-5.5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base font-bold font-heading text-slate-900 leading-tight">
                      {faq.q}
                    </span>
                  </div>
                  <div className="h-7 w-7 rounded-lg bg-slate-50 flex items-center justify-center border border-slate-150 shrink-0 text-slate-500">
                    {isOpen ? <Minus className="h-4.5 w-4.5" /> : <Plus className="h-4.5 w-4.5" />}
                  </div>
                </button>

                {/* Accordion Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="p-5 sm:p-6 pt-0 border-t border-slate-50 text-slate-500 text-xs sm:text-sm leading-relaxed pl-13">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

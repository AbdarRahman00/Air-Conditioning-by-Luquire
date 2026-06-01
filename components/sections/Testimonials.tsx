"use client";

import React, { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Testimonials() {
  const reviews = [
    {
      name: "Arthur Jenkins",
      city: "Montgomery, AL",
      review: "Luquire installed my Carrier heat pump. The pricing was exactly what they quoted, the technicians were clean and polite, and they finished the same afternoon. Absolutely professional service since 1983!",
      rating: 5,
    },
    {
      name: "Marianne S.",
      city: "Prattville, AL",
      review: "Our AC went down in 95-degree heat. I called Luquire's emergency dispatch line at 9 PM and they had a technician out and our compressor fixed before midnight. Simply exceptional responsiveness!",
      rating: 5,
    },
    {
      name: "David K.",
      city: "Pike Road, AL",
      review: "Honest and upfront! Another contractor told us we needed a completely new $9,000 unit. Luquire diagnosed a bad capacitor and fixed it for under $200. They have earned our trust forever.",
      rating: 5,
    },
    {
      name: "Marcus Thompson",
      city: "Wetumpka, AL",
      review: "As a business owner, I rely on Luquire for our commercial maintenance. Their priority servicing means our tenants are never inconvenienced when a rooftop system acts up.",
      rating: 5,
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  // Auto-scroll testimonials every 6 seconds
  useEffect(() => {
    const interval = setInterval(handleNext, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-20 px-4 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto space-y-12 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
            Customer Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold font-heading text-primary">
            What the River Region Says
          </h2>
          <p className="text-slate-500 text-sm md:text-base leading-relaxed">
            Don't just take our word for it—read verified feedback from your neighbors who experience the Luquire comfort standard.
          </p>
        </div>

        {/* Carousel Window */}
        <div className="relative bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-10 md:p-12 shadow-premium overflow-hidden">
          
          {/* Quote Mark background */}
          <div className="absolute top-6 left-6 text-primary/5">
            <Quote className="h-24 w-24 transform scale-x-[-1]" />
          </div>

          <div className="relative z-10 min-h-[160px] flex flex-col justify-between">
            
            {/* Animating Card Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                
                {/* Rating display */}
                <div className="flex gap-1 justify-center sm:justify-start">
                  {[...Array(reviews[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                {/* Review Message */}
                <p className="text-slate-700 text-base md:text-lg leading-relaxed italic text-center sm:text-left">
                  &ldquo;{reviews[activeIndex].review}&rdquo;
                </p>

                {/* Author Name */}
                <div className="text-center sm:text-left border-t border-slate-200/60 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="text-sm sm:text-base font-extrabold text-primary font-heading">
                      {reviews[activeIndex].name}
                    </h4>
                    <span className="text-xs text-slate-500">{reviews[activeIndex].city}</span>
                  </div>
                  
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-success-light uppercase tracking-wider bg-success/5 border border-success/15 px-3 py-1 rounded-full">
                    <MessageSquare className="h-3 w-3" /> Verified Google Customer
                  </span>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

          {/* Nav Controls */}
          <div className="absolute bottom-6 right-6 flex gap-2">
            <button
              onClick={handlePrev}
              className="h-9 w-9 rounded-full bg-white hover:bg-primary hover:text-white border border-slate-200 flex items-center justify-center text-slate-700 shadow-sm active:scale-95 transition-all"
              aria-label="Previous Review"
            >
              <ChevronLeft className="h-4.5 w-4.5" />
            </button>
            <button
              onClick={handleNext}
              className="h-9 w-9 rounded-full bg-white hover:bg-primary hover:text-white border border-slate-200 flex items-center justify-center text-slate-700 shadow-sm active:scale-95 transition-all"
              aria-label="Next Review"
            >
              <ChevronRight className="h-4.5 w-4.5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}

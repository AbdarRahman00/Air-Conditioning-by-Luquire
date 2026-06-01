"use client";

import React, { useState, useEffect } from "react";
import { useBooking } from "../context/BookingContext";
import { AnimatePresence, motion } from "framer-motion";
import { X, Gift, AlertCircle, Calendar } from "lucide-react";

export default function ExitIntentPopup() {
  const { openBooking } = useBooking();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already dismissed or completed this popup in this session
    const hasSeenPopup = sessionStorage.getItem("luquire-exit-intent-seen");
    if (hasSeenPopup === "true") return;

    const handleMouseLeave = (e: MouseEvent) => {
      // e.clientY < 10 represents moving the mouse towards the address bar / closing tab
      if (e.clientY < 15) {
        setIsVisible(true);
        sessionStorage.setItem("luquire-exit-intent-seen", "true");
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
    };

    // Delay exit intent tracking for 5 seconds to let the page load
    const timer = setTimeout(() => {
      document.addEventListener("mouseleave", handleMouseLeave);
    }, 5000);

    return () => {
      clearTimeout(timer);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
  };

  const handleClaim = () => {
    setIsVisible(false);
    // Let the fade animation finish before opening the booking modal
    setTimeout(() => {
      openBooking();
    }, 300);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleDismiss}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-premium text-slate-800 z-10 p-6 md:p-8"
          >
            {/* Top Accent Ring */}
            <div className="absolute -top-12 -left-12 h-32 w-32 rounded-full bg-accent/5" />
            <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-primary/5" />

            {/* Close Button */}
            <button
              onClick={handleDismiss}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Dismiss offer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Icon */}
            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent mb-4">
              <Gift className="h-8 w-8 animate-bounce" />
            </div>

            {/* Offer Body */}
            <div className="text-center relative z-10">
              <span className="text-[11px] font-bold text-accent uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full">
                Wait! Special Montgomery Offer
              </span>
              <h3 className="text-2xl font-black font-heading text-primary mt-3 leading-tight">
                Get $25 OFF Your First Service Call!
              </h3>
              <p className="text-slate-500 text-sm mt-3 leading-relaxed">
                Don't leave your indoor comfort to chance. Claim your **$25 discount coupon** valid for any residential AC, heating, or plumbing repair today!
              </p>
              
              {/* Alert Badge */}
              <div className="flex items-center justify-center gap-1.5 rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-800 font-medium my-4">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>Offer expires soon. Limit 1 per household.</span>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 mt-4">
                <button
                  onClick={handleClaim}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-accent text-white py-3.5 px-6 font-bold shadow-accent-glow hover:bg-accent-dark active:scale-[0.98] transition-all"
                >
                  <Calendar className="h-4 w-4" /> Claim $25 & Schedule Now
                </button>
                <button
                  onClick={handleDismiss}
                  className="w-full rounded-xl border border-slate-200 text-slate-500 py-2.5 px-6 text-sm font-semibold hover:bg-slate-50 transition-all"
                >
                  No thanks, I'll pay full price
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

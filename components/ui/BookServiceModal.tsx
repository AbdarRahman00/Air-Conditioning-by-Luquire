"use client";

import React, { useState } from "react";
import { useBooking } from "../context/BookingContext";
import { AnimatePresence, motion } from "framer-motion";
import { X, Phone, Calendar, ShieldCheck, Clock, CheckCircle } from "lucide-react";

export default function BookServiceModal() {
  const { isBookingOpen, closeBooking } = useBooking();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "AC Repair",
    date: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "AC Repair",
        date: "",
        message: "",
      });
    }, 1200);
  };

  const handleClose = () => {
    closeBooking();
    // Reset success state after fade out completes
    setTimeout(() => setIsSuccess(false), 300);
  };

  return (
    <AnimatePresence>
      {isBookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-premium text-slate-800 z-10"
          >
            {/* Top Accent Strip */}
            <div className="h-2 bg-gradient-to-r from-primary to-accent" />

            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Content */}
            <div className="p-6 md:p-8">
              {!isSuccess ? (
                <>
                  <div className="mb-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent mb-2">
                      <Clock className="h-3 w-3 animate-pulse" /> Fast Response Guaranteed
                    </span>
                    <h3 className="text-2xl font-bold font-heading text-primary">
                      Schedule Comfort Service
                    </h3>
                    <p className="text-slate-500 text-sm mt-1">
                      Montgomery's trusted HVAC & plumbing team since 1983. Complete the form below, and we'll contact you within minutes!
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="John Doe"
                          className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="(334) 555-0199"
                          className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="john@example.com"
                          className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                          Service Needed *
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition-all bg-white focus:border-primary focus:ring-2 focus:ring-primary/10"
                        >
                          <option value="AC Repair">Air Conditioning Repair</option>
                          <option value="AC Installation">AC Installation & Upgrade</option>
                          <option value="Heating Repair">Heating / Furnace Repair</option>
                          <option value="Plumbing Service">Plumbing Services</option>
                          <option value="Commercial HVAC">Commercial HVAC</option>
                          <option value="Preventive Maintenance">Comfort Club Maintenance</option>
                          <option value="Other">Other Repairs / Plumbing</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Preferred Service Date
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition-all focus:border-primary focus:ring-2 focus:ring-primary/10"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Brief Description of Issue
                      </label>
                      <textarea
                        rows={3}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Please tell us what you're experiencing (e.g. AC blowing warm air, leak under sink...)"
                        className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none transition-all resize-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-accent text-white py-3.5 px-6 font-bold shadow-accent-glow hover:bg-accent-dark active:scale-[0.98] transition-all disabled:opacity-75 disabled:pointer-events-none mt-2"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          Submitting Booking...
                        </>
                      ) : (
                        <>
                          <Calendar className="h-5 w-5" />
                          Confirm Appointment Request
                        </>
                      )}
                    </button>
                  </form>

                  {/* Badges */}
                  <div className="grid grid-cols-3 gap-3 border-t border-slate-100 mt-6 pt-5 text-center text-[11px] font-semibold text-slate-500">
                    <div className="flex flex-col items-center gap-1">
                      <ShieldCheck className="h-5 w-5 text-primary" />
                      <span>Licensed & Insured</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <Phone className="h-5 w-5 text-primary" />
                      <span>(334) 264-9666</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 text-success-light">
                      <CheckCircle className="h-5 w-5 text-success" />
                      <span>100% Satisfaction</span>
                    </div>
                  </div>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-10"
                >
                  <div className="rounded-full bg-success/10 p-4 text-success mb-4">
                    <CheckCircle className="h-12 w-12" />
                  </div>
                  <h3 className="text-2xl font-bold font-heading text-primary mb-2">
                    Appointment Requested!
                  </h3>
                  <p className="text-slate-600 max-w-md mb-6">
                    Thank you, <strong className="text-slate-900">{formData.name || "Customer"}</strong>. Your request for <strong className="text-slate-900">{formData.service}</strong> has been logged. Our dispatcher is reviewing open time slots and will call you at <strong className="text-slate-900">{formData.phone}</strong> in under 15 minutes!
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
                    <a
                      href="tel:3342649666"
                      className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-primary text-white py-3 px-5 font-bold hover:bg-primary-dark transition-all"
                    >
                      <Phone className="h-4 w-4" /> Call Dispatch
                    </a>
                    <button
                      onClick={handleClose}
                      className="flex-1 rounded-xl border border-slate-200 text-slate-600 py-3 px-5 font-bold hover:bg-slate-50 transition-all"
                    >
                      Close Window
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

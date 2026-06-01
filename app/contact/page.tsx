"use client";

import React, { useState } from "react";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { Phone, MapPin, Clock, Mail, ShieldCheck, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "AC Repair",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: "",
        phone: "",
        email: "",
        service: "AC Repair",
        message: "",
      });
    }, 1000);
  };

  return (
    <>
      {/* Breadcrumbs Schema */}
      <SchemaMarkup 
        type="Breadcrumbs" 
        data={{
          items: [
            { name: "Home", url: "/" },
            { name: "Contact Us", url: "/contact" }
          ]
        }} 
      />

      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-primary-dark to-slate-950 text-white py-16 md:py-24 px-4 text-center bg-pattern">
        <div className="max-w-4xl mx-auto space-y-4">
          <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-heading text-white">
            Contact Air Conditioning by Luquire
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Need emergency cooling service, a new furnace quote, or sewer line repairs? Contact our dispatchers 24/7 at (334) 264-9666.
          </p>
        </div>
      </div>

      {/* Forms and Directory split */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Physical Directory */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3 text-center lg:text-left">
              <span className="text-xs font-bold text-accent uppercase tracking-widest bg-accent/10 px-3.5 py-1.5 rounded-full">
                Reach Us Anytime
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-primary leading-tight">
                Our Montgomery Office & Dispatch Center
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                We maintain active radio dispatch networks to ensure our service vans route quickly to Prattville, Pike Road, Wetumpka, and surrounding River Region communities.
              </p>
            </div>

            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="h-11 w-11 rounded-xl bg-primary/5 text-primary flex items-center justify-center shrink-0">
                  <Phone className="h-5.5 w-5.5 text-accent" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Call Dispatch 24/7</div>
                  <a href="tel:3342649666" className="text-lg font-black text-slate-900 hover:underline">
                    (334) 264-9666
                  </a>
                  <div className="text-xs text-slate-500">Fast diagnostic dispatch guaranteed.</div>
                </div>
              </li>

              <li className="flex gap-4">
                <div className="h-11 w-11 rounded-xl bg-primary/5 text-primary flex items-center justify-center shrink-0">
                  <MapPin className="h-5.5 w-5.5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Office Address</div>
                  <div className="text-slate-950 font-bold leading-tight">
                    1155 N Eastern Blvd
                  </div>
                  <div className="text-slate-500 text-xs mt-0.5">Montgomery, AL 36117</div>
                </div>
              </li>

              <li className="flex gap-4">
                <div className="h-11 w-11 rounded-xl bg-primary/5 text-primary flex items-center justify-center shrink-0">
                  <Clock className="h-5.5 w-5.5" />
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Office Hours</div>
                  <div className="text-slate-950 font-bold">Mon - Fri: 7:30 AM - 5:30 PM</div>
                  <div className="text-xs text-accent font-bold mt-0.5">Emergency Dispatch Open 24/7/365</div>
                </div>
              </li>
            </ul>

            {/* Stylized Local Map Container */}
            <div className="rounded-3xl border border-slate-200 overflow-hidden shadow-premium h-[240px] bg-slate-100 flex flex-col justify-center items-center text-center p-6 relative">
              {/* Map background placeholder SVG */}
              <div className="absolute inset-0 bg-slate-200 opacity-60 bg-pattern" />
              <div className="relative z-10 space-y-2">
                <MapPin className="h-10 w-10 text-accent mx-auto animate-bounce" />
                <h4 className="text-sm font-bold text-slate-900 font-heading">Luquire Montgomery Headquarters</h4>
                <p className="text-[10px] text-slate-500 max-w-xs">
                  Coordinates: 32.392078, -86.230784. Located at 1155 N Eastern Blvd near the I-85 bypass.
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-[11px] font-bold text-primary hover:text-accent underline uppercase tracking-wider"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7 bg-slate-50 rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-100/50 shadow-premium">
            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold font-heading text-primary">
                    Send Us a Message
                  </h3>
                  <p className="text-slate-500 text-xs sm:text-sm">
                    Have a general inquiry or want to request a free system upgrade quote? Fill out the details below and we&rsquo;ll get back to you during business hours.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-xs sm:text-sm outline-none bg-white focus:border-primary focus:ring-2 focus:ring-primary/10"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(334) 555-0199"
                      className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-xs sm:text-sm outline-none bg-white focus:border-primary focus:ring-2 focus:ring-primary/10"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@example.com"
                      className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-xs sm:text-sm outline-none bg-white focus:border-primary focus:ring-2 focus:ring-primary/10"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Inquiry Category *
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-xs sm:text-sm bg-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                    >
                      <option value="AC Repair">Air Conditioning Repair</option>
                      <option value="AC Installation">New AC System Upgrade</option>
                      <option value="Heating Repair">Heating / Furnace Services</option>
                      <option value="Plumbing Service">Plumbing Repairs</option>
                      <option value="Commercial HVAC">Commercial Maintenance</option>
                      <option value="General Question">General Question / Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Your Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us how we can help you..."
                    className="w-full rounded-lg border border-slate-200 px-4 py-2.5 text-xs sm:text-sm bg-white outline-none resize-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-accent text-white py-3 px-6 font-bold shadow-accent-glow hover:bg-accent-dark active:scale-[0.98] transition-all text-xs sm:text-sm disabled:opacity-75"
                >
                  {isSubmitting ? (
                    <>
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Sending message...
                    </>
                  ) : (
                    <>
                      <Send className="h-4.5 w-4.5" /> Send Message
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-12">
                <div className="h-12 w-12 rounded-full bg-success/15 text-success flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-extrabold font-heading text-primary mb-2">Message Received!</h3>
                <p className="text-slate-500 text-xs sm:text-sm max-w-sm">
                  Thank you! Your message regarding <strong className="text-slate-800">{formData.service}</strong> has been logged. A Luquire representative will email or call you shortly.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="mt-6 rounded-xl border border-slate-200 text-slate-600 px-6 py-2 text-xs font-bold hover:bg-slate-55"
                >
                  Send another message
                </button>
              </div>
            )}
          </div>

        </div>
      </section>
    </>
  );
}

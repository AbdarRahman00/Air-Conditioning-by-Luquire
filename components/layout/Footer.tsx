"use client";

import React from "react";
import Link from "next/link";
import { useBooking } from "../context/BookingContext";
import { 
  Phone, 
  MapPin, 
  Clock, 
  Mail, 
  Heart, 
  ShieldCheck, 
  ChevronRight
} from "lucide-react";

export default function Footer() {
  const { openBooking } = useBooking();
  const currentYear = new Date().getFullYear();

  const servicesLinks = [
    { name: "Air Conditioning Repair", href: "/services/ac-repair" },
    { name: "AC Installation & Upgrades", href: "/services/ac-repair" },
    { name: "Heating & Furnace Service", href: "/services/heating" },
    { name: "Plumbing Services", href: "/services/plumbing" },
    { name: "Commercial HVAC Contracts", href: "/services/commercial-hvac" },
    { name: "Preventive Maintenance Club", href: "/" },
  ];

  const quickLinks = [
    { name: "About Our Team", href: "/about" },
    { name: "Special Financing Plans", href: "/financing" },
    { name: "Special Offers & Coupons", href: "/special-offers" },
    { name: "Customer Testimonials", href: "/reviews" },
    { name: "Helpful HVAC Blog", href: "/blog" },
    { name: "Contact & Schedule", href: "/contact" },
  ];

  const localCommunities = [
    { name: "Montgomery", href: "/service-areas" },
    { name: "Prattville", href: "/service-areas" },
    { name: "Pike Road", href: "/service-areas" },
    { name: "Wetumpka", href: "/service-areas" },
    { name: "Millbrook", href: "/service-areas" },
    { name: "Auburn", href: "/service-areas" },
    { name: "Tuskegee", href: "/service-areas" },
    { name: "Tallassee", href: "/service-areas" },
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 text-sm mt-auto border-t-4 border-primary">
      {/* Upper Newsletter / Badge Section */}
      <div className="border-b border-slate-900 py-10 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          
          <div className="space-y-2">
            <h4 className="text-white text-lg font-bold font-heading">
              Join the Luquire Comfort Club
            </h4>
            <p className="text-slate-400 text-sm max-w-sm">
              Subscribe to get seasonal maintenance alerts, energy-saving advice, and exclusive customer discounts!
            </p>
          </div>

          <div className="w-full">
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2 w-full max-w-md">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                className="flex-1 rounded-xl bg-slate-900 border border-slate-800 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              />
              <button
                type="submit"
                className="rounded-xl bg-primary hover:bg-primary-light text-white font-bold px-5 py-3 transition-all active:scale-[0.98]"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Guarantee Badges */}
          <div className="flex flex-wrap items-center gap-4 lg:justify-end">
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl p-3 shrink-0">
              <ShieldCheck className="h-6 w-6 text-accent" />
              <div className="leading-tight">
                <div className="text-xs text-white font-bold">LICENSED & BONDED</div>
                <div className="text-[10px] text-slate-500">AL License #84729</div>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl p-3 shrink-0">
              <span className="text-2xl font-black text-yellow-400 font-heading">4.9</span>
              <div className="leading-tight">
                <div className="text-xs text-white font-bold">5-STAR RATED</div>
                <div className="text-[10px] text-slate-500">800+ Google Reviews</div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Main Footer Sitemap Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Brand Statement */}
        <div className="space-y-5">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center text-white">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current stroke-2">
                <path d="M12 2C7 2 7 8 7 10c0 3 2 5 5 8 3-3 5-5 5-8 0-2 0-8-5-8z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-base font-extrabold text-white leading-none uppercase tracking-tight">
                Luquire
              </span>
              <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">
                HVAC & PLUMBING EXPERTS
              </span>
            </div>
          </div>
          <p className="text-slate-400 leading-relaxed text-sm">
            Serving Montgomery, Prattville, and the River Region communities since 1983. Family-owned, Carrier authorized, and dedicated to honest, high-quality residential and commercial comfort solutions.
          </p>
          <div className="flex items-center gap-3">
            <a 
              href="https://facebook.com" 
              className="h-8 w-8 rounded-lg bg-slate-900 hover:bg-primary hover:text-white flex items-center justify-center transition-all text-slate-400"
              aria-label="Facebook page"
            >
              <svg fill="currentColor" viewBox="0 0 24 24" className="h-4 w-4">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1V12h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z"/>
              </svg>
            </a>
            <a 
              href="https://twitter.com" 
              className="h-8 w-8 rounded-lg bg-slate-900 hover:bg-primary hover:text-white flex items-center justify-center transition-all text-slate-400"
              aria-label="Twitter profile"
            >
              <svg fill="currentColor" viewBox="0 0 24 24" className="h-4 w-4">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a 
              href="https://instagram.com" 
              className="h-8 w-8 rounded-lg bg-slate-900 hover:bg-primary hover:text-white flex items-center justify-center transition-all text-slate-400"
              aria-label="Instagram profile"
            >
              <svg fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" className="h-4 w-4">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>

        {/* Services Columns */}
        <div className="space-y-4">
          <h4 className="text-white font-bold font-heading uppercase tracking-widest text-xs relative pb-2 border-b border-slate-900">
            Our Core Services
          </h4>
          <ul className="space-y-2.5">
            {servicesLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href}
                  className="flex items-center gap-1 hover:text-white transition-colors group text-sm"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-primary group-hover:translate-x-0.5 transition-transform" />
                  <span>{link.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-4">
          <h4 className="text-white font-bold font-heading uppercase tracking-widest text-xs relative pb-2 border-b border-slate-900">
            Company Info
          </h4>
          <ul className="space-y-2.5">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  href={link.href}
                  className="flex items-center gap-1 hover:text-white transition-colors group text-sm"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-primary group-hover:translate-x-0.5 transition-transform" />
                  <span>{link.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Physical Directory Details */}
        <div className="space-y-5">
          <h4 className="text-white font-bold font-heading uppercase tracking-widest text-xs relative pb-2 border-b border-slate-900">
            Contact Info
          </h4>
          <ul className="space-y-3">
            <li className="flex gap-2">
              <Phone className="h-5 w-5 text-accent shrink-0" />
              <div>
                <a href="tel:3342649666" className="text-white font-bold hover:underline">
                  (334) 264-9666
                </a>
                <div className="text-xs text-slate-500">Call 24/7 for Emergency Dispatch</div>
              </div>
            </li>
            <li className="flex gap-2">
              <MapPin className="h-5 w-5 text-primary shrink-0" />
              <div>
                <div className="text-white font-semibold">1155 N Eastern Blvd</div>
                <div className="text-slate-400">Montgomery, AL 36117</div>
              </div>
            </li>
            <li className="flex gap-2">
              <Clock className="h-5 w-5 text-primary shrink-0" />
              <div>
                <div className="text-white font-semibold">Office Hours</div>
                <div className="text-slate-400">Mon - Fri: 7:30 AM - 5:30 PM</div>
                <div className="text-[11px] text-accent font-semibold mt-0.5">Emergency Dispatch Open 24/7</div>
              </div>
            </li>
          </ul>
        </div>

      </div>

      {/* Local Communities SEO Area Strip */}
      <div className="border-t border-slate-900 bg-slate-950/50 py-8 px-4 text-center">
        <div className="max-w-5xl mx-auto space-y-3">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">
            Service Areas & River Region Communities
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs">
            {localCommunities.map((community) => (
              <Link 
                key={community.name} 
                href={community.href}
                className="text-slate-400 hover:text-white transition-colors"
              >
                {community.name}, AL
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Lower Copyright Details */}
      <div className="border-t border-slate-900 bg-slate-950 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div>
            © {currentYear} Air Conditioning by Luquire. All Rights Reserved. AL HVAC Lic #84729 | PLB Lic #29482
          </div>
          <div className="flex items-center gap-1.5 text-slate-500">
            <span>Made with</span>
            <Heart className="h-3 w-3 text-red-500 fill-current" />
            <span>in Alabama. Comfort guaranteed.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useBooking } from "../context/BookingContext";
import { AnimatePresence, motion } from "framer-motion";
import { 
  Phone, 
  Calendar, 
  Menu, 
  X, 
  ChevronDown, 
  Flame, 
  Wind, 
  Droplet, 
  Users, 
  ShieldCheck, 
  Award,
  Sparkles,
  MapPin
} from "lucide-react";

export default function Header() {
  const { openBooking } = useBooking();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);

  // Monitor page scrolling for sticky effects
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on path changes
  useEffect(() => {
    setIsOpen(false);
    setServicesDropdown(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Special Offers", href: "/special-offers" },
    { name: "Financing", href: "/financing" },
    { name: "Reviews", href: "/reviews" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  const services = [
    { name: "Air Conditioning", href: "/services/ac-repair", icon: Wind, desc: "Fast repairs & Carrier installs" },
    { name: "Heating & Furnaces", href: "/services/heating", icon: Flame, desc: "Heat pumps & furnace tune-ups" },
    { name: "Plumbing Services", href: "/services/plumbing", icon: Droplet, desc: "Drain cleaning & water heaters" },
    { name: "Commercial HVAC", href: "/services/commercial-hvac", icon: ShieldCheck, desc: "Systems engineering & maintenance" },
  ];

  return (
    <header className="w-full z-40">
      {/* Top Banner (Hidden when scrolled) */}
      <div className="bg-primary text-white text-xs py-2 px-4 border-b border-white/10 relative z-50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-semibold text-accent">
              <span className="h-2 w-2 rounded-full bg-accent animate-ping" />
              24/7 Emergency HVAC & Plumbing Service
            </span>
            <span className="hidden lg:inline text-slate-300">|</span>
            <span className="hidden lg:flex items-center gap-1">
              <Award className="h-3.5 w-3.5 text-yellow-400" />
              Montgomery's Premier HVAC Experts Since 1983
            </span>
          </div>

          <div className="flex items-center gap-5">
            <a 
              href="https://www.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-accent transition-colors"
            >
              <span className="text-yellow-400 font-bold">★ 4.9</span> 
              <span className="text-slate-300 text-[10px] sm:text-xs">(800+ Google Reviews)</span>
            </a>
            <a 
              href="tel:3342649666" 
              className="flex items-center gap-1 font-bold text-accent hover:underline"
            >
              <Phone className="h-3.5 w-3.5" /> (334) 264-9666
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav 
        className={`w-full transition-all duration-300 ${
          scrolled 
            ? "fixed top-0 left-0 right-0 shadow-premium bg-white/95 backdrop-blur-md py-3" 
            : "bg-white py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          
          {/* SVG Premium Brand Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-primary flex items-center justify-center text-white shadow-md relative overflow-hidden group-hover:scale-105 transition-transform duration-300">
              {/* Flame and wind and drop composite SVG */}
              <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-2">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" className="hidden" />
                <path d="M12 2C7 2 7 8 7 10c0 3 2 5 5 8 3-3 5-5 5-8 0-2 0-8-5-8z" />
                <path d="M12 6c-2.5 0-2.5 4-2.5 5 0 1.5 1 2.5 2.5 4 1.5-1.5 2.5-2.5 2.5-4 0-1 0-5-2.5-5z" fill="currentColor" className="text-accent" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-primary leading-none uppercase">
                Luquire
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest mt-0.5">
                Air Conditioning & Plumbing
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {/* Home Link */}
            <Link
              href="/"
              className={`text-sm font-semibold hover:text-primary transition-colors ${
                pathname === "/" ? "text-primary border-b-2 border-primary/20 pb-0.5" : "text-slate-700"
              }`}
            >
              Home
            </Link>

            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setServicesDropdown(true)}
              onMouseLeave={() => setServicesDropdown(false)}
            >
              <button className={`flex items-center gap-1 text-sm font-semibold transition-colors py-2 ${
                pathname.startsWith("/services") ? "text-primary" : "text-slate-700 hover:text-primary"
              }`}>
                Services <ChevronDown className="h-4 w-4" />
              </button>

              <AnimatePresence>
                {servicesDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute left-0 mt-1 w-80 rounded-xl bg-white shadow-premium p-4 border border-slate-100 z-50 grid grid-cols-1 gap-2"
                  >
                    {services.map((svc) => (
                      <Link
                        key={svc.name}
                        href={svc.href}
                        className="flex gap-3 rounded-lg p-2.5 hover:bg-slate-50 transition-colors"
                      >
                        <div className="h-9 w-9 rounded-lg bg-primary/5 flex items-center justify-center text-primary">
                          <svc.icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-slate-800">{svc.name}</div>
                          <div className="text-[11px] text-slate-500">{svc.desc}</div>
                        </div>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.filter(link => link.href !== "/").map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold hover:text-primary transition-colors ${
                  pathname === link.href ? "text-primary border-b-2 border-primary/20 pb-0.5" : "text-slate-700"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Action CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={openBooking}
              className="flex items-center gap-1.5 bg-accent text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-accent-glow hover:bg-accent-dark active:scale-[0.98] transition-all hover:shadow-lg"
            >
              <Calendar className="h-4 w-4 animate-pulse-slow" /> Schedule Service
            </button>
          </div>

          {/* Mobile Hamburguer Toggle */}
          <div className="flex lg:hidden items-center gap-3">
            <a 
              href="tel:3342649666" 
              className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary"
              aria-label="Call Luquire"
            >
              <Phone className="h-4.5 w-4.5" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="h-9 w-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-slate-100 bg-white overflow-hidden absolute w-full left-0 shadow-lg z-30"
            >
              <div className="p-4 space-y-4">
                {/* Home Link (Mobile) */}
                <div className="flex flex-col gap-2">
                  <Link
                    href="/"
                    className={`text-sm font-bold p-2.5 rounded-lg hover:bg-slate-50 ${
                      pathname === "/" ? "text-primary bg-primary/5" : "text-slate-700"
                    }`}
                  >
                    Home
                  </Link>
                </div>

                {/* Services Section */}
                <div className="border-b border-slate-100 pb-3 mb-2">
                  <div className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2 pl-2">
                    Our Services
                  </div>
                  <div className="grid grid-cols-1 gap-2">
                    {services.map((svc) => (
                      <Link
                        key={svc.name}
                        href={svc.href}
                        className="flex items-center gap-3 rounded-lg p-2 hover:bg-slate-50 text-slate-700 text-sm font-semibold"
                      >
                        <div className="h-8 w-8 rounded-lg bg-primary/5 flex items-center justify-center text-primary">
                          <svc.icon className="h-4 w-4" />
                        </div>
                        <span>{svc.name}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Other Normal Links */}
                <div className="flex flex-col gap-2">
                  {navLinks.filter(link => link.href !== "/").map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`text-sm font-bold p-2.5 rounded-lg hover:bg-slate-50 ${
                        pathname === link.href ? "text-primary bg-primary/5" : "text-slate-700"
                      }`}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>

                {/* Mobile Direct Action button */}
                <button
                  onClick={openBooking}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-accent text-white py-3.5 font-bold shadow-accent-glow hover:bg-accent-dark transition-all text-sm mt-3"
                >
                  <Calendar className="h-4 w-4" /> Book Appointment
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

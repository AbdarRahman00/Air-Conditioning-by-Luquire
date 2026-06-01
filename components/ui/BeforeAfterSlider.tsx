"use client";

import React, { useState } from "react";
import { MoveHorizontal, ArrowRight, ShieldCheck, Sparkles, AlertCircle } from "lucide-react";

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX: number, containerRect: DOMRect) => {
    const x = clientX - containerRect.left;
    const percentage = Math.max(0, Math.min(100, (x / containerRect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const container = e.currentTarget.getBoundingClientRect();
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX, container);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging && e.buttons !== 1) return;
    const container = e.currentTarget.getBoundingClientRect();
    handleMove(e.clientX, container);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Metrics Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 text-center">
        <div className="bg-white rounded-2xl p-5 shadow-premium border border-slate-100">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Efficiency Boost</div>
          <div className="text-3xl font-black text-primary font-heading mt-1">+35% SEER</div>
          <div className="text-xs text-slate-500 mt-1">Lower monthly cooling bills</div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-premium border border-slate-100">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Airflow Volume</div>
          <div className="text-3xl font-black text-secondary font-heading mt-1">+40% CFM</div>
          <div className="text-xs text-slate-500 mt-1">Faster whole-home cooling</div>
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-premium border border-slate-100">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Noise Reduction</div>
          <div className="text-3xl font-black text-success font-heading mt-1">-18 Decibels</div>
          <div className="text-xs text-slate-500 mt-1">Whisper-quiet compressor cycle</div>
        </div>
      </div>

      {/* Main Interactive Comparison Container */}
      <div 
        className="relative h-[360px] md:h-[450px] w-full rounded-3xl overflow-hidden shadow-premium select-none cursor-ew-resize border border-slate-200 bg-slate-900"
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
      >
        {/* BEFORE CONTAINER (Underneath layer - Old rusty unit) */}
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-slate-800 to-slate-950 flex flex-col justify-between p-8 text-slate-400">
          <div className="flex justify-between items-start">
            <span className="bg-red-950/60 border border-red-500/30 text-red-400 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
              Before: Outdated 10 SEER System
            </span>
            <div className="text-right">
              <span className="text-xs font-bold text-red-400 block">Status: Critical Failure</span>
              <span className="text-[10px] text-slate-500">20+ years old compressor</span>
            </div>
          </div>

          {/* Graphical representation of old unit */}
          <div className="flex flex-col items-center justify-center flex-grow py-6 text-center opacity-65">
            <svg viewBox="0 0 24 24" className="h-28 w-28 text-slate-600 fill-none stroke-current stroke-1 animate-pulse mb-3">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M12 8v8M8 12h8" />
              <circle cx="12" cy="12" r="6" />
            </svg>
            <div className="flex items-center gap-1.5 text-xs text-red-400 bg-red-950/40 border border-red-900/40 px-3 py-1.5 rounded-lg max-w-sm">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>Rusted coils, dirty ductwork, high energy bills.</span>
            </div>
          </div>

          <div className="text-xs text-slate-500">
            Average Montgomery Summer Bill: **$390 / mo**
          </div>
        </div>

        {/* AFTER CONTAINER (Overlay layer - Sleek modern Carrier upgrade) */}
        <div 
          className="absolute inset-0 h-full overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-slate-900 flex flex-col justify-between p-8 text-white"
          style={{ width: `${sliderPosition}%` }}
        >
          {/* We must set a fixed width inside the child to prevent compression as the parent shrinks */}
          <div className="absolute inset-0 min-w-[320px] w-[800px] md:w-[900px] h-full flex flex-col justify-between p-8">
            <div className="flex justify-between items-start">
              <span className="bg-success/20 border border-success-light/30 text-success-light px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" /> After: Carrier High-Efficiency Install
              </span>
            </div>

            {/* Graphical representation of modern unit */}
            <div className="flex flex-col items-center justify-center flex-grow py-6 text-center">
              <svg viewBox="0 0 24 24" className="h-32 w-32 text-accent fill-none stroke-current stroke-1 animate-pulse-slow mb-3">
                <rect x="3" y="3" width="18" height="18" rx="3" className="stroke-white/40" />
                <circle cx="12" cy="12" r="8" className="stroke-accent" />
                {/* Fan Blades */}
                <path d="M12 4v16M4 12h16M7.5 7.5l9 9M16.5 7.5l-9 9" className="stroke-white" />
                <circle cx="12" cy="12" r="2.5" className="fill-primary stroke-white" />
              </svg>
              <div className="flex items-center gap-1.5 text-xs text-success-light bg-success/10 border border-success/20 px-4 py-2 rounded-xl">
                <ShieldCheck className="h-4.5 w-4.5" />
                <span>Pristine Carrier 18 SEER installation + complete warranty</span>
              </div>
            </div>

            <div className="text-xs text-slate-300">
              Average Montgomery Summer Bill: <strong className="text-white font-bold">$220 / mo (Saved 43%)</strong>
            </div>
          </div>
        </div>

        {/* DRAG HANDLE BAR */}
        <div 
          className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-10 w-10 rounded-full bg-white text-primary flex items-center justify-center shadow-lg border-2 border-primary active:scale-110 active:bg-primary active:text-white transition-all">
            <MoveHorizontal className="h-4.5 w-4.5" />
          </div>
        </div>
      </div>
    </div>
  );
}

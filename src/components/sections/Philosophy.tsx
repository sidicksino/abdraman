"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import { PHILOSOPHY } from "@/lib/constants";

export const Philosophy: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const sectionHeight = rect.height;
      const scrolledIntoSection = -rect.top;
      
      if (scrolledIntoSection < 0) {
        setActiveIndex(0);
        return;
      }

      // Divide scroll progress into 4 segments corresponding to the 4 pillars
      const totalSteps = PHILOSOPHY.length;
      const stepHeight = sectionHeight / totalSteps;
      const currentStep = Math.min(
        Math.floor(scrolledIntoSection / stepHeight),
        totalSteps - 1
      );

      if (currentStep >= 0 && currentStep < totalSteps) {
        setActiveIndex(currentStep);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-[350vh] bg-void">
      {/* Sticky viewport frame (pinned while scroll progresses) */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center px-6 md:px-12 py-16">
        
        {/* Large back glow shifting dynamically */}
        <div className="absolute inset-0 bg-radial-[circle_at_center,hsla(var(--accent-500),0.03)_0%,transparent_60%] z-0 pointer-events-none" />

        <div className="max-w-[1280px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
          
          {/* Left Column: Fixed Title & Progress Info */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <SectionHeader
              align="left"
              overline="METHODOLOGY"
              headline="Engineering Philosophy"
              subtitle="The engineering tenets I adhere to when laying out schemas, structuring directories, and launching servers."
              className="mb-0 md:mb-0"
            />
            
            {/* Staggered progress dot columns */}
            <div className="flex gap-3 mt-12 items-center select-none">
              {PHILOSOPHY.map((item, index) => (
                <div
                  key={item.number}
                  onClick={() => {
                    // Smooth scroll trigger
                    const container = containerRef.current;
                    if (!container) return;
                    const rect = container.getBoundingClientRect();
                    const absoluteTop = window.scrollY + rect.top;
                    const targetScroll = absoluteTop + (rect.height / PHILOSOPHY.length) * index + 10;
                    window.scrollTo({ top: targetScroll, behavior: "smooth" });
                  }}
                  className="group flex flex-col items-center gap-1 cursor-pointer"
                >
                  <span className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                    index === activeIndex
                      ? "bg-accent-500 scale-110"
                      : "bg-bg-elevated border border-border-default hover:border-accent-500"
                  }`} />
                  <span className={`font-mono text-[9px] font-bold ${
                    index === activeIndex ? "text-accent-300" : "text-text-ghost"
                  }`}>
                    {item.number}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Dynamic slide-in viewport */}
          <div className="lg:col-span-7 min-h-[220px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as any }}
                className="flex flex-col gap-6"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xl font-bold text-accent-500">
                    {PHILOSOPHY[activeIndex].number}
                  </span>
                  <div className="h-[1px] w-12 bg-accent-500/50" />
                  <span className="font-mono text-xs uppercase font-bold text-text-tertiary tracking-wider">
                    GUIDING PRINCIPLE
                  </span>
                </div>
                
                <h3 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight leading-none">
                  {PHILOSOPHY[activeIndex].title}
                </h3>
                
                <p className="text-base md:text-lg text-text-secondary leading-relaxed max-w-xl font-light">
                  {PHILOSOPHY[activeIndex].description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Philosophy;

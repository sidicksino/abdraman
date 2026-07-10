"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import Card from "../ui/Card";
import TechPill from "../ui/TechPill";
import { EXPERIENCE } from "@/lib/constants";

export const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of timeline component
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  // Scale timeline height based on scroll progress
  const scaleY = useTransform(scrollYProgress, [0, 0.95], [0, 1]);

  return (
    <section id="journey" className="relative py-24 bg-void px-6 md:px-12">
      <div className="max-w-[1280px] w-full mx-auto relative z-10">
        
        <SectionHeader
          overline="JOURNEY"
          headline="Experience & Education"
          subtitle="A history of software engineering assignments, system deployments, and computer science degrees."
        />

        {/* Timeline Container */}
        <div ref={containerRef} className="relative mt-20 max-w-[1000px] mx-auto min-h-[600px]">
          
          {/* Vertical Track Line (Centered on Desktop, Left on Mobile) */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-border-subtle -translate-x-[1px]" />
          
          {/* Active Progress Line (Centered on Desktop, Left on Mobile) */}
          <motion.div
            style={{ scaleY, transformOrigin: "top" }}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-accent-500 -translate-x-[1px] z-10"
          />

          <div className="flex flex-col gap-16">
            {EXPERIENCE.map((item, index) => {
              const isWork = item.type === "work";
              const isEven = index % 2 === 0;

              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
                >
                  
                  {/* Timeline bullet dot (Fades in) */}
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.4, delay: 0.15 }}
                    className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-void border-2 border-accent-500 -translate-x-1/2 top-6 z-20 flex items-center justify-center"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-500 animate-ping" />
                  </motion.div>

                  {/* Left Column Spacer (Desktop alignment) */}
                  <div
                    className={`hidden md:block md:col-span-5 ${
                      isEven ? "md:order-1 text-right" : "md:order-3 text-left"
                    }`}
                  >
                    {/* Just display date on opposite side for desktop look */}
                    <span className="font-mono text-sm font-bold text-accent-300">
                      {item.period}
                    </span>
                  </div>

                  {/* Card Container */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 25 : -25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as any }}
                    className={`col-span-1 pl-10 md:pl-0 md:col-span-7 ${
                      isEven ? "md:order-3 md:pl-10" : "md:order-1 md:pr-10"
                    }`}
                  >
                    <Card className="bg-bg-elevated/40 border-border-subtle p-6 hover:border-border-default transition-all duration-300">
                      {/* Top Meta info row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <div className="flex items-center gap-2">
                          {isWork ? (
                            <Briefcase size={16} className="text-accent-500" />
                          ) : (
                            <GraduationCap size={16} className="text-accent-500" />
                          )}
                          <span className="font-mono text-xs font-bold text-text-tertiary">
                            {isWork ? "WORK EXPERIENCE" : "EDUCATION"}
                          </span>
                        </div>
                        {/* Mobile date indicator */}
                        <span className="md:hidden font-mono text-xs font-bold text-accent-300">
                          {item.period}
                        </span>
                      </div>

                      {/* Header */}
                      <h4 className="text-xl font-bold text-text-primary mb-1">
                        {item.title}
                      </h4>
                      <h5 className="text-sm font-semibold text-accent-300 mb-4">
                        {item.organization}
                      </h5>

                      {/* Bullet Description */}
                      <ul className="flex flex-col gap-2.5 mb-6 text-sm text-text-secondary list-disc pl-4 leading-relaxed font-light">
                        {item.description.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>

                      {/* Associated Stack Tags */}
                      {item.technologies && item.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border-subtle">
                          {item.technologies.map((tech) => (
                            <TechPill key={tech} className="text-[10px] py-1 px-3">
                              {tech}
                            </TechPill>
                          ))}
                        </div>
                      )}

                    </Card>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;

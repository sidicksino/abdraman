"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Smartphone, Server, Database } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import Card from "../ui/Card";
import TechPill from "../ui/TechPill";
import { PROJECTS } from "@/lib/constants";

export const Projects: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "mobile":
        return <Smartphone size={14} />;
      case "backend":
        return <Server size={14} />;
      default:
        return <Database size={14} />;
    }
  };

  return (
    <section id="work" className="relative py-24 bg-void px-6 md:px-12">
      <div className="max-w-[1280px] w-full mx-auto relative z-10">
        
        <SectionHeader
          overline="WORK"
          headline="Selected Projects"
          subtitle="A handpicked collection of client applications, scalable interfaces, and data infrastructure projects."
        />

        <div className="flex flex-col gap-24 md:gap-32 mt-16">
          {PROJECTS.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
              >
                
                {/* Text column (Alternates grid orders) */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as any }}
                  className={`lg:col-span-6 flex flex-col items-start ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  {/* Category Pill */}
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-bg-elevated border border-border-subtle text-accent-300 mb-6">
                    {getCategoryIcon(project.category)}
                    {project.categoryLabel}
                  </span>

                  {/* Title */}
                  <h3 className="text-3xl md:text-4xl font-bold text-text-primary mb-4 tracking-tight leading-tight">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-secondary leading-relaxed mb-6 font-light">
                    {project.description}
                  </p>

                  {/* Tech pills */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech) => (
                      <TechPill key={tech}>{tech}</TechPill>
                    ))}
                  </div>

                  {/* Actions Link */}
                  <a
                    href={project.link}
                    className="group inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-wider uppercase text-accent-500 hover:text-accent-300 transition-colors"
                  >
                    <span>Inspect Case Study</span>
                    <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>

                </motion.div>

                {/* Visual Mockup column (Alternates grid orders) */}
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }}
                  className={`lg:col-span-6 flex justify-center ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Card
                    hoverEffect={false}
                    className="relative w-full aspect-[4/3] rounded-3xl bg-bg-elevated/40 border-border-subtle overflow-hidden flex items-center justify-center p-6 group hover:border-accent-500/20 transition-colors duration-500"
                  >
                    {/* Simulated background depth gradients */}
                    <div className="absolute inset-0 bg-radial-[circle_at_center,hsla(var(--accent-500),0.05)_0%,transparent_70%] z-0" />
                    
                    {/* Simulated Display Bezel (Apple Style Mockup) */}
                    <div className="relative w-11/12 h-11/12 rounded-2xl border border-border-default bg-void shadow-2xl overflow-hidden flex flex-col z-10 transition-transform duration-700 group-hover:scale-[1.02] group-hover:rotate-1">
                      
                      {/* Bezel Titlebar */}
                      <div className="w-full h-8 bg-bg-elevated border-b border-border-subtle flex items-center px-4 gap-1.5 select-none">
                        <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                        <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                        <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
                        <span className="text-[10px] font-mono text-text-tertiary ml-4">
                          system_dashboard.log
                        </span>
                      </div>

                      {/* Display Screen Body Content */}
                      <div className="flex-1 p-6 font-mono text-xs text-text-secondary flex flex-col justify-between relative">
                        <div className="flex flex-col gap-1.5 text-text-tertiary select-none">
                          <div>&gt; initialize client connection ...</div>
                          <div className="text-success">&gt; connect success [status=200]</div>
                        </div>

                        {/* Centered Visual Element */}
                        <div className="w-full h-1/2 flex items-center justify-center">
                          <svg className="w-16 h-16 text-text-ghost animate-pulse" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                            <line x1="8" y1="21" x2="16" y2="21" />
                            <line x1="12" y1="17" x2="12" y2="21" />
                          </svg>
                        </div>

                        <div className="flex justify-between border-t border-border-subtle pt-4 select-none">
                          <span className="text-accent-300 font-bold uppercase tracking-wider text-[10px]">
                            {project.title}
                          </span>
                          <span className="text-text-tertiary text-[10px]">
                            VERSION 1.0.4
                          </span>
                        </div>
                      </div>

                    </div>
                  </Card>
                </motion.div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Projects;

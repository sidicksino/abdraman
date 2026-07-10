"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Zap, GraduationCap, Terminal, Award, Rocket } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import Card from "../ui/Card";
import { TIMELINE_CARDS } from "@/lib/constants";

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // We track the scroll progress of this container to animate horizontal slide
  const { scrollYProgress } = useScroll({
    target: sectionRef,
  });

  // Calculate transform for horizontal scroll on desktop
  // Pin duration spans 4 times the viewport height for comfortable scroll spacing
  const x = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "-60%"]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "zap":
        return <Zap className="text-accent-500" size={24} />;
      case "graduation-cap":
        return <GraduationCap className="text-accent-500" size={24} />;
      case "terminal":
        return <Terminal className="text-accent-500" size={24} />;
      case "award":
        return <Award className="text-accent-500" size={24} />;
      case "rocket":
        return <Rocket className="text-accent-500" size={24} />;
      default:
        return <Zap className="text-accent-500" size={24} />;
    }
  };

  return (
    <div ref={sectionRef} className="relative min-h-[250vh] bg-void">
      {/* Sticky Inner container */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center px-6 md:px-12 py-16">
        
        {/* Section Title */}
        <div className="max-w-[1280px] w-full mx-auto mb-10 z-20">
          <SectionHeader
            align="left"
            overline="ABOUT"
            headline="The Journey Behind the Code"
            subtitle="How my academic background and engineering roles shaped my current approach to software architecture."
            className="mb-0 md:mb-0"
          />
        </div>

        {/* Desktop Horizontal Timeline Track */}
        <div className="hidden lg:block relative w-full overflow-visible z-10 mt-6">
          <motion.div style={{ x }} className="flex gap-8 w-max pl-[10%]">
            {TIMELINE_CARDS.map((card, i) => (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="w-[360px] flex flex-col relative"
              >
                {/* Connecting horizontal line */}
                {i < TIMELINE_CARDS.length - 1 && (
                  <div className="absolute top-8 left-[240px] w-[180px] h-[1px] bg-border-default z-0" />
                )}

                <Card className="flex flex-col h-full bg-bg-elevated/40 backdrop-blur-md relative z-10">
                  {/* Top Row Icon badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-full bg-accent-subtle flex items-center justify-center">
                      {getIcon(card.icon)}
                    </div>
                    <span className="font-mono text-xs font-bold text-accent-300 bg-bg-surface px-3 py-1 rounded-full">
                      {card.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-text-primary mb-3">
                    {card.title}
                  </h3>

                  <p className="text-sm text-text-secondary leading-relaxed">
                    {card.content}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile / Tablet Vertical Timeline Stack */}
        <div className="lg:hidden w-full max-w-[600px] mx-auto overflow-y-auto max-h-[50vh] flex flex-col gap-6 pr-2 z-10 mt-4">
          {TIMELINE_CARDS.map((card, i) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Card className="flex flex-col bg-bg-elevated/50 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent-subtle flex items-center justify-center">
                      {getIcon(card.icon)}
                    </div>
                    <h3 className="text-lg font-bold text-text-primary">
                      {card.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-bold text-accent-300">
                    {card.year}
                  </span>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {card.content}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default About;

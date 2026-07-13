"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  overline: string;
  headline: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  overline,
  headline,
  subtitle,
  className,
  align = "center",
}) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number], // ease-out
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10% 0px" }}
      className={cn(
        "mb-16 md:mb-20 flex flex-col",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      <motion.span
        variants={itemVariants}
        className="font-mono text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-accent-500 mb-3"
      >
        {overline}
      </motion.span>
      
      <motion.h2
        variants={itemVariants}
        className="text-3xl md:text-4xl lg:text-5xl font-black text-text-primary tracking-tight leading-tight max-w-3xl"
      >
        {headline}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={itemVariants}
          className="mt-4 text-base md:text-lg text-text-secondary max-w-2xl font-light leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
};

export default SectionHeader;

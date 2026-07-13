"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import GridBackground from "../effects/GridBackground";
import GradientOrbs from "../effects/GradientOrbs";
import FloatingIcons from "../effects/FloatingIcons";

export const Hero: React.FC = () => {
  const scrollToAbout = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document
      .getElementById("about")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-void px-6 md:px-12 z-10"
    >
      {/* Background patterns */}
      <GridBackground />
      <GradientOrbs />

      <div className="max-w-[1280px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10">
        
        {/* Left Content Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start select-text text-left"
        >
          {/* Overline */}
          <motion.span
            variants={itemVariants}
            className="font-mono text-xs md:text-sm font-semibold uppercase tracking-[0.25em] text-accent-500 mb-4"
          >
            HELLO, I&apos;M
          </motion.span>

          {/* Name Display */}
          {/* Name Display */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-text-primary tracking-tighter leading-[1.05] mb-6 flex flex-col">
            <motion.span variants={itemVariants} className="text-text-primary">
              Abdraman
            </motion.span>
            <motion.span 
              variants={itemVariants} 
              className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 via-accent-300 to-indigo-400"
            >
              Ibrahim Nassour
            </motion.span>
          </h1>

          {/* Subtitle */}
          <motion.h2
            variants={itemVariants}
            className="text-xl md:text-2xl font-light text-text-secondary tracking-wide mb-4"
          >
            Software Engineer
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-text-tertiary leading-relaxed max-w-[480px] mb-8"
          >
            Building reliable digital products with React Native, Node.js, and modern databases.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-8">
            <a
              href="#about"
              onClick={scrollToAbout}
              className="inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:ring-offset-2 focus:ring-offset-void select-none active:scale-[0.98] bg-accent-500 text-white hover:bg-accent-600 shadow-md shadow-accent-500/10 hover:shadow-accent-500/25 px-8 py-3.5 text-sm md:text-base border border-accent-500"
            >
              More About Me
            </a>
            <a
              href="/cv.pdf"
              download
              className="inline-flex items-center justify-center gap-2 font-medium transition-all duration-300 rounded-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:ring-offset-2 focus:ring-offset-void select-none active:scale-[0.98] bg-transparent text-text-primary border border-border-default hover:border-accent-500 hover:text-accent-300 px-8 py-3.5 text-sm md:text-base"
            >
              <Download size={16} />
              <span>Download CV</span>
            </a>
          </motion.div>

          {/* Social Row */}
          <motion.div variants={itemVariants} className="flex items-center gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="text-text-tertiary hover:text-accent-500 transition-colors duration-300"
              aria-label="GitHub Profile"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="text-text-tertiary hover:text-accent-500 transition-colors duration-300"
              aria-label="LinkedIn Profile"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="text-text-tertiary hover:text-accent-500 transition-colors duration-300"
              aria-label="Twitter Profile"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="text-text-tertiary hover:text-accent-500 transition-colors duration-300"
              aria-label="Instagram Profile"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Visual Portrait Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.5 }}
          className="lg:col-span-5 relative w-full aspect-[4/5] max-w-md mx-auto lg:max-w-none flex items-center justify-center"
        >
          {/* Frame/Outer glow background */}
          <div className="absolute inset-0 bg-radial-[circle,hsla(217,92%,60%,0.12)_0%,transparent_70%] z-0" />

          {/* Orbiting Icons layer */}
          <FloatingIcons />

          {/* Stylized workspace composite image with modern frame design */}
          <div className="relative w-11/12 h-11/12 rounded-3xl overflow-hidden border border-border-default bg-bg-elevated shadow-2xl flex flex-col justify-end group z-20">
            {/* Visual gradient overlays to shade bottom for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent z-10" />

            {/* Actual portrait of Abdraman */}
            <div className="absolute inset-0 w-full h-full z-0 opacity-90 group-hover:scale-[1.03] transition-transform duration-700">
              <Image
                src="/images/hero/hero.png"
                alt="Abdraman Ibrahim Nassour"
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Captions - Styled with semi-transparent glass panel at the bottom */}
            <div className="relative z-20 p-6 glass-card border-x-0 border-b-0 border-t border-border-subtle rounded-t-2xl">
              <div className="font-mono text-[10px] text-accent-300 font-semibold tracking-wider uppercase mb-1">
                ENGINEERING WORKSPACE
              </div>
              <h3 className="text-base md:text-lg font-bold text-text-primary tracking-tight">
                Reliable Digital Architectures
              </h3>
              <p className="text-[11px] text-text-secondary mt-1 max-w-[280px]">
                React Native components syncing continuously with node database layers.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Down Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60 z-10">
        <span className="font-mono text-[10px] uppercase font-bold tracking-widest text-text-tertiary select-none">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="text-accent-500"
        >
          <ArrowDown size={16} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

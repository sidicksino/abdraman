"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, FileText, ArrowUpRight } from "lucide-react";
import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="relative py-32 bg-void px-6 md:px-12 overflow-hidden">
      {/* Dynamic bottom light source */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-radial-[circle,hsla(217,92%,60%,0.05)_0%,transparent_70%] z-0 pointer-events-none" />

      <div className="max-w-[1280px] w-full mx-auto text-center relative z-10 flex flex-col items-center">
        
        <SectionHeader
          overline="CONNECT"
          headline="Ready to Build Something Great?"
          subtitle="I'm always open to discussing new mobile apps, backend systems, database performance, or joining your product teams."
        />

        {/* Large email marquee highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="my-10"
        >
          <a
            href="mailto:hello@abdraman.dev"
            className="group flex items-center gap-2 md:gap-4 text-2xl md:text-5xl font-black text-text-primary hover:text-accent-500 transition-colors duration-300 font-mono tracking-tighter"
          >
            <span>hello@abdraman.dev</span>
            <ArrowUpRight className="text-text-tertiary group-hover:text-accent-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
          </a>
        </motion.div>

        {/* Primary and secondary button links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 items-center mb-16 w-full sm:w-auto"
        >
          <Button href="mailto:hello@abdraman.dev" variant="primary" className="gap-2 w-full sm:w-auto" isMagnetic>
            <Mail size={16} />
            <span>Send Email</span>
          </Button>
          
          <Button href="#" variant="secondary" className="gap-2 w-full sm:w-auto">
            <FileText size={16} />
            <span>Download Resume</span>
          </Button>
        </motion.div>

        {/* Social platform list */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center gap-8 border-t border-border-subtle pt-12 w-full max-w-md justify-center"
        >
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-text-tertiary hover:text-accent-500 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
            <span>GitHub</span>
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-text-tertiary hover:text-accent-500 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
            <span>LinkedIn</span>
          </a>

          <a
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-text-tertiary hover:text-accent-500 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
            <span>Twitter</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;

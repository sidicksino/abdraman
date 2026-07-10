"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Button from "../ui/Button";

export const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Stack", href: "#stack" },
    { label: "Work", href: "#work" },
    { label: "Journey", href: "#journey" },
    { label: "Philosophy", href: "#philosophy" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-500 h-18 md:h-20 flex items-center px-6 md:px-12",
        isScrolled ? "glass-nav shadow-lg" : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between">
        {/* Monogram Logo */}
        <a href="#home" className="group flex items-center gap-1.5 focus:outline-none">
          <span className="font-mono text-xl md:text-2xl font-black tracking-tighter text-accent-500 transition-transform duration-300 group-hover:scale-105">
            AIN
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-500 group-hover:animate-ping" />
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-300 relative py-1 focus:outline-none focus:text-text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Column */}
        <div className="hidden lg:flex items-center gap-4">
          <Button href="#contact" variant="primary" className="py-2.5 px-6 text-sm" isMagnetic>
            Let's Talk
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-text-secondary hover:text-text-primary focus:outline-none cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as any }}
            className="fixed inset-0 top-[72px] md:top-[80px] bg-void/98 backdrop-blur-lg z-40 lg:hidden flex flex-col p-8 border-t border-border-subtle"
          >
            <nav className="flex flex-col gap-6 my-auto items-center">
              {navLinks.map((link, i) => (
                <motion.a
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-bold text-text-secondary hover:text-text-primary transition-colors focus:outline-none"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: navLinks.length * 0.05 + 0.1 }}
              className="mt-auto flex flex-col gap-4 items-center"
            >
              <Button
                href="#contact"
                variant="primary"
                onClick={() => setIsOpen(false)}
                className="w-full max-w-xs py-3"
              >
                Let's Talk
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navigation;

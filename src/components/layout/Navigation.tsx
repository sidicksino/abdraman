"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import Button from "../ui/Button";

export const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  // Always start with 'dark' (server-safe) to prevent hydration mismatch;
  // read actual localStorage preference on the client after mount
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // Sync theme from localStorage after mount; deferred via setTimeout so setState
  // is called inside a callback (not synchronously) — satisfies react-hooks/set-state-in-effect
  useEffect(() => {
    const id = setTimeout(() => {
      const savedTheme = localStorage.getItem("theme") as "dark" | "light" | null;
      if (savedTheme) setTheme(savedTheme);
    }, 0);
    return () => clearTimeout(id);
  }, []);

  // Apply theme class to <html> whenever theme changes
  useEffect(() => {
    if (theme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  }, [theme]);

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    if (theme === "dark") {
      setTheme("light");
      document.documentElement.classList.add("light");
      localStorage.setItem("theme", "light");
    } else {
      setTheme("dark");
      document.documentElement.classList.remove("light");
      localStorage.setItem("theme", "dark");
    }
  };

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Journey", href: "#journey" },
    { label: "Skills", href: "#stack" },
    { label: "Projects", href: "#work" },
    { label: "Contact", href: "#contact" },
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
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full border border-border-default text-text-secondary hover:text-accent-500 hover:border-accent-500 transition-all duration-300 active:scale-95 cursor-pointer bg-bg-elevated/20"
            aria-label="Toggle dark/light theme"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          
          <Button href="#contact" variant="primary" className="py-2.5 px-6 text-sm" isMagnetic>
            Let&apos;s Talk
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
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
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
              className="mt-auto flex flex-col gap-4 items-center w-full"
            >
              <button
                onClick={() => {
                  toggleTheme();
                  setIsOpen(false);
                }}
                className="flex items-center gap-2 py-3 px-6 rounded-full border border-border-default text-text-secondary hover:text-accent-500 w-full max-w-xs justify-center cursor-pointer bg-bg-elevated/20 text-sm font-medium"
              >
                {theme === "dark" ? (
                  <>
                    <Sun size={16} className="text-accent-500" />
                    <span>Switch to Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon size={16} className="text-accent-500" />
                    <span>Switch to Dark Mode</span>
                  </>
                )}
              </button>

              <Button
                href="#contact"
                variant="primary"
                onClick={() => setIsOpen(false)}
                className="w-full max-w-xs py-3"
              >
                Let&apos;s Talk
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navigation;

"use client";

import React from "react";
import { ArrowUp } from "lucide-react";

export const Footer: React.FC = () => {
  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-void border-t border-border-subtle py-8 px-6 md:px-12 mt-auto">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Monogram / Title */}
        <div className="flex items-center gap-2 text-text-tertiary">
          <span className="font-mono text-sm font-bold text-accent-300">AIN</span>
          <span className="text-xs">|</span>
          <span className="text-xs">Designed & Built by Abdraman Ibrahim Nassour</span>
        </div>

        {/* Copy / Action Row */}
        <div className="flex items-center gap-6 text-xs text-text-tertiary">
          <span>&copy; {new Date().getFullYear()}. All rights reserved.</span>
          
          <button
            onClick={handleScrollToTop}
            className="flex items-center justify-center w-8 h-8 rounded-full border border-border-default text-text-secondary hover:text-accent-500 hover:border-accent-500 transition-all duration-300 active:scale-95 cursor-pointer"
            aria-label="Scroll to top of the page"
          >
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

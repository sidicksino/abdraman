"use client";

import React from "react";

export const GridBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {/* Animated infinite grid */}
      <div className="hero-grid absolute inset-0 animate-grid-shift" />
      
      {/* Radial overlay to blend grid at edges */}
      <div className="absolute inset-0 bg-radial-[circle_at_center,transparent_20%,hsl(var(--bg-void))_80%]" />
    </div>
  );
};

export default GridBackground;

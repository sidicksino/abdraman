"use client";

import React from "react";
import { motion } from "framer-motion";

export const GradientOrbs: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Orb 1: Accent Violet/Blue */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, -60, 40, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[10%] left-[20%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full bg-radial-[circle,hsla(217,92%,60%,0.08)_0%,transparent_70%] filter blur-[80px] md:blur-[120px]"
      />

      {/* Orb 2: Secondary Indigo */}
      <motion.div
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 50, -40, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[20%] right-[10%] w-[250px] md:w-[500px] h-[250px] md:h-[500px] rounded-full bg-radial-[circle,hsla(240,80%,65%,0.06)_0%,transparent_70%] filter blur-[60px] md:blur-[100px]"
      />
    </div>
  );
};

export default GradientOrbs;

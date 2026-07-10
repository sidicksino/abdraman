"use client";

import React from "react";
import { motion } from "framer-motion";
import { Database, Hexagon, Leaf, Smartphone } from "lucide-react";

export const FloatingIcons: React.FC = () => {
  const icons = [
    {
      Component: Smartphone,
      color: "text-accent-500",
      label: "React Native",
      top: "10%",
      left: "15%",
      duration: 5,
      delay: 0,
      range: [0, -15, 10, 0],
    },
    {
      Component: Hexagon,
      color: "text-success",
      label: "Node.js",
      top: "25%",
      right: "10%",
      duration: 6,
      delay: 1,
      range: [0, 12, -8, 0],
    },
    {
      Component: Leaf,
      color: "text-emerald-500",
      label: "MongoDB",
      bottom: "30%",
      left: "8%",
      duration: 7,
      delay: 0.5,
      range: [0, -8, 15, 0],
    },
    {
      Component: Database,
      color: "text-blue-400",
      label: "MySQL",
      bottom: "20%",
      right: "20%",
      duration: 5.5,
      delay: 1.5,
      range: [0, 10, -12, 0],
    },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      {icons.map((item, index) => (
        <motion.div
          key={index}
          style={{
            position: "absolute",
            top: item.top,
            left: item.left,
            right: item.right,
            bottom: item.bottom,
          }}
          animate={{
            y: item.range,
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            delay: item.delay,
            ease: "easeInOut",
          }}
          className="hidden md:flex flex-col items-center gap-1.5 p-3 rounded-2xl glass-pill shadow-lg shadow-void/40 backdrop-blur-md"
        >
          <item.Component className={item.color} size={28} />
          <span className="font-mono text-[10px] uppercase font-bold tracking-wider text-text-tertiary select-none">
            {item.label}
          </span>
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingIcons;

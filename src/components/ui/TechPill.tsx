"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface TechPillProps extends React.HTMLAttributes<HTMLSpanElement> {
  isActive?: boolean;
}

export const TechPill: React.FC<TechPillProps> = ({
  className,
  isActive = false,
  children,
  ...props
}) => {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border select-none cursor-default",
        isActive
          ? "bg-accent-subtle border-accent-500 text-accent-300 shadow-md shadow-accent-500/5"
          : "bg-bg-elevated/40 border-border-subtle text-text-secondary hover:border-accent-500 hover:text-accent-300 hover:bg-accent-subtle",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};

export default TechPill;

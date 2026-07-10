"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "elevated" | "glass" | "void";
  hoverEffect?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "glass", hoverEffect = true, children, ...props }, ref) => {
    const baseStyles = "rounded-2xl p-6 md:p-8 transition-all duration-500 border border-border-subtle";
    
    const variants = {
      glass: "glass-card",
      elevated: "bg-bg-elevated border-border-default",
      void: "bg-void border-border-subtle",
    };

    const hoverStyle = hoverEffect
      ? "hover:border-border-default hover:-translate-y-1 hover:shadow-lg hover:shadow-void/50"
      : "";

    return (
      <div
        ref={ref}
        className={cn(baseStyles, variants[variant], hoverStyle, className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";
export default Card;

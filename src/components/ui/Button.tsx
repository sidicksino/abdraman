"use client";

import React, { useRef, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  href?: string;
  isMagnetic?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", href, isMagnetic = false, children, ...props }, ref) => {
    const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement | null>(null);
    const [coords, setCoords] = useState({ x: 0, y: 0 });
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
      if (!isMagnetic || !buttonRef.current || window.matchMedia("(hover: none)").matches) return;

      const handleMouseMove = (e: MouseEvent) => {
        const el = buttonRef.current;
        if (!el) return;

        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        // Calculate magnetic boundary (e.g. within 60px of the button)
        const distance = Math.sqrt(x * x + y * y);
        const threshold = 80;

        if (distance < threshold) {
          setCoords({ x: x * 0.35, y: y * 0.35 });
          setIsHovered(true);
        } else {
          setCoords({ x: 0, y: 0 });
          setIsHovered(false);
        }
      };

      const handleMouseLeave = () => {
        setCoords({ x: 0, y: 0 });
        setIsHovered(false);
      };

      window.addEventListener("mousemove", handleMouseMove);
      buttonRef.current.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        if (buttonRef.current) {
          buttonRef.current.removeEventListener("mouseleave", handleMouseLeave);
        }
      };
    }, [isMagnetic]);

    const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent-500/50 focus:ring-offset-2 focus:ring-offset-void select-none active:scale-[0.98]";
    
    const variants = {
      primary: "bg-accent-500 text-white hover:bg-accent-600 shadow-md shadow-accent-500/10 hover:shadow-accent-500/25 px-8 py-3.5 text-sm md:text-base border border-accent-500",
      secondary: "bg-transparent text-text-primary border border-border-default hover:border-accent-500 hover:text-accent-300 px-8 py-3.5 text-sm md:text-base",
      ghost: "bg-transparent text-text-secondary hover:text-text-primary hover:bg-bg-elevated px-4 py-2 text-sm",
    };

    const style = isMagnetic && isHovered
      ? { transform: `translate3d(${coords.x}px, ${coords.y}px, 0)` }
      : undefined;

    const classNames = cn(baseStyles, variants[variant], className);

    if (href) {
      return (
        <a
          href={href}
          className={classNames}
          style={style}
          ref={buttonRef as React.Ref<HTMLAnchorElement>}
        >
          {children}
        </a>
      );
    }

    return (
      <button
        ref={(node) => {
          buttonRef.current = node;
          if (typeof ref === "function") {
            ref(node);
          } else if (ref) {
            ref.current = node;
          }
        }}
        className={classNames}
        style={style}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;

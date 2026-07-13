"use client";

import React, { useEffect, useState } from "react";

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  // Always start false (server-safe) — update after mount to avoid hydration mismatch
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check hover support and show cursor; deferred via setTimeout to satisfy
    // react-hooks/set-state-in-effect (setState is in a callback, not the effect body)
    const id = setTimeout(() => {
      if (!window.matchMedia("(hover: none)").matches) {
        setIsVisible(true);
      }
    }, 0);

    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Expand cursor size when hovering buttons, anchors, or interactive tags
      const isInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("button") ||
        target.closest("a") ||
        target.classList.contains("interactive") ||
        target.closest(".interactive");

      setIsHovered(!!isInteractive);
    };

    window.addEventListener("mousemove", updatePosition);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      clearTimeout(id);
      window.removeEventListener("mousemove", updatePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="custom-cursor hidden md:block"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        transform: `translate(-50%, -50%) scale(${isHovered ? 2.5 : 1})`,
        backgroundColor: isHovered ? "rgba(59, 130, 246, 0.12)" : "hsl(var(--accent-500))",
        border: isHovered ? "1.5px solid hsl(var(--accent-500))" : "none",
        width: "12px",
        height: "12px",
        borderRadius: "50%",
        position: "fixed",
        pointerEvents: "none",
        zIndex: 9999,
        transition: "transform 0.15s var(--ease-out), background-color 0.15s, border 0.15s",
      }}
    />
  );
};

export default CustomCursor;

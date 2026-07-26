"use client";

import React, { useEffect, useState } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

export const CustomCursor: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  // Position motion values
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth physics spring for outer trailing ring
  const ringX = useSpring(mouseX, { stiffness: 450, damping: 28 });
  const ringY = useSpring(mouseY, { stiffness: 450, damping: 28 });

  useEffect(() => {
    // Disable on touch devices
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      // Check if mouse is hovering over interactive element
      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive =
          target.closest("button") ||
          target.closest("a") ||
          target.closest("input") ||
          target.closest("textarea") ||
          target.closest('[role="button"]') ||
          target.closest(".interactive-hover");

        setIsHovered(!!isInteractive);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Spring-Lagged Aura Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99] rounded-full border border-accent/60 bg-accent/5 backdrop-blur-[1px] shadow-[0_0_15px_rgba(139,92,246,0.4)]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovered ? 48 : isClicking ? 24 : 32,
          height: isHovered ? 48 : isClicking ? 24 : 32,
          borderColor: isHovered ? "#06b6d4" : "rgba(139,92,246,0.6)",
          backgroundColor: isHovered ? "rgba(6,182,212,0.1)" : "rgba(139,92,246,0.05)",
          scale: isClicking ? 0.85 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 25 }}
      />

      {/* Instant Core Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[100] w-2 h-2 rounded-full bg-accent-cyan shadow-[0_0_10px_#06b6d4]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isClicking ? 0.5 : isHovered ? 1.5 : 1,
          backgroundColor: isHovered ? "#38bdf8" : "#06b6d4",
        }}
        transition={{ duration: 0.1 }}
      />
    </>
  );
};

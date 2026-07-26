"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  
  // Apply physics spring smoothing to scroll bar filling
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-accent via-accent-cyan to-accent-blue origin-left z-[100] shadow-[0_0_12px_rgba(139,92,246,0.8)] pointer-events-none"
      style={{ scaleX }}
    />
  );
};

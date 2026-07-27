"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileText, Download, ExternalLink, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface CVButtonProps {
  variant?: "hero" | "navbar" | "about" | "footer";
  className?: string;
  showIcon?: boolean;
}

export const CVButton = ({
  variant = "hero",
  className,
  showIcon = true,
}: CVButtonProps) => {
  const cvUrl = "https://drive.google.com/file/d/1tsFAh_E2qMP1FzHO3a_T-bpTGFnT_sQ4/view?usp=sharing";

  const handleCVClick = () => {
    // 1. Send instant Telegram Notification via API Route
    try {
      fetch("/api/notify-cv", { method: "POST" }).catch((err) =>
        console.error("Telegram notification fetch error:", err)
      );
    } catch (e) {
      console.error(e);
    }

    // 2. Google Analytics Event Tracking (if GA script exists)
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "cv_download", {
        event_category: "Engagement",
        event_label: cvUrl,
        value: 1,
      });
    }
  };

  if (variant === "navbar") {
    return (
      <motion.a
        href={cvUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleCVClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "relative group inline-flex items-center gap-2 px-4 py-2 rounded-full font-display text-xs uppercase tracking-widest font-bold text-white overflow-hidden transition-all duration-300 border border-accent/40 bg-accent/20 hover:bg-accent/30 hover:border-accent hover:shadow-[0_0_20px_rgba(124,58,237,0.5)]",
          className
        )}
      >
        {/* Animated Shine Effect */}
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
        
        {/* Pulsing indicator dot */}
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan"></span>
        </span>

        <span className="relative z-10 flex items-center gap-1.5">
          <span>CV</span>
          {showIcon && (
            <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300 text-accent-cyan" />
          )}
        </span>
      </motion.a>
    );
  }

  if (variant === "about") {
    return (
      <motion.a
        href={cvUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleCVClick}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className={cn(
          "relative group inline-flex items-center justify-center gap-3 px-6 py-3 rounded-xl bg-gradient-to-r from-accent/20 via-accent-cyan/15 to-accent/20 border border-accent/30 hover:border-accent-cyan/60 text-text-primary font-display font-semibold uppercase tracking-wider text-sm overflow-hidden shadow-[0_0_15px_rgba(124,58,237,0.15)] hover:shadow-[0_0_25px_rgba(6,182,212,0.35)] transition-all duration-300",
          className
        )}
      >
        {/* Animated Background Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent-cyan/20 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
        
        {/* Sliding Shine Beam */}
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />

        <FileText className="w-4 h-4 text-accent-cyan group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300 z-10" />
        <span className="z-10 text-white group-hover:text-accent-cyan transition-colors duration-300">
          View & Download Resume / CV
        </span>
        <ExternalLink className="w-4 h-4 text-text-secondary group-hover:text-accent-glow group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 z-10" />
      </motion.a>
    );
  }

  if (variant === "footer") {
    return (
      <motion.a
        href={cvUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleCVClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={cn(
          "inline-flex items-center gap-2 text-sm text-accent-glow hover:text-accent-cyan transition-colors duration-300 font-mono group",
          className
        )}
      >
        <FileText className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
        <span className="underline underline-offset-4 decoration-accent/40 group-hover:decoration-accent-cyan">
          Curriculum Vitae (CV)
        </span>
        <ExternalLink className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-transform" />
      </motion.a>
    );
  }

  // Default "hero" variant - Full Featured Premium Animated Button
  return (
    <motion.a
      href={cvUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleCVClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className={cn(
        "relative group inline-flex items-center justify-center p-[2px] rounded-full overflow-hidden shadow-[0_0_25px_rgba(124,58,237,0.35)] hover:shadow-[0_0_35px_rgba(6,182,212,0.6)] transition-all duration-500 select-none cursor-pointer",
        className
      )}
    >
      {/* 1. Continuous Rotating Animated Gradient Border Ring */}
      <span className="absolute inset-[-1000%] animate-[spin_4s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#7c3aed_0%,#06b6d4_50%,#7c3aed_100%)] opacity-80 group-hover:opacity-100 group-hover:animate-[spin_2s_linear_infinite] transition-all" />

      {/* 2. Inner Button Container */}
      <span className="relative z-10 flex items-center justify-center gap-2.5 px-8 py-3 rounded-full bg-bg-deep/90 backdrop-blur-md text-white font-display text-xs uppercase tracking-widest font-semibold transition-all duration-300 group-hover:bg-bg-deep/75">
        {/* Glowing Sparkle Icon */}
        <Sparkles className="w-4 h-4 text-accent-cyan animate-pulse group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300" />
        
        {/* Text */}
        <span className="bg-gradient-to-r from-white via-text-primary to-accent-glow bg-clip-text group-hover:text-white transition-all">
          View Resume (CV)
        </span>

        {/* Action Icon */}
        <ExternalLink className="w-4 h-4 text-accent-glow group-hover:text-accent-cyan group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />

        {/* 3. Sliding Light Beam Overlay */}
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
      </span>
    </motion.a>
  );
};

"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowDown, Sparkles, Cpu } from "lucide-react";
import { Github, Linkedin, PythonIcon, FastAPIIcon } from "@/components/ui/Icons";
import { Button } from "@/components/ui/Button";
import { NeuralNetworkBackground } from "@/components/ui/NeuralNetworkBackground";
import { CVButton } from "@/components/ui/CVButton";

const roles = [
  "Python & AI Developer",
  "AI Agent Specialist",
  "Backend & API Architect",
  "FastAPI & Python Engineer"
];

export const HeroSection = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  // 3D Tilt state for photo container
  const [tilt, setTilt] = useState({ x: 0, y: 0, glowX: 50, glowY: 50 });

  const handleMouseMovePhoto = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;

    const glowX = (x / rect.width) * 100;
    const glowY = (y / rect.height) * 100;

    setTilt({ x: rotateX, y: rotateY, glowX, glowY });
  };

  const handleMouseLeavePhoto = () => {
    setTilt({ x: 0, y: 0, glowX: 50, glowY: 50 });
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = roles[roleIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullText) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          return;
        }
      }

      timer = setTimeout(handleTyping, typingSpeed);
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, typingSpeed]);

  const scrollToAbout = () => {
    const aboutElem = document.getElementById("about");
    if (aboutElem) {
      aboutElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden grid-bg-pattern">
      {/* Interactive Neural Network Canvas Background */}
      <NeuralNetworkBackground />

      {/* Decorative Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-accent/10 rounded-full blur-[100px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] bg-accent-cyan/10 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: "1s" }} />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Side: Vertical text "Python & AI DEVELOPER" */}
        <div className="hidden md:flex md:col-span-1 flex-col items-center justify-center gap-6 h-full select-none md:order-1">
          <div className="w-[1px] h-16 bg-border-subtle/40" />
          <span className="font-display text-text-secondary/20 text-2xl font-bold uppercase tracking-[15px] rotate-270 origin-center whitespace-nowrap">
            Python & AI DEVELOPER
          </span>
          <div className="w-[1px] h-16 bg-border-subtle/40" />
        </div>

        {/* Center Left Content: Photo Container with 3D Tilt & Floating Badges */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="col-span-12 md:col-span-5 relative flex items-center justify-center select-none order-1 md:order-2 perspective-1000"
        >
          {/* Floating Tech Badge 1: Top-Left (Python) */}
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [-2, 2, -2] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -top-3 -left-2 md:-top-5 md:-left-6 z-30 flex items-center gap-2 px-3 py-1.5 rounded-xl glass-panel border border-accent/30 bg-black/60 shadow-[0_0_20px_rgba(55,118,171,0.25)] text-text-primary text-xs font-mono select-none"
          >
            <div className="p-1 rounded-lg bg-[#3776AB]/20 text-[#3776AB]">
              <PythonIcon size={16} />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold tracking-wider text-white">Python 3.12</span>
              <span className="text-[8px] text-text-secondary">Core Engine</span>
            </div>
          </motion.div>

          {/* Floating Tech Badge 2: Top-Right (AI Agents) */}
          <motion.div
            animate={{ y: [0, 10, 0], rotate: [2, -2, 2] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
            className="absolute -top-3 -right-2 md:-top-5 md:-right-6 z-30 flex items-center gap-2 px-3 py-1.5 rounded-xl glass-panel border border-accent-violet/40 bg-black/60 shadow-[0_0_20px_rgba(139,92,246,0.3)] text-text-primary text-xs font-mono select-none"
          >
            <div className="p-1 rounded-lg bg-accent/20 text-accent-glow">
              <Sparkles size={15} />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold tracking-wider text-white">AI Agents</span>
              <span className="text-[8px] text-accent-cyan">LLM & RAG</span>
            </div>
          </motion.div>

          {/* Floating Tech Badge 3: Bottom-Right (FastAPI) */}
          <motion.div
            animate={{ y: [0, -12, 0], rotate: [-1, 3, -1] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-20 -right-3 md:bottom-24 md:-right-8 z-30 flex items-center gap-2 px-3 py-1.5 rounded-xl glass-panel border border-emerald-500/30 bg-black/60 shadow-[0_0_20px_rgba(5,150,105,0.25)] text-text-primary text-xs font-mono select-none"
          >
            <div className="p-1 rounded-lg bg-emerald-500/20 text-emerald-400">
              <FastAPIIcon size={15} />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold tracking-wider text-white">FastAPI</span>
              <span className="text-[8px] text-emerald-400">Async APIs</span>
            </div>
          </motion.div>

          {/* Floating Tech Badge 4: Mid-Left (Backend Architecture) */}
          <motion.div
            animate={{ y: [0, 8, 0], rotate: [1, -2, 1] }}
            transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut", delay: 1.5 }}
            className="absolute bottom-32 -left-3 md:bottom-36 md:-left-8 z-30 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl glass-panel border border-accent-cyan/30 bg-black/60 shadow-[0_0_20px_rgba(6,182,212,0.25)] text-text-primary text-xs font-mono select-none"
          >
            <div className="p-1 rounded-lg bg-accent-cyan/20 text-accent-cyan">
              <Cpu size={15} />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold tracking-wider text-white">Backend</span>
              <span className="text-[8px] text-text-secondary">Microservices</span>
            </div>
          </motion.div>

          {/* 3D Tilt Photo Container */}
          <div
            onMouseMove={handleMouseMovePhoto}
            onMouseLeave={handleMouseLeavePhoto}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              transition: "transform 0.15s ease-out",
            }}
            className="relative w-full h-[380px] md:h-[500px] rounded-2xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] group cursor-pointer"
          >
            {/* Dynamic Spotlight Glow */}
            <div
              className="absolute inset-0 z-15 pointer-events-none transition-opacity duration-300 opacity-60 group-hover:opacity-100"
              style={{
                background: `radial-gradient(500px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(139,92,246,0.2), transparent 70%)`,
              }}
            />

            {/* Gradients to fade photo edges into the background color */}
            <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-bg via-transparent to-transparent z-10 hidden md:block" />

            <img
              src="/images/myimage.png"
              alt="Kamal Salah Sroor"
              className="w-full h-full object-cover object-top filter grayscale opacity-60 group-hover:opacity-90 group-hover:grayscale-0 transition-all duration-700 ease-in-out scale-100 group-hover:scale-105"
            />

            {/* Floating Pill Overlay */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] glass-panel rounded-xl p-3 flex items-center justify-between gap-3 z-20 shadow-xl border border-white/5 backdrop-blur-md">
              <p className="text-[10px] md:text-xxs text-text-secondary font-medium tracking-wide leading-tight">
                "Orchestrated scalable backends and API architecture for 25+ enterprise platforms."
              </p>
              <div className="flex -space-x-2 overflow-hidden flex-shrink-0">
                {[
                  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&auto=format&fit=crop&q=80",
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&auto=format&fit=crop&q=80",
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&auto=format&fit=crop&q=80",
                ].map((url, i) => (
                  <img
                    key={i}
                    className="inline-block h-5 w-5 rounded-full ring-1 ring-[#0A0A0F] object-cover"
                    src={url}
                    alt="Client Avatar"
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Center Right Content: Main Headline & Intro */}
        <div className="col-span-12 md:col-span-5 relative z-20 flex flex-col justify-center items-start gap-5 order-2 md:order-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-1 w-full"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/10 text-accent-glow font-mono text-[9px] md:text-[10px] uppercase tracking-wider mb-3 w-fit select-none animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-ping" />
              <span>Current Focus: Python, FastAPI & AI Agents</span>
            </div>
            <span className="font-mono text-xs text-text-secondary/60 tracking-widest block uppercase">
              .../Welcome to my portal ...
            </span>
            
            {/* Overlapping Typography Name Style */}
            <div className="relative w-full select-none mt-2">
              {/* KAMAL - Bold high-visibility gray overlapping */}
              <h2 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl tracking-wider text-text-secondary md:-ml-28 uppercase leading-none">
                Kamal
              </h2>
              {/* SROOR - Huge white overlapping */}
              <h1 className="font-display font-black text-6xl md:text-8xl lg:text-9xl tracking-tighter text-white md:-ml-12 uppercase leading-none mt-1 text-glow-violet">
                Sroor
              </h1>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="h-8 font-mono text-sm md:text-base text-accent-cyan font-bold tracking-wider"
          >
            &gt; {currentText}
            <span className="animate-ping">|</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="max-w-xl text-text-secondary text-sm md:text-base leading-relaxed"
          >
            My goal is to write clean, maintainable code that enhances the development process and makes coding enjoyable through structured and thoughtful practices. Specializing in high-performance databases, multi-tenant SaaS environments, and modern AI Agent integrations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-2 flex flex-wrap items-center gap-4"
          >
            <CVButton variant="hero" />
            <Button
              variant="glass"
              className="rounded-full px-8 py-3 border-white/20 hover:border-accent hover:shadow-[0_0_15px_rgba(124,58,237,0.3)] transition-all duration-300 font-display uppercase tracking-widest text-xs"
              onClick={scrollToAbout}
            >
              Portfolio
            </Button>
          </motion.div>
        </div>

        {/* Right Side: Social Media Icons (Capsule vertical layout) */}
        <div className="col-span-12 md:col-span-1 flex md:flex-col items-center justify-center gap-6 h-full md:border-l border-border-subtle/50 md:pl-6 py-6 z-10 order-3 md:order-4">
          <span className="hidden md:block font-mono text-xxs text-text-secondary rotate-90 whitespace-nowrap mb-6 tracking-widest">
            CONNECT
          </span>
          <div className="flex md:flex-col items-center gap-3 bg-black/40 border border-border-subtle/20 rounded-full md:rounded-2xl p-2 md:py-4 md:px-2 shadow-lg shadow-black/60">
            <a
              href="https://github.com/kamalsroor1"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-black/60 border border-border-subtle/10 flex items-center justify-center text-text-secondary hover:text-accent-glow hover:border-accent/40 transition-all duration-300 hover:scale-105"
            >
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/kamal-sroor/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-black/60 border border-border-subtle/10 flex items-center justify-center text-text-secondary hover:text-accent-glow hover:border-accent/40 transition-all duration-300 hover:scale-105"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://wa.me/201012316954"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-black/60 border border-border-subtle/10 flex items-center justify-center text-text-secondary hover:text-accent-glow hover:border-accent/40 transition-all duration-300 hover:scale-105"
              title="Chat on WhatsApp"
            >
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.863-9.73.001-2.597-1.002-5.037-2.824-6.86C16.69 2.19 14.254 1.187 11.66 1.187 6.223 1.187 1.8 5.558 1.797 10.92c-.001 1.638.455 3.242 1.32 4.673l-.99 3.612 3.93-.999zM17.07 14.73c-.273-.137-1.62-.8-1.87-.892-.252-.093-.437-.138-.62.138-.182.274-.707.892-.867 1.077-.16.183-.32.206-.593.069-.272-.138-1.15-.424-2.19-1.354-.809-.722-1.354-1.616-1.513-1.89-.16-.273-.016-.421.12-.558.123-.122.273-.32.41-.48.136-.16.182-.273.272-.455.09-.183.046-.343-.023-.48-.068-.138-.62-1.496-.85-2.043-.223-.538-.49-.464-.67-.464-.176 0-.377-.009-.578-.009s-.527.076-.803.376c-.276.3-.1.152-1.15 1.153-.276.3-.59.74-.79 1.12-.2.378-.024.71.113.935.138.225.263.398.414.56l5.72 5.093s.32.206.59.07c.27-.138 1.62-.8 1.87-.89z"/>
              </svg>
            </a>
            <a
              href="mailto:kamal.s.sroor@gmail.com"
              className="w-10 h-10 rounded-xl bg-black/60 border border-border-subtle/10 flex items-center justify-center text-text-secondary hover:text-accent-glow hover:border-accent/40 transition-all duration-300 hover:scale-105"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>

      {/* Animated Arrow Down at the bottom */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer" onClick={scrollToAbout}>
        <span className="font-mono text-xxs text-text-secondary tracking-widest uppercase">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-accent"
        >
          <ArrowDown size={18} />
        </motion.div>
      </div>
    </section>
  );
};

"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Layers, Zap, ShieldCheck, Cpu } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

const statsData = [
  {
    id: "experience",
    to: 6,
    decimals: 0,
    prefix: "",
    suffix: "+",
    label: "Years Experience",
    sublabel: "Senior Backend & AI Systems Engineer",
    icon: Briefcase,
    color: "from-purple-500 to-indigo-500",
    shadow: "shadow-[0_0_25px_rgba(124,58,237,0.25)]",
    border: "group-hover:border-accent/50",
  },
  {
    id: "projects",
    to: 25,
    decimals: 0,
    prefix: "",
    suffix: "+",
    label: "Enterprise Projects",
    sublabel: "Scalable SaaS, Medical & E-Commerce",
    icon: Layers,
    color: "from-cyan-500 to-blue-500",
    shadow: "shadow-[0_0_25px_rgba(6,182,212,0.25)]",
    border: "group-hover:border-accent-cyan/50",
  },
  {
    id: "requests",
    to: 10,
    decimals: 0,
    prefix: "",
    suffix: "M+",
    label: "Daily API Requests",
    sublabel: "High-Concurrency Async Pipelines",
    icon: Zap,
    color: "from-emerald-400 to-teal-500",
    shadow: "shadow-[0_0_25px_rgba(5,150,105,0.25)]",
    border: "group-hover:border-emerald-500/50",
  },
  {
    id: "uptime",
    to: 99.9,
    decimals: 1,
    prefix: "",
    suffix: "%",
    label: "Production Uptime",
    sublabel: "Fault-Tolerant Microservices & Redis",
    icon: ShieldCheck,
    color: "from-amber-400 to-orange-500",
    shadow: "shadow-[0_0_25px_rgba(245,158,11,0.25)]",
    border: "group-hover:border-amber-500/50",
  },
];

export const StatsCounterSection = () => {
  return (
    <section className="relative py-16 px-6 border-b border-border-subtle bg-bg-deep/40 overflow-hidden">
      {/* Subtle Ambient Glow Backgrounds */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent-cyan/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {statsData.map((stat, index) => {
            const IconComponent = stat.icon;

            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`group relative p-6 rounded-2xl glass-panel border border-white/10 ${stat.border} transition-all duration-500 hover:${stat.shadow} backdrop-blur-md flex flex-col justify-between overflow-hidden cursor-default`}
              >
                {/* Background Shimmer Beam on Hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />

                {/* Top Row: Icon & Status Dot */}
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-white/5 border border-white/10 text-white group-hover:bg-accent/20 group-hover:border-accent/30 group-hover:text-accent-cyan transition-all duration-300`}>
                    <IconComponent className="w-6 h-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300" />
                  </div>
                  <span className="flex h-2.5 w-2.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-cyan" />
                  </span>
                </div>

                {/* Counter Number */}
                <div className="flex flex-col gap-1 my-2">
                  <div className="font-display font-black text-4xl sm:text-5xl tracking-tight text-white group-hover:text-glow-violet transition-all duration-300">
                    <AnimatedCounter
                      from={0}
                      to={stat.to}
                      decimals={stat.decimals}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                      duration={2.2}
                    />
                  </div>
                  
                  {/* Label */}
                  <h3 className="font-display font-bold text-sm uppercase tracking-wider text-text-primary mt-1">
                    {stat.label}
                  </h3>

                  {/* Sublabel */}
                  <p className="font-sans text-xs text-text-secondary font-medium leading-relaxed">
                    {stat.sublabel}
                  </p>
                </div>

                {/* Bottom Decorative Line */}
                <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-border-subtle to-transparent mt-4 group-hover:via-accent-cyan transition-all duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

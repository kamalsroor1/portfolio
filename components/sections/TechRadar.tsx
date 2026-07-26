"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, ShieldCheck, Zap, Layers, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";

interface TechNode {
  id: string;
  name: string;
  category: "backend" | "db" | "devops" | "frontend";
  ring: "adopt" | "trial" | "assess" | "tools";
  level: string; // e.g. "95% Mastery"
  desc: string;
  experience: string; // e.g. "6+ Yrs"
}

const techItems: TechNode[] = [
  // Adopt / Core
  { id: "python", name: "Python 3.12", category: "backend", ring: "adopt", level: "95% Core", desc: "Primary backend language for async services, AI models, and APIs.", experience: "6+ Yrs" },
  { id: "fastapi", name: "FastAPI", category: "backend", ring: "adopt", level: "95% Core", desc: "High-performance async REST/WebSocket microservices.", experience: "4+ Yrs" },
  { id: "postgres", name: "PostgreSQL", category: "db", ring: "adopt", level: "90% Core", desc: "Complex queries, JSONB indexing, and database partitioning.", experience: "6+ Yrs" },
  { id: "redis", name: "Redis", category: "db", ring: "adopt", level: "90% Core", desc: "Distributed caching, pub/sub messaging, and atomic locks.", experience: "5+ Yrs" },
  { id: "laravel", name: "Laravel / PHP", category: "backend", ring: "adopt", level: "92% Core", desc: "Enterprise backend architecture and ORM data pipelines.", experience: "5+ Yrs" },

  // Trial / Active
  { id: "ai-agents", name: "AI Agents & RAG", category: "backend", ring: "trial", level: "88% Active", desc: "Autonomous agentic workflows, function calling, and vector retrieval.", experience: "2+ Yrs" },
  { id: "nextjs", name: "Next.js 15", category: "frontend", ring: "trial", level: "85% Active", desc: "Server Components, App Router, and SSR web architectures.", experience: "3+ Yrs" },
  { id: "react", name: "React 19", category: "frontend", ring: "trial", level: "88% Active", desc: "Modern frontend state management, hooks, and dynamic UIs.", experience: "5+ Yrs" },
  { id: "docker", name: "Docker", category: "devops", ring: "trial", level: "88% Active", desc: "Containerized application deployment and compose environments.", experience: "4+ Yrs" },

  // Assess / Exploration
  { id: "langchain", name: "LangChain & LlamaIndex", category: "backend", ring: "assess", level: "82% Advanced", desc: "Complex LLM orchestration and document RAG pipelines.", experience: "2+ Yrs" },
  { id: "vectordb", name: "Pinecone / Chroma", category: "db", ring: "assess", level: "80% Advanced", desc: "Vector similarity search and embeddings indexing.", experience: "2+ Yrs" },

  // Tools & Infra
  { id: "cicd", name: "GitHub Actions", category: "devops", ring: "tools", level: "85% Utility", desc: "Automated test pipelines, staging builds, and deployment.", experience: "4+ Yrs" },
  { id: "linux", name: "Linux / Nginx", category: "devops", ring: "tools", level: "90% Utility", desc: "Server administration, reverse proxying, and SSL configs.", experience: "6+ Yrs" },
];

export const TechRadar: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeItem, setActiveItem] = useState<TechNode | null>(techItems[0]);

  const categories = [
    { label: "All Domains", value: "all" },
    { label: "Backend & AI", value: "backend" },
    { label: "Databases & Storage", value: "db" },
    { label: "DevOps & Cloud", value: "devops" },
    { label: "Frontend", value: "frontend" },
  ];

  const filteredItems = techItems.filter((item) =>
    selectedCategory === "all" ? true : item.category === selectedCategory
  );

  const getRingBadge = (ring: TechNode["ring"]) => {
    switch (ring) {
      case "adopt":
        return { label: "ADOPT / CORE", color: "text-[#39d353] border-[#39d353]/40 bg-[#0e4429]/40" };
      case "trial":
        return { label: "TRIAL / ACTIVE", color: "text-accent-cyan border-accent-cyan/40 bg-accent-cyan/10" };
      case "assess":
        return { label: "ASSESS / ADVANCED", color: "text-accent-glow border-accent/40 bg-accent/20" };
      case "tools":
        return { label: "TOOLS & INFRA", color: "text-blue-400 border-blue-400/40 bg-blue-500/10" };
    }
  };

  return (
    <section id="tech-radar" className="py-20 relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <SectionHeader
          marker="Interactive Radar"
          title="Technology Radar & Mastery Matrix"
          description="Explore my production technology adoption, active frameworks, and engineering tools."
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 select-none">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all duration-300 ${
                selectedCategory === cat.value
                  ? "bg-accent/20 text-accent-cyan border border-accent-cyan/40 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                  : "bg-black/40 text-text-secondary hover:text-white border border-white/5 hover:border-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Visual Radar Container */}
          <div className="lg:col-span-7 flex justify-center">
            <Card
              hoverable={false}
              className="p-6 md:p-10 w-full max-w-[500px] aspect-square relative rounded-full border border-accent/20 bg-black/60 backdrop-blur-2xl flex items-center justify-center shadow-[0_0_50px_rgba(139,92,246,0.1)] overflow-hidden"
            >
              {/* Concentric Radar Rings */}
              <div className="absolute inset-4 rounded-full border border-white/5 pointer-events-none" />
              <div className="absolute inset-16 rounded-full border border-white/10 border-dashed pointer-events-none" />
              <div className="absolute inset-28 rounded-full border border-accent/20 pointer-events-none" />
              <div className="absolute inset-40 rounded-full border border-accent-cyan/30 pointer-events-none" />

              {/* Radar Crosshairs */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-full h-[1px] bg-white/5" />
                <div className="h-full w-[1px] bg-white/5" />
              </div>

              {/* Rotating Radar Sweep Beam */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-tr from-accent/20 via-transparent to-transparent pointer-events-none origin-center"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              />

              {/* Radar Center Glowing Core */}
              <div className="z-10 w-16 h-16 rounded-full bg-accent/20 border border-accent-cyan/60 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                <Cpu size={24} className="text-accent-cyan animate-pulse" />
              </div>

              {/* Positioned Radar Tech Nodes */}
              <div className="absolute inset-0 p-6 flex items-center justify-center z-20">
                {filteredItems.map((item, index) => {
                  const total = filteredItems.length;
                  const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
                  
                  // Radius distance based on ring category
                  let radiusPercent = 42;
                  if (item.ring === "adopt") radiusPercent = 22;
                  if (item.ring === "trial") radiusPercent = 32;
                  if (item.ring === "assess") radiusPercent = 38;
                  if (item.ring === "tools") radiusPercent = 44;

                  const x = Math.cos(angle) * radiusPercent;
                  const y = Math.sin(angle) * radiusPercent;

                  const isSelected = activeItem?.id === item.id;

                  return (
                    <motion.button
                      key={item.id}
                      onClick={() => setActiveItem(item)}
                      onMouseEnter={() => setActiveItem(item)}
                      style={{
                        left: `calc(50% + ${x}%)`,
                        top: `calc(50% + ${y}%)`,
                      }}
                      className={`absolute transform -translate-x-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                        isSelected
                          ? "bg-accent-cyan text-black shadow-[0_0_15px_#06b6d4] scale-110 z-30 font-extrabold"
                          : "bg-black/80 text-text-secondary border border-white/10 hover:border-accent-cyan hover:text-white hover:scale-105 z-20"
                      }`}
                      whileHover={{ scale: 1.15 }}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          item.ring === "adopt"
                            ? "bg-[#39d353]"
                            : item.ring === "trial"
                            ? "bg-accent-cyan"
                            : "bg-accent"
                        }`}
                      />
                      {item.name}
                    </motion.button>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Selected Item Details Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {activeItem && (
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="p-6 md:p-8 border border-accent/30 bg-black/80 backdrop-blur-xl relative overflow-hidden">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${
                          getRingBadge(activeItem.ring).color
                        }`}
                      >
                        {getRingBadge(activeItem.ring).label}
                      </span>
                      <span className="text-xs font-mono text-text-secondary flex items-center gap-1">
                        <Zap size={12} className="text-accent-cyan" /> {activeItem.experience} Exp
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-text-primary mb-2 font-display">
                      {activeItem.name}
                    </h3>

                    <p className="text-sm text-text-secondary leading-relaxed mb-6">
                      {activeItem.desc}
                    </p>

                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                      <span className="text-xs font-mono text-text-secondary">Production Proficiency:</span>
                      <span className="text-xs font-mono font-bold text-accent-cyan">
                        {activeItem.level}
                      </span>
                    </div>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

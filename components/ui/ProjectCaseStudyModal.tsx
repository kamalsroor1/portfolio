"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, CheckCircle2, AlertCircle, Cpu, Calendar, Tag } from "lucide-react";
import { Github } from "@/components/ui/Icons";
import { Project } from "@/data/projects";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

interface ModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectCaseStudyModal: React.FC<ModalProps> = ({ project, onClose }) => {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [project]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-6 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl bg-[#0b0e14] border border-white/15 rounded-2xl shadow-[0_0_50px_rgba(139,92,246,0.2)] overflow-hidden z-10 my-auto max-h-[90vh] flex flex-col"
        >
          {/* Top Header Bar */}
          <div className="flex items-center justify-between p-6 border-b border-white/10 bg-white/5">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-accent/20 text-accent-cyan border border-accent/40">
                {project.category}
              </span>
              <span className="text-xs font-mono text-text-secondary flex items-center gap-1">
                <Calendar size={12} /> {project.year}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-text-secondary hover:text-white border border-white/10 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-6 md:p-8 overflow-y-auto space-y-6 text-text-primary leading-relaxed">
            {/* Title & Short Tagline */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold font-display text-white mb-2">
                {project.title}
              </h2>
              <p className="text-sm md:text-base text-text-secondary">
                {project.shortDescription}
              </p>
            </div>

            {/* Links Bar */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-accent text-white font-mono text-xs font-bold hover:bg-accent-glow transition-all duration-300 flex items-center gap-1.5 shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                >
                  Visit Live Project <ExternalLink size={14} />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-mono text-xs font-bold transition-all duration-300 flex items-center gap-1.5"
                >
                  View Source Code <Github size={14} />
                </a>
              )}
            </div>

            {/* Problem & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {/* Problem Statement */}
              <div className="p-5 rounded-2xl bg-red-950/20 border border-red-500/20">
                <div className="flex items-center gap-2 text-red-400 font-mono text-xs font-bold uppercase tracking-wider mb-2">
                  <AlertCircle size={15} /> Problem Statement
                </div>
                <p className="text-xs md:text-sm text-text-secondary leading-relaxed">
                  {project.problem}
                </p>
              </div>

              {/* System Architecture Solution */}
              <div className="p-5 rounded-2xl bg-accent/10 border border-accent/20">
                <div className="flex items-center gap-2 text-accent-cyan font-mono text-xs font-bold uppercase tracking-wider mb-2">
                  <Cpu size={15} /> Technical Architecture
                </div>
                <p className="text-xs md:text-sm text-text-secondary leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key Outcomes & Metrics */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-text-secondary mb-3 flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-accent-cyan" /> Key Outcomes & Performance Metrics
              </h4>
              <div className="space-y-2">
                {project.results.map((result, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-white/5 border border-white/5 flex items-start gap-2.5 text-xs md:text-sm text-text-primary"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan mt-2 flex-shrink-0" />
                    <span>{result}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Full Tech Stack */}
            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-text-secondary mb-3 flex items-center gap-1.5">
                <Tag size={14} className="text-accent" /> Tech Stack & Tools Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Badge key={tech} variant="outline" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

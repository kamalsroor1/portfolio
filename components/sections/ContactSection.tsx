"use client";

import React from "react";
import { motion } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Github, Linkedin } from "@/components/ui/Icons";
import { Mail, MapPin, ArrowUpRight } from "lucide-react";

export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-6 relative bg-bg-deep/50 overflow-hidden border-b border-border-subtle">
      {/* Background ambient glows */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[300px] h-[300px] bg-accent-cyan/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <SectionHeader
          marker="Contact us"
          title="Get In Touch"
          description="Have an enterprise system migration, SaaS architecture question, or an AI project in mind? Let's connect directly."
        />

        <div className="max-w-5xl mx-auto flex flex-col gap-12">
          {/* Main Headline & Statement */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center flex flex-col items-center gap-4 max-w-2xl mx-auto"
          >
            <h3 className="text-3xl md:text-4xl font-display font-bold uppercase tracking-wide text-text-primary leading-tight">
              Let's build something remarkable together.
            </h3>
            <p className="text-text-secondary text-sm md:text-base leading-relaxed">
              I welcome direct communication for technical consulting, backend optimizations, full-stack builds, or AI Agent integrations. Feel free to reach out via WhatsApp or Email.
            </p>
          </motion.div>

          {/* Direct Communication Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* WhatsApp Card */}
            <motion.a
              href="https://wa.me/201012316954"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="block group"
            >
              <Card className="h-full p-8 border-border-subtle/60 bg-black/40 hover:bg-black/60 hover:border-emerald-500/50 hover:shadow-[0_0_30px_rgba(16,185,129,0.2)] transition-all duration-300 flex flex-col justify-between gap-6 relative overflow-hidden">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.863-9.73.001-2.597-1.002-5.037-2.824-6.86C16.69 2.19 14.254 1.187 11.66 1.187 6.223 1.187 1.8 5.558 1.797 10.92c-.001 1.638.455 3.242 1.32 4.673l-.99 3.612 3.93-.999zM17.07 14.73c-.273-.137-1.62-.8-1.87-.892-.252-.093-.437-.138-.62.138-.182.274-.707.892-.867 1.077-.16.183-.32.206-.593.069-.272-.138-1.15-.424-2.19-1.354-.809-.722-1.354-1.616-1.513-1.89-.16-.273-.016-.421.12-.558.123-.122.273-.32.41-.48.136-.16.182-.273.272-.455.09-.183.046-.343-.023-.48-.068-.138-.62-1.496-.85-2.043-.223-.538-.49-.464-.67-.464-.176 0-.377-.009-.578-.009s-.527.076-.803.376c-.276.3-.1.152-1.15 1.153-.276.3-.59.74-.79 1.12-.2.378-.024.71.113.935.138.225.263.398.414.56l5.72 5.093s.32.206.59.07c.27-.138 1.62-.8 1.87-.89z"/>
                    </svg>
                  </div>
                  <span className="p-2 rounded-lg bg-white/5 text-text-secondary group-hover:text-emerald-400 group-hover:bg-emerald-500/10 transition-colors">
                    <ArrowUpRight size={20} />
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-emerald-400 uppercase tracking-wider font-bold">
                    // WhatsApp Chat
                  </span>
                  <h4 className="text-xl font-bold font-display uppercase tracking-wide text-text-primary group-hover:text-emerald-400 transition-colors">
                    +20 101 231 6954
                  </h4>
                  <p className="text-text-secondary text-xs mt-1 leading-relaxed">
                    Instant message response. Typically available during standard Cairo business hours.
                  </p>
                </div>
              </Card>
            </motion.a>

            {/* Email Card */}
            <motion.a
              href="mailto:kamal.s.sroor@gmail.com"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="block group"
            >
              <Card className="h-full p-8 border-border-subtle/60 bg-black/40 hover:bg-black/60 hover:border-accent/50 hover:shadow-[0_0_30px_rgba(139,92,246,0.25)] transition-all duration-300 flex flex-col justify-between gap-6 relative overflow-hidden">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent-glow group-hover:scale-110 transition-transform duration-300">
                    <Mail size={24} />
                  </div>
                  <span className="p-2 rounded-lg bg-white/5 text-text-secondary group-hover:text-accent-glow group-hover:bg-accent/10 transition-colors">
                    <ArrowUpRight size={20} />
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-accent-glow uppercase tracking-wider font-bold">
                    // Direct Email
                  </span>
                  <h4 className="text-xl font-bold font-display uppercase tracking-wide text-text-primary group-hover:text-accent-glow transition-colors truncate">
                    kamal.s.sroor@gmail.com
                  </h4>
                  <p className="text-text-secondary text-xs mt-1 leading-relaxed">
                    Send detailed project requirements or consulting inquiries. Replied within 24 hours.
                  </p>
                </div>
              </Card>
            </motion.a>
          </div>

          {/* Social Profiles & Quick Info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-border-subtle/40">
            <a
              href="https://github.com/kamalsroor1"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl glass-panel border border-white/5 hover:border-accent/40 hover:bg-black/60 transition-all duration-300 group"
            >
              <div className="p-2.5 rounded-lg bg-white/5 text-text-secondary group-hover:text-white transition-colors">
                <Github size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-text-primary group-hover:text-accent-glow transition-colors">GitHub Profile</span>
                <span className="text-[10px] font-mono text-text-secondary">@kamalsroor1</span>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/kamal-sroor/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-4 rounded-xl glass-panel border border-white/5 hover:border-accent/40 hover:bg-black/60 transition-all duration-300 group"
            >
              <div className="p-2.5 rounded-lg bg-white/5 text-text-secondary group-hover:text-[#0A66C2] transition-colors">
                <Linkedin size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-text-primary group-hover:text-accent-glow transition-colors">LinkedIn Network</span>
                <span className="text-[10px] font-mono text-text-secondary">Kamal Sroor</span>
              </div>
            </a>

            <div className="flex items-center gap-3 p-4 rounded-xl glass-panel border border-white/5">
              <div className="p-2.5 rounded-lg bg-white/5 text-accent-cyan">
                <MapPin size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-text-primary">Location</span>
                <span className="text-[10px] font-mono text-text-secondary">Cairo, Egypt (UTC+3)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

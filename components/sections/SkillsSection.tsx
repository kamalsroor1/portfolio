"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Briefcase, Calendar, Sparkles } from "lucide-react";

interface Job {
  period: string;
  company: string;
  role: string;
  description: string;
  stack: string[];
}

const workExperience: Job[] = [
  {
    period: "Jun 2025 – Jun 2026",
    company: "E2E County",
    role: "Senior Backend Engineer",
    description: "Architected migration of a legacy Zend Framework 1 monolith to Laravel (30+ modules, 650+ tables). Designed an AI-assisted test automation pipeline using Postman for 1,600+ API endpoints, cutting test-authoring time by 90% and reducing regression cycles by 40%.",
    stack: ["Laravel", "PHP", "Zend Framework", "PostgreSQL", "AI Prompting", "Postman"]
  },
  {
    period: "Aug 2023 – Jun 2025",
    company: "Ibtikarat (ابتكارات)",
    role: "Senior Backend Engineer",
    description: "Spearheaded backend architecture for Saudi government digital transformation projects, scaling to 10k+ daily active users at 99.99% uptime. Developed a Multi-tenant SaaS core with Laravel and Livewire, integrating 5+ government APIs.",
    stack: ["Laravel", "Livewire", "PHP", "MySQL", "Redis", "Multi-tenancy", "Security"]
  },
  {
    period: "Jan 2023 – Aug 2023",
    company: "Developer Network",
    role: "Backend Team Lead",
    description: "Led development of Jarvis, a unified communication platform integrating Meta APIs (Facebook/WhatsApp) for enterprise support. Implemented Redis caching, reducing response times by 20%, and mentored 3 engineers on SOLID and clean code.",
    stack: ["Meta APIs", "WebSockets", "PHP", "Laravel", "Redis", "SOLID", "TDD"]
  },
  {
    period: "Oct 2021 – Dec 2022",
    company: "Pyramids Freight",
    role: "Backend Engineer",
    description: "Engineered logistics calculation logic and real-time container tracking. Integrated Stripe Payment Gateway with 3D Secure, reducing payment failures by 15%, and optimized database query indexing.",
    stack: ["PHP", "Laravel", "MySQL", "Stripe API", "SQL Optimization", "Database Indexing"]
  },
  {
    period: "2019 – 2021",
    company: "Freelance & Early Career",
    role: "Mid-Level Backend Engineer",
    description: "Developed rental car booking engines with dynamic pricing matrices, integrating Riyad Bank and Mastercard payment APIs. Scaled Laravel systems for 30% user growth and automated CI/CD deployment pipelines.",
    stack: ["PHP", "Laravel", "MySQL", "Redis Caching", "CI/CD", "OpenAPI/Swagger"]
  }
];

const journeyMilestones = [
  {
    year: "2026",
    title: "Python, FastAPI & AI Systems",
    description: "Shifting primary focus to high-performance Python (FastAPI, Django), AI Agent orchestration, and LangChain."
  },
  {
    year: "2023",
    title: "Senior Backend Engineer & Team Lead",
    description: "Led development of enterprise real-time chat engines (Jarvis Meta APIs) and high-concurrency government platforms."
  },
  {
    year: "2019",
    title: "Freelance Full-Stack Developer",
    description: "Began professional development journey, building custom PHP Laravel booking engines, SaaS solutions, and E-commerce platforms."
  }
];

export const SkillsSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="skills" ref={containerRef} className="py-24 px-6 border-b border-border-subtle relative bg-bg">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <SectionHeader
          marker="Work - Experience"
          title="Work & Journey"
          description="Detailed timeline of my professional career, enterprise positions, and core developmental milestones."
        />

        {/* Experience List with Animated Timeline Line */}
        <div className="relative pl-6 md:pl-8 mb-20 flex flex-col gap-8">
          {/* Timeline background track line */}
          <div className="absolute top-2 bottom-2 left-2 md:left-3 w-[2px] bg-white/10 rounded-full" />

          {/* Animated Scroll Progress Line */}
          <motion.div
            style={{ scaleY }}
            className="absolute top-2 bottom-2 left-2 md:left-3 w-[2px] bg-gradient-to-b from-accent to-accent-cyan origin-top rounded-full shadow-[0_0_12px_rgba(139,92,246,0.8)]"
          />

          {workExperience.map((job, index) => (
            <motion.div
              key={job.company + job.role}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="relative"
            >
              {/* Pulsing Milestone Node on Timeline */}
              <div className="absolute -left-[23px] md:-left-[27px] top-6 w-4 h-4 rounded-full bg-bg border-2 border-accent flex items-center justify-center z-20 group">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-ping" />
              </div>

              <Card className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start border-border-subtle/50 relative overflow-hidden group">
                {/* Spotlight Ambient Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl group-hover:bg-accent/15 transition-all duration-500 pointer-events-none" />

                {/* Date & Company */}
                <div className="lg:col-span-3 flex flex-col gap-1">
                  <div className="inline-flex items-center gap-1.5 text-accent-glow font-mono text-xs font-bold">
                    <Calendar size={13} />
                    <span>{job.period}</span>
                  </div>
                  <span className="font-display text-text-secondary text-sm font-semibold uppercase tracking-wider">
                    {job.company}
                  </span>
                </div>

                {/* Role & Description */}
                <div className="lg:col-span-6 flex flex-col gap-2.5">
                  <div className="flex items-center gap-2">
                    <Briefcase size={16} className="text-accent-cyan" />
                    <h4 className="text-lg font-bold font-display uppercase tracking-wide text-text-primary group-hover:text-accent-glow transition-colors">
                      {job.role}
                    </h4>
                  </div>
                  <p className="text-text-secondary text-xs md:text-sm leading-relaxed">
                    {job.description}
                  </p>
                </div>

                {/* Interactive Skill Badges */}
                <div className="lg:col-span-3 flex flex-wrap gap-1.5 lg:justify-end">
                  {job.stack.map((tech) => (
                    <motion.div
                      key={tech}
                      whileHover={{ scale: 1.08, y: -2 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      <Badge
                        variant="secondary"
                        className="px-2 py-0.5 text-xxs font-mono border border-accent/20 hover:border-accent-glow hover:bg-accent/20 hover:shadow-[0_0_12px_rgba(139,92,246,0.35)] transition-all duration-300 cursor-pointer"
                      >
                        {tech}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Journey Markers Section */}
        <div className="mt-16">
          <div className="mb-8 flex items-center gap-2">
            <Sparkles size={16} className="text-accent-glow animate-pulse" />
            <span className="font-mono text-xs text-text-secondary tracking-wider uppercase">
              .../Career Journey Milestones ...
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {journeyMilestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
              >
                <Card className="h-full flex flex-col gap-3 border-border-subtle/50 relative overflow-hidden group hover:border-accent/40">
                  {/* Pulsing year node accent */}
                  <div className="flex items-center justify-between">
                    <div className="font-mono text-3xl font-bold text-accent text-glow-violet tracking-tight">
                      {milestone.year}
                    </div>
                    <div className="w-2.5 h-2.5 rounded-full bg-accent-cyan shadow-[0_0_10px_#06b6d4] animate-pulse" />
                  </div>

                  <h4 className="font-display font-bold uppercase tracking-wide text-text-primary text-sm group-hover:text-accent-cyan transition-colors">
                    {milestone.title}
                  </h4>
                  <p className="text-text-secondary text-xs leading-relaxed">
                    {milestone.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

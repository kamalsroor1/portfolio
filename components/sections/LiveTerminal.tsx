"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Terminal, Sparkles, Play, RotateCcw } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";

interface OutputLine {
  id: string;
  type: "input" | "output" | "error" | "system";
  text: string;
  isHtml?: boolean;
}

export const LiveTerminal: React.FC = () => {
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<OutputLine[]>([
    {
      id: "welcome-1",
      type: "system",
      text: "⚡ Kamal Sroor Interactive Shell v2.4.0 (x86_64-pc-linux-gnu)",
    },
    {
      id: "welcome-2",
      type: "system",
      text: "Type 'help' to see available commands or click quick action buttons below.",
    },
  ]);

  const [isMatrix, setIsMatrix] = useState(false);
  const terminalContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll internal terminal container ONLY
  useEffect(() => {
    if (terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop = terminalContainerRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    if (!trimmed) return;

    const newHistory: OutputLine[] = [
      ...history,
      { id: Date.now() + "-in", type: "input", text: `kamal@sroor-dev:~$ ${cmdStr}` },
    ];

    switch (trimmed) {
      case "help":
        newHistory.push({
          id: Date.now() + "-out",
          type: "output",
          text: `Available Commands:
  • whoami     - Overview of my role and engineering background
  • skills     - Core technical stack and expertise
  • projects   - Key production projects & SaaS architectures
  • contact    - Get in touch via WhatsApp / Email
  • matrix     - Toggle Cyberpunk Matrix visual effect
  • clear      - Clear terminal screen history
  • date       - Display current system time`,
        });
        break;

      case "whoami":
        newHistory.push({
          id: Date.now() + "-out",
          type: "output",
          text: `⚡ Kamal Salah Sroor
Role: Senior Full-Stack & Backend Engineer
Location: Cairo, Egypt (UTC+3)
Experience: 6+ Years
Specialization: Python 3.12, FastAPI, PostgreSQL, Redis, AI Agent Architectures, & Scalable SaaS Systems.`,
        });
        break;

      case "skills":
        newHistory.push({
          id: Date.now() + "-out",
          type: "output",
          text: `🚀 Technical Stack Overview:
  [Backend]     Python (FastAPI/Django), Laravel, Node.js
  [Databases]   PostgreSQL (Indexing/Optimization), Redis, MySQL, MongoDB
  [AI / ML]     AI Agents, LangChain, RAG Pipelines, Vector DBs (Chroma/Pinecone)
  [Frontend]    React 19, Next.js 15, TypeScript, Tailwind CSS
  [DevOps]      Docker, CI/CD Actions, Nginx, Redis Caching, Linux Server Mgmt`,
        });
        break;

      case "projects":
        newHistory.push({
          id: Date.now() + "-out",
          type: "output",
          text: `🏆 Highlighted Projects:
  1. Shiftak Medical Roster - Healthcare SaaS with automated shift scheduling & Redis locking.
  2. Ettazenn Health Platform - Scalable wellness API serving high-concurrency mobile users.
  3. MAPP Multi-Tenant E-Commerce - Multi-database architecture for enterprise stores.
  4. Live Fleet Tracking Engine - Real-time IoT location processing pipeline.`,
        });
        break;

      case "contact":
        newHistory.push({
          id: Date.now() + "-out",
          type: "output",
          text: `📬 Direct Contact Information:
  • Email:    kamal.s.sroor@gmail.com
  • WhatsApp: +20 101 231 6954
  • GitHub:   https://github.com/kamalsroor1
  • LinkedIn: https://www.linkedin.com/in/kamal-sroor/`,
        });
        break;

      case "matrix":
        setIsMatrix(!isMatrix);
        newHistory.push({
          id: Date.now() + "-out",
          type: "system",
          text: isMatrix ? "Matrix mode deactivated." : "🟢 Matrix mode initialized... Wake up, Neo.",
        });
        break;

      case "clear":
        setHistory([]);
        setInputVal("");
        return;

      case "date":
        newHistory.push({
          id: Date.now() + "-out",
          type: "output",
          text: new Date().toUTCString(),
        });
        break;

      case "sudo":
        newHistory.push({
          id: Date.now() + "-out",
          type: "error",
          text: "Permission denied: Kamal is the only root admin here 😎",
        });
        break;

      default:
        newHistory.push({
          id: Date.now() + "-err",
          type: "error",
          text: `Command not found: '${trimmed}'. Type 'help' for valid options.`,
        });
        break;
    }

    setHistory(newHistory);
    setInputVal("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommand(inputVal);
    }
  };

  return (
    <section id="terminal" className="py-20 relative">
      <div className="container mx-auto px-4 max-w-5xl">
        <SectionHeader
          marker="Interactive CLI"
          title="Developer Live Terminal"
          description="Test interactive shell commands to inspect my background, tech stack, and systems."
        />

        {/* Terminal Window Wrapper */}
        <Card
          hoverable={false}
          className={`p-0 overflow-hidden border transition-colors duration-500 shadow-2xl ${
            isMatrix
              ? "border-green-500/50 bg-black/95 shadow-[0_0_30px_rgba(34,197,94,0.2)]"
              : "border-white/10 bg-black/80 backdrop-blur-xl shadow-[0_0_30px_rgba(139,92,246,0.15)]"
          }`}
        >
          {/* Top Window Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10 select-none">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-text-secondary/70">
              <Terminal size={14} className="text-accent-cyan" />
              <span>kamal@sroor-dev: ~ (bash)</span>
            </div>

            <button
              onClick={() => handleCommand("clear")}
              title="Clear Terminal"
              className="text-text-secondary hover:text-white transition-colors"
            >
              <RotateCcw size={14} />
            </button>
          </div>

          {/* Terminal Body */}
          <div
            ref={terminalContainerRef}
            className={`p-4 md:p-6 min-h-[320px] max-h-[450px] overflow-y-auto font-mono text-xs md:text-sm leading-relaxed ${
              isMatrix ? "text-green-400" : "text-text-primary"
            }`}
            onClick={() => inputRef.current?.focus()}
          >
            {history.map((line) => (
              <div key={line.id} className="mb-2">
                {line.type === "input" && (
                  <div className="text-accent-cyan font-bold">{line.text}</div>
                )}
                {line.type === "output" && (
                  <pre className="whitespace-pre-wrap font-mono text-text-secondary/90 pl-2 border-l-2 border-accent/40">
                    {line.text}
                  </pre>
                )}
                {line.type === "system" && (
                  <div className="text-accent font-semibold">{line.text}</div>
                )}
                {line.type === "error" && (
                  <div className="text-red-400 font-semibold">{line.text}</div>
                )}
              </div>
            ))}

            {/* Input Line */}
            <div className="flex items-center gap-2 mt-3">
              <span className="text-accent-cyan font-bold flex-shrink-0">
                kamal@sroor-dev:~$
              </span>
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                className="bg-transparent border-none outline-none text-white font-mono text-xs md:text-sm flex-1 caret-accent-cyan"
                placeholder="type 'help' or click buttons below..."
                autoComplete="off"
                spellCheck="false"
              />
            </div>
          </div>
        </Card>

        {/* Quick Action Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4 select-none">
          <span className="text-xs font-mono text-text-secondary mr-2 flex items-center gap-1">
            <Sparkles size={12} className="text-accent-cyan" /> Quick Exec:
          </span>
          {["whoami", "skills", "projects", "contact", "matrix", "help"].map((cmd) => (
            <button
              key={cmd}
              onClick={() => handleCommand(cmd)}
              className="px-3 py-1 rounded-lg bg-white/5 hover:bg-accent/20 border border-white/10 hover:border-accent/40 text-xs font-mono text-text-secondary hover:text-white transition-all duration-300 flex items-center gap-1"
            >
              <Play size={10} className="text-accent-cyan" /> {cmd}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

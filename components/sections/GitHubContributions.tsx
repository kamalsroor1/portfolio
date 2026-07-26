"use client";

import React, { useEffect, useState } from "react";

import { ExternalLink } from "lucide-react";
import { Github } from "@/components/ui/Icons";
import { Card } from "@/components/ui/Card";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ApiResponse {
  total: {
    [key: string]: number;
  };
  contributions: ContributionDay[];
}

export const GitHubContributions: React.FC = () => {
  const [activeAccount, setActiveAccount] = useState<string>("kamalsroor1");
  const [selectedYear, setSelectedYear] = useState<string>("last");
  const [loading, setLoading] = useState<boolean>(true);
  const [data, setData] = useState<ApiResponse | null>(null);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  const accounts = [
    { label: "@kamalsroor1 (Current)", value: "kamalsroor1" },
    { label: "@kamalsroor (Previous)", value: "kamalsroor" },
  ];

  const years =
    activeAccount === "kamalsroor1"
      ? ["2026", "2025", "2024"]
      : ["2026", "2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017"];

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    fetch(`https://github-contributions-api.jogruber.de/v4/${activeAccount}?y=${selectedYear}`)
      .then((res) => res.json())
      .then((resData: ApiResponse) => {
        if (isMounted) {
          setData(resData);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Error fetching GitHub contributions:", err);
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [activeAccount, selectedYear]);

  // Color levels matching GitHub green/emerald dark mode theme
  const getLevelColor = (level: number) => {
    switch (level) {
      case 1:
        return "bg-[#0e4429] border-[#0e4429]";
      case 2:
        return "bg-[#006d32] border-[#006d32]";
      case 3:
        return "bg-[#26a641] border-[#26a641]";
      case 4:
        return "bg-[#39d353] border-[#39d353] shadow-[0_0_8px_rgba(57,211,83,0.5)]";
      default:
        return "bg-[#161b22] border-[#1b2129]";
    }
  };

  // Group contributions into 7-day columns (weeks)
  const weeks: ContributionDay[][] = [];
  if (data?.contributions) {
    let currentWeek: ContributionDay[] = [];
    data.contributions.forEach((day, i) => {
      currentWeek.push(day);
      if (currentWeek.length === 7 || i === data.contributions.length - 1) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
    });
  }

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  // Helper to place month labels above columns
  const getMonthLabels = () => {
    if (!weeks.length) return [];
    const labels: { text: string; weekIndex: number }[] = [];
    let lastMonth = -1;

    weeks.forEach((week, index) => {
      const firstDayInWeek = week[0];
      if (firstDayInWeek) {
        const d = new Date(firstDayInWeek.date);
        const month = d.getMonth();
        if (month !== lastMonth) {
          labels.push({ text: monthNames[month], weekIndex: index });
          lastMonth = month;
        }
      }
    });

    return labels;
  };

  const monthLabels = getMonthLabels();

  // Get total count display string
  const totalCount = data?.total
    ? selectedYear === "last"
      ? data.total.lastYear || Object.values(data.total)[0] || 0
      : data.total[selectedYear] || 0
    : 0;

  return (
    <Card hoverable={false} className="border border-border-subtle/60 p-6 md:p-8 bg-black/40 backdrop-blur-xl relative">
      {/* Account Switcher Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-text-secondary uppercase tracking-wider">Account:</span>
          <div className="flex items-center gap-1.5 bg-black/50 p-1 rounded-xl border border-white/10">
            {accounts.map((acc) => (
              <button
                key={acc.value}
                onClick={() => {
                  setActiveAccount(acc.value);
                  setSelectedYear("last");
                }}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold transition-all duration-300 ${
                  activeAccount === acc.value
                    ? "bg-accent/20 text-accent-glow border border-accent/40 shadow-[0_0_12px_rgba(139,92,246,0.3)]"
                    : "text-text-secondary hover:text-white"
                }`}
              >
                {acc.label}
              </button>
            ))}
          </div>
        </div>

        <a
          href={`https://github.com/${activeAccount}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-accent-cyan hover:underline flex items-center gap-1 font-mono"
        >
          View @{activeAccount} on GitHub <ExternalLink size={11} />
        </a>
      </div>

      {/* Top Bar: Title & Year Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-white/5 text-text-primary border border-white/10">
            <Github size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-base md:text-lg font-bold font-display uppercase tracking-wide text-text-primary">
                {totalCount.toLocaleString()} contributions
              </h4>
              <span className="text-xs text-text-secondary font-mono">
                {selectedYear === "last" ? "in the last year" : `in ${selectedYear}`}
              </span>
            </div>
            <span className="text-xs text-text-secondary/70 font-mono">
              GitHub Profile: @{activeAccount}
            </span>
          </div>
        </div>

        {/* Year Selectors */}
        <div className="flex flex-wrap items-center gap-1.5 select-none">
          <button
            onClick={() => setSelectedYear("last")}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all duration-300 ${
              selectedYear === "last"
                ? "bg-accent text-white shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                : "bg-white/5 text-text-secondary hover:text-white hover:bg-white/10"
            }`}
          >
            Last Year
          </button>
          {years.map((y) => (
            <button
              key={y}
              onClick={() => setSelectedYear(y)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all duration-300 ${
                selectedYear === y
                  ? "bg-accent-blue bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]"
                  : "bg-white/5 text-text-secondary hover:text-white hover:bg-white/10"
              }`}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      {/* Heatmap Grid Container - Full Width 100% */}
      {loading ? (
        <div className="h-40 flex items-center justify-center text-text-secondary font-mono text-xs animate-pulse">
          Loading GitHub activity graph...
        </div>
      ) : (
        <div className="w-full overflow-x-auto pb-2 select-none">
          <div className="w-full min-w-[650px] flex flex-col gap-2">
            {/* Month Header Row */}
            <div className="flex w-full pl-7 pr-1">
              <div className="relative w-full h-4 text-[10px] font-mono text-text-secondary/70">
                {monthLabels.map((lbl, idx) => (
                  <span
                    key={idx}
                    className="absolute transform -translate-x-1/2"
                    style={{ left: `${(lbl.weekIndex / (weeks.length || 52)) * 100}%` }}
                  >
                    {lbl.text}
                  </span>
                ))}
              </div>
            </div>

            {/* Grid with Day Labels */}
            <div className="flex gap-2 w-full items-center">
              {/* Day Labels Column */}
              <div className="flex flex-col justify-between text-[9px] font-mono text-text-secondary/60 py-0.5 select-none w-5 flex-shrink-0 h-full">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>

              {/* Weeks Heatmap Stretching 100% Width */}
              <div className="flex gap-1 flex-1 w-full justify-between">
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-1 flex-1">
                    {week.map((day, dIdx) => (
                      <div
                        key={dIdx}
                        onMouseEnter={() => setHoveredDay(day)}
                        onMouseLeave={() => setHoveredDay(null)}
                        className={`w-full aspect-square rounded-[2px] border transition-all duration-150 cursor-pointer hover:scale-150 hover:z-30 ${getLevelColor(
                          day.level
                        )}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Footer: Hover Info & Legend */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-4 pt-4 border-t border-white/5 text-[11px] font-mono text-text-secondary select-none">
        <div>
          {hoveredDay ? (
            <span className="text-white font-bold">
              {hoveredDay.count} contribution{hoveredDay.count !== 1 ? "s" : ""} on {hoveredDay.date}
            </span>
          ) : (
            <a
              href="https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/managing-contribution-settings-on-your-profile"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline hover:text-white transition-colors"
            >
              Learn how we count contributions
            </a>
          )}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-1.5 text-[10px]">
          <span>Less</span>
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#161b22] border border-[#1b2129]" />
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#0e4429]" />
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#006d32]" />
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#26a641]" />
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#39d353]" />
          <span>More</span>
        </div>
      </div>
    </Card>
  );
};

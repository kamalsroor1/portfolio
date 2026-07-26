"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
  spotlight?: boolean;
  spotlightColor?: string;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      hoverable = true,
      spotlight = true,
      spotlightColor = "rgba(139, 92, 246, 0.18)",
      children,
      onMouseMove,
      onMouseLeave,
      ...props
    },
    ref
  ) => {
    const [mousePos, setMousePos] = React.useState({ x: 0, y: 0, opacity: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setMousePos({ x, y, opacity: 1 });
      if (onMouseMove) onMouseMove(e);
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
      setMousePos((prev) => ({ ...prev, opacity: 0 }));
      if (onMouseLeave) onMouseLeave(e);
    };

    return (
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cn(
          "glass-panel rounded-xl p-6 overflow-hidden relative group transition-all duration-300 border border-white/5 hover:border-accent/40",
          hoverable && "hover:-translate-y-1.5 hover:shadow-[0_15px_35px_rgba(0,0,0,0.6)]",
          className
        )}
        {...props}
      >
        {spotlight && (
          <div
            className="pointer-events-none absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"
            style={{
              background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, ${spotlightColor}, transparent 70%)`,
            }}
          />
        )}
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

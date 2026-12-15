"use client";

import { statsData } from "@/data/stats";
import StatCounter from "@/components/about/StatCounter";
import { Sparkles } from "lucide-react";

export default function Stats() {
  return (
    <section className="relative w-full py-28 sm:py-36 px-6 sm:px-8 md:px-12 bg-background border-t border-white/5">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent-blue/[0.03] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[11px] font-mono tracking-widest text-accent-cyan uppercase mb-4">
            <Sparkles className="w-3 h-3" />
            <span>Metrics By The Numbers</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">
            MEASURING WHAT MATTERS
          </h2>
          <p className="text-sm sm:text-base text-primary-muted leading-relaxed">
            Every line of code and every release is driven by high standards of performance and craftsmanship.
          </p>
        </div>

        {/* 4 Large Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {statsData.map((stat, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-surface/50 border border-white/10 backdrop-blur-xl flex flex-col justify-between hover:border-accent-cyan/30 transition-all duration-300 group"
            >
              <StatCounter
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
              <p className="text-xs text-primary-dark mt-6 pt-4 border-t border-white/5 leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

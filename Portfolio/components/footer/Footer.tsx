"use client";

import { useEffect, useState } from "react";
import { personalData } from "@/data/personal";
import { ArrowUp, Globe, MapPin } from "lucide-react";

export default function Footer() {
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format to Indian Standard Time (IST)
      const timeStr = now.toLocaleTimeString("en-US", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      });
      setLocalTime(timeStr);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full py-16 sm:py-20 px-6 sm:px-8 md:px-12 bg-background border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        {/* Top Row: Brand & Back to Top */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-12 border-b border-white/5">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-accent-cyan shadow-[0_0_8px_#00f0ff]" />
              <span className="text-xl sm:text-2xl font-black tracking-widest text-white uppercase">
                {personalData.name}
              </span>
            </div>
            <p className="text-xs sm:text-sm font-mono text-primary-muted tracking-wider">
              {personalData.role} • CSPIT, CHARUSAT
            </p>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            data-cursor="view"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-primary-muted hover:text-white transition-all group"
            aria-label="Back to top of page"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Middle Row: Links & Live Status */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs font-mono">
          {/* Social Links */}
          <div className="flex flex-col gap-2.5">
            <span className="text-primary-dark uppercase tracking-widest mb-1">
              Connect
            </span>
            <div className="flex flex-wrap gap-4">
              <a
                href={personalData.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-muted hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href={personalData.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-muted hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={`tel:${personalData.phone}`}
                className="text-primary-muted hover:text-white transition-colors"
              >
                +91 {personalData.phone}
              </a>
              <a
                href={personalData.socials.email}
                className="text-primary-muted hover:text-white transition-colors"
              >
                Email
              </a>
            </div>
          </div>

          {/* Time & Location */}
          <div className="flex flex-col gap-2.5">
            <span className="text-primary-dark uppercase tracking-widest mb-1">
              Location & Time
            </span>
            <div className="flex items-center gap-2 text-primary-muted mb-1">
              <MapPin className="w-3.5 h-3.5 text-accent-cyan" />
              <span>{personalData.location}</span>
            </div>
            <div className="flex items-center gap-2 text-primary-muted">
              <Globe className="w-3.5 h-3.5 text-accent-cyan" />
              <span>{localTime ? `${localTime} (IST)` : "India Standard Time"}</span>
            </div>
          </div>

          {/* Availability Status */}
          <div className="flex flex-col gap-2.5 md:items-end">
            <span className="text-primary-dark uppercase tracking-widest mb-1">
              Academic Standing
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              3rd Year CSE • CGPA: 7.43 (SGPA: 7.96)
            </span>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5 text-[11px] font-mono text-primary-dark">
          <p>© 2026 {personalData.fullName}. All rights reserved.</p>
          <p>CSPIT, Charotar University of Science and Technology (CHARUSAT)</p>
        </div>
      </div>
    </footer>
  );
}

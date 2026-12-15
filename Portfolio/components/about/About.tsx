"use client";

import { useEffect, useRef } from "react";
import { getGSAP } from "@/lib/animations";
import StatCounter from "./StatCounter";
import {
  Smartphone,
  Sparkles,
  Cpu,
  Workflow,
  MapPin,
  GraduationCap,
  Award,
  Terminal,
} from "lucide-react";
import { personalData } from "@/data/personal";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const { gsap, ScrollTrigger } = getGSAP();
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const cards = section.querySelectorAll(".about-grid-card");

      ScrollTrigger.batch(cards, {
        start: "top 85%",
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.12,
              duration: 0.8,
              ease: "power2.out",
            }
          );
        },
        once: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full py-28 sm:py-36 px-6 sm:px-8 md:px-12 bg-background border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[11px] font-mono tracking-widest text-accent-cyan uppercase mb-4">
              <Sparkles className="w-3 h-3" />
              <span>Profile & Engineering Focus</span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-white">
              ABOUT ME
            </h2>
          </div>
          <p className="max-w-lg text-primary-muted text-sm sm:text-base leading-relaxed">
            3rd-year Computer Science & Engineering student at CSPIT, CHARUSAT with proven problem-solving, mobile engineering, and full-stack development experience.
          </p>
        </div>

        {/* Editorial Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-16">
          {/* Main Statement Box (Col 7) */}
          <div className="about-grid-card md:col-span-7 rounded-3xl p-8 sm:p-10 bg-surface/60 border border-white/10 backdrop-blur-xl flex flex-col justify-between relative overflow-hidden group hover:border-white/20 transition-all duration-300">
            <div className="absolute top-0 right-0 w-80 h-80 bg-accent-cyan/[0.04] rounded-full blur-3xl pointer-events-none group-hover:bg-accent-cyan/[0.08] transition-all" />

            <div>
              <div className="flex items-center gap-3 text-primary-dark font-mono text-xs uppercase tracking-widest mb-6">
                <GraduationCap className="w-4 h-4 text-accent-cyan" />
                <span>CSPIT, CHARUSAT • Expected 2028</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white leading-snug mb-6">
                Hands-on in C/C++, Python, web development, and Flutter/Dart mobile engineering.
              </h3>
              <p className="text-primary-muted text-sm sm:text-base leading-relaxed mb-6">
                {personalData.aboutBio}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/5 font-mono text-xs text-primary-dark">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-primary-muted">
                <MapPin className="w-3 h-3 text-accent-cyan" /> {personalData.location}
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-primary-muted">
                <Award className="w-3 h-3 text-accent-cyan" /> CGPA: 7.43 (SGPA: 7.96)
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 text-primary-muted">
                <Terminal className="w-3 h-3 text-accent-cyan" /> 103 LeetCode Solved
              </span>
            </div>
          </div>

          {/* Pillars Box (Col 5) */}
          <div className="about-grid-card md:col-span-5 flex flex-col gap-5">
            {/* Pillar 1: Mobile & Firebase */}
            <div className="rounded-3xl p-6 sm:p-7 bg-surface/40 border border-white/10 backdrop-blur-md hover:border-accent-cyan/30 transition-all duration-300 group">
              <div className="w-10 h-10 rounded-2xl bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center text-accent-cyan mb-4 group-hover:scale-110 transition-transform">
                <Smartphone className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Mobile & Firebase Cloud</h4>
              <p className="text-xs sm:text-sm text-primary-muted leading-relaxed">
                Creator of AutoShare: real-time auto-rickshaw pooling with Flutter, Dart, Firebase Authentication, Cloud Firestore, and Google Maps.
              </p>
            </div>

            {/* Pillar 2: Full-Stack & Systems */}
            <div className="rounded-3xl p-6 sm:p-7 bg-surface/40 border border-white/10 backdrop-blur-md hover:border-accent-blue/30 transition-all duration-300 group">
              <div className="w-10 h-10 rounded-2xl bg-accent-blue/10 border border-accent-blue/30 flex items-center justify-center text-accent-blue mb-4 group-hover:scale-110 transition-transform">
                <Workflow className="w-5 h-5" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Full-Stack & Systems Engineering</h4>
              <p className="text-xs sm:text-sm text-primary-muted leading-relaxed">
                Architected MERN platforms like PizzaGo and hospital management systems with automated PDF prescriptions, email reminders, and inventory alerts.
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Animated Statistics Counters Bar */}
        <div className="about-grid-card rounded-3xl p-8 sm:p-10 bg-surface/50 border border-white/10 backdrop-blur-xl grid grid-cols-2 md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/5">
          <div className="pt-4 md:pt-0 md:px-6 first:px-0">
            <StatCounter value={103} suffix="+" label="LeetCode DSA Solved" />
          </div>
          <div className="pt-4 md:pt-0 md:px-6">
            <StatCounter value={2} suffix=" Gold" label="HackerRank Badges (C/C++)" />
          </div>
          <div className="pt-4 md:pt-0 md:px-6">
            <StatCounter value="7.43" suffix=" CGPA" label="B.Tech (7.96 5th Sem)" />
          </div>
          <div className="pt-4 md:pt-0 md:px-6">
            <StatCounter value={6} suffix="+" label="Industry Certifications" />
          </div>
        </div>
      </div>
    </section>
  );
}

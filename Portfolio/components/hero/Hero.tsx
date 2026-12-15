"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { personalData } from "@/data/personal";
import { getGSAP } from "@/lib/animations";
import { ArrowDown, ArrowUpRight, Sparkles, Terminal, Code2 } from "lucide-react";

// Dynamically import Three.js scene to keep initial hydration instant
const Hero3D = dynamic(() => import("./Hero3D"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="w-64 h-64 rounded-full bg-accent-cyan/5 blur-3xl animate-pulse-slow" />
    </div>
  ),
});

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const textContentRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const { gsap } = getGSAP();

    const heroEl = heroRef.current;
    const textEl = textContentRef.current;
    const badgesEl = badgesRef.current;
    const scrollEl = scrollIndicatorRef.current;

    if (!heroEl || !textEl) return;

    const ctx = gsap.context(() => {
      // Scrubbed hero animation on scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroEl,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        textEl,
        {
          y: -100,
          opacity: 0.15,
          scale: 0.96,
          ease: "power1.out",
        },
        0
      );

      if (badgesEl) {
        tl.to(
          badgesEl,
          {
            y: -160,
            opacity: 0,
            ease: "power1.out",
          },
          0
        );
      }

      if (scrollEl) {
        tl.to(
          scrollEl,
          {
            opacity: 0,
            y: -30,
            ease: "power1.out",
          },
          0
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen w-full flex flex-col justify-between items-center pt-32 sm:pt-36 md:pt-40 pb-12 px-6 sm:px-8 md:px-12 overflow-hidden"
    >
      {/* 3D WebGL Canvas Layer */}
      <Hero3D />

      {/* Subtle atmospheric ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[500px] bg-accent-cyan/[0.04] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-accent-blue/[0.03] rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Content Container */}
      <div
        ref={textContentRef}
        className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center my-auto"
      >
        {/* Eyebrow Label */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-md mb-8 shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan" />
          </span>
          <span className="text-[11px] sm:text-xs font-mono font-medium tracking-widest text-primary-muted uppercase">
            3rd-Year CSE Student • CSPIT, CHARUSAT
          </span>
        </div>

        {/* Main Display Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white leading-[1.05] sm:leading-[1] mb-8 select-none">
          BUILDING DIGITAL <br className="hidden sm:inline" />
          <span className="text-gradient-cyan">EXPERIENCES</span> THAT MOVE.
        </h1>

        {/* Supporting Bio */}
        <p className="max-w-2xl text-base sm:text-lg md:text-xl text-primary-muted font-normal leading-relaxed mb-10 text-balance">
          {personalData.heroBio}
        </p>

        {/* Dual CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 w-full sm:w-auto">
          <button
            onClick={() => scrollToSection("projects")}
            data-cursor="explore"
            className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-black font-semibold text-sm tracking-tight transition-all duration-300 hover:bg-accent-cyan hover:scale-[1.02] shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(0,240,255,0.4)]"
          >
            <span>View My Work</span>
            <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            data-cursor="view"
            className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white/[0.04] text-white font-medium text-sm tracking-tight border border-white/10 hover:border-accent-cyan/40 hover:bg-white/[0.08] transition-all duration-300 hover:scale-[1.02]"
          >
            <span>Let's Work Together</span>
            <ArrowUpRight className="w-4 h-4 text-primary-muted group-hover:text-accent-cyan group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </button>
        </div>
      </div>

      {/* Floating System Architecture Badges */}
      <div
        ref={badgesRef}
        className="hidden lg:flex items-center justify-between w-full max-w-6xl px-4 pointer-events-none relative z-10 text-xs font-mono text-primary-dark"
      >
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface/50 border border-white/5 backdrop-blur-sm">
          <Terminal className="w-3.5 h-3.5 text-accent-cyan" />
          <span>Flutter • Firebase • MERN Stack • Python</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface/50 border border-white/5 backdrop-blur-sm">
          <Code2 className="w-3.5 h-3.5 text-accent-cyan" />
          <span>103 LeetCode Solved • HackerRank Gold in C/C++</span>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        className="relative z-10 flex flex-col items-center gap-2.5 pt-6 text-primary-dark select-none"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase">
          Scroll To Discover
        </span>
        <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
          <div className="w-1 h-2 rounded-full bg-accent-cyan animate-bounce" />
        </div>
      </div>
    </section>
  );
}

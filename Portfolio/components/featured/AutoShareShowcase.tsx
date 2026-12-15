"use client";

import { useEffect, useRef, useState } from "react";
import { getGSAP } from "@/lib/animations";
import { projectsData, Project } from "@/data/projects";
import {
  Navigation,
  ShieldCheck,
  Users,
  Coins,
  ArrowRight,
  Sparkles,
  MapPin,
  BellRing,
  Phone,
  CheckCircle2,
} from "lucide-react";

interface AutoShareShowcaseProps {
  onOpenCaseStudy: (project: Project) => void;
}

export default function AutoShareShowcase({
  onOpenCaseStudy,
}: AutoShareShowcaseProps) {
  const autoShareProject = projectsData.find((p) => p.id === "autoshare")!;
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const phoneWrapperRef = useRef<HTMLDivElement>(null);
  const infoColRef = useRef<HTMLDivElement>(null);

  const screens = [
    {
      id: "matching",
      title: "Real-Time Corridor Matching",
      tagline: "Dynamic auto-rickshaw route clustering",
      description:
        "Pairs university commuters and daily passengers travelling along the same street corridor into a single auto-rickshaw ride.",
      icon: Users,
    },
    {
      id: "faresplit",
      title: "Fair Split & Meter Breakdown",
      tagline: "Divide transit cost transparently",
      description:
        "Calculates exact fare divisions between riders joining at intermediate stands, eliminating negotiations and overcharging.",
      icon: Coins,
    },
    {
      id: "safety",
      title: "Secure OTP & Live Tracking",
      tagline: "Driver handshake & Firebase sync",
      description:
        "Instant OTP handshake ensures riders board the correct auto-rickshaw, with Google Maps live tracking and FCM push alerts.",
      icon: ShieldCheck,
    },
  ];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const { gsap } = getGSAP();
    const container = containerRef.current;
    const phone = phoneWrapperRef.current;
    const info = infoColRef.current;

    if (!container || !phone) return;

    let lastIdx = 0;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (min-height: 680px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: "top top",
            end: "+=200%",
            pin: true,
            pinSpacing: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const progress = self.progress;
              const nextIdx = progress < 0.33 ? 0 : progress < 0.68 ? 1 : 2;
              if (nextIdx !== lastIdx) {
                lastIdx = nextIdx;
                setActiveScreenIndex(nextIdx);
              }
            },
          },
        });

        tl.fromTo(
          phone,
          { scale: 0.92, y: 30, opacity: 0.9 },
          { scale: 1, y: 0, opacity: 1, ease: "power1.out", duration: 1 }
        );

        tl.to(phone, { x: -24, ease: "power2.inOut", duration: 1.5 }, 0.5);

        if (info) {
          tl.fromTo(
            info,
            { opacity: 0.4, y: 16 },
            { opacity: 1, y: 0, ease: "power2.out", duration: 1.5 },
            0.5
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="autoshare"
      ref={containerRef}
      className="relative min-h-screen w-full bg-background flex items-center justify-center py-16 lg:py-20 px-4 sm:px-8 border-t border-white/5 overflow-hidden"
    >
      {/* Background glow dedicated to AutoShare flagship */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-accent-cyan/[0.04] rounded-full blur-[160px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
        {/* Left Column: Context & Screen Indicators */}
        <div
          ref={infoColRef}
          className="flex-1 flex flex-col justify-center max-w-xl text-left"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan text-xs font-mono tracking-widest uppercase mb-4 w-fit">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Flagship Project // Auto-Rickshaw Ride Sharing</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tighter text-white mb-4">
            AutoShare
          </h2>

          <p className="text-lg sm:text-xl font-medium text-accent-cyan/90 mb-4">
            Ride sharing for people traveling in the same direction.
          </p>

          <p className="text-sm sm:text-base text-primary-muted leading-relaxed mb-6">
            Specifically engineered for <strong>auto-rickshaw commuting</strong>. In urban corridors and university districts, multiple commuters wait for rides along identical routes. AutoShare connects them in real time using Flutter, Cloud Firestore, and Google Maps to cut individual transit costs and fill empty vehicle capacity.
          </p>

          {/* Interactive Screen Selectors */}
          <div className="flex flex-col gap-3 mb-8">
            {screens.map((screen, idx) => {
              const Icon = screen.icon;
              const isActive = activeScreenIndex === idx;
              return (
                <button
                  key={screen.id}
                  onClick={() => setActiveScreenIndex(idx)}
                  className={`flex items-start gap-4 p-4 rounded-2xl border text-left transition-all duration-300 ${
                    isActive
                      ? "bg-surface-elevated/90 border-accent-cyan/50 shadow-lg shadow-accent-cyan/5"
                      : "bg-surface/30 border-white/5 hover:border-white/10 opacity-70 hover:opacity-100"
                  }`}
                >
                  <div
                    className={`p-2.5 rounded-xl mt-0.5 ${
                      isActive
                        ? "bg-accent-cyan text-black"
                        : "bg-white/5 text-primary-muted"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4
                      className={`text-sm font-semibold ${
                        isActive ? "text-white" : "text-primary-muted"
                      }`}
                    >
                      {screen.title}
                    </h4>
                    <p className="text-xs text-primary-dark mt-0.5">
                      {screen.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => onOpenCaseStudy(autoShareProject)}
              data-cursor="explore"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-accent-cyan transition-all duration-200 shadow-md shadow-white/10"
            >
              <span>Explore Complete Case Study</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-primary-dark">
              Flutter • Firebase • Google Maps
            </span>
          </div>
        </div>

        {/* Right Column: High-Fidelity Smartphone Device Mockup */}
        <div
          ref={phoneWrapperRef}
          className="w-full max-w-[340px] sm:max-w-[380px] shrink-0 relative"
          data-cursor="view"
        >
          {/* Subtle Outer Glow behind Phone */}
          <div className="absolute -inset-4 bg-gradient-to-tr from-accent-cyan/20 to-accent-blue/10 rounded-[54px] blur-2xl opacity-60" />

          {/* Smartphone Frame (Titanium / Dark Matte) */}
          <div className="relative rounded-[48px] p-3.5 bg-gradient-to-b from-[#2a2a32] via-[#1a1a20] to-[#121216] border-[4px] border-[#383844] shadow-2xl shadow-black">
            {/* Dynamic Island / Camera Notch */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-30 flex items-center justify-end px-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#111116] border border-white/20" />
            </div>

            {/* Screen Glass Surface */}
            <div className="relative w-full h-[560px] lg:h-[600px] xl:h-[640px] rounded-[38px] bg-[#0c0d12] overflow-hidden flex flex-col justify-between p-5 text-white select-none border border-white/5 font-sans">
              {/* Phone Status Bar */}
              <div className="flex justify-between items-center text-[10px] text-primary-muted font-mono pt-1 px-2 z-20">
                <span>09:41</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px]">5G</span>
                  <div className="w-4 h-2 border border-white/40 rounded-sm p-0.5">
                    <div className="w-full h-full bg-emerald-400 rounded-2xs" />
                  </div>
                </div>
              </div>

              {/* DYNAMIC SCREEN CONTENT */}
              <div className="flex-1 flex flex-col pt-6 z-10 transition-all duration-300">
                {/* SCREEN 1: CORRIDOR MATCHING */}
                {activeScreenIndex === 0 && (
                  <div className="flex-1 flex flex-col justify-between animate-in fade-in duration-300">
                    <div>
                      {/* App Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-accent-cyan flex items-center justify-center text-black font-bold text-xs">
                            AS
                          </div>
                          <div>
                            <h5 className="text-xs font-bold tracking-tight">AutoShare</h5>
                            <p className="text-[9px] text-primary-muted">Auto-Rickshaw Route Pooling</p>
                          </div>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[9px] font-mono">
                          Live Corridor
                        </span>
                      </div>

                      {/* Route Path Input Box */}
                      <div className="p-3.5 rounded-2xl bg-surface-elevated/80 border border-white/10 space-y-2 mb-4">
                        <div className="flex items-center gap-2.5 text-xs text-primary-muted">
                          <div className="w-2 h-2 rounded-full bg-emerald-400" />
                          <span className="text-white text-xs font-medium">Central Station Auto Stand</span>
                        </div>
                        <div className="w-0.5 h-3 bg-white/20 ml-1" />
                        <div className="flex items-center gap-2.5 text-xs text-primary-muted">
                          <div className="w-2 h-2 rounded-full bg-accent-cyan" />
                          <span className="text-white text-xs font-medium">University Engineering Gate 2</span>
                        </div>
                      </div>

                      {/* Available Auto-Rickshaws Nearby */}
                      <p className="text-[10px] font-mono uppercase tracking-wider text-primary-dark mb-2">
                        Matched Auto-Rickshaws (Corridor)
                      </p>

                      <div className="p-3.5 rounded-2xl bg-accent-cyan/10 border border-accent-cyan/40 space-y-2 mb-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-white">Bajaj RE Compact CNG</span>
                              <span className="px-1.5 py-0.5 rounded bg-accent-cyan text-black font-mono text-[9px] font-bold">
                                4.9 ★
                              </span>
                            </div>
                            <span className="text-[10px] text-primary-muted font-mono">
                              Auto #GJ-03-BW-4921 • Ramesh Bhai
                            </span>
                          </div>
                          <span className="text-sm font-bold text-accent-cyan">₹35/seat</span>
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-primary-muted pt-2 border-t border-white/10">
                          <span>2 Seats Open</span>
                          <span className="text-emerald-400">Departing in 2 mins</span>
                        </div>
                      </div>

                      {/* Co-riders detected */}
                      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-indigo-500/30 flex items-center justify-center text-[9px] font-bold text-indigo-300">
                            AK
                          </div>
                          <div>
                            <span className="text-[10px] font-medium block">Aman K. (Fellow Student)</span>
                            <span className="text-[9px] text-primary-dark">Joining at Circle 3</span>
                          </div>
                        </div>
                        <span className="text-[9px] font-mono text-accent-cyan">Route Aligned</span>
                      </div>
                    </div>

                    <button className="w-full py-3 rounded-xl bg-accent-cyan text-black font-bold text-xs uppercase tracking-wider shadow-lg shadow-accent-cyan/20">
                      Join Shared Auto Ride
                    </button>
                  </div>
                )}

                {/* SCREEN 2: FARE SPLIT BREAKDOWN */}
                {activeScreenIndex === 1 && (
                  <div className="flex-1 flex flex-col justify-between animate-in fade-in duration-300">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h5 className="text-xs font-bold tracking-tight">Fare Split Breakdown</h5>
                        <span className="px-2 py-0.5 rounded-full bg-accent-cyan/20 text-accent-cyan text-[9px] font-mono">
                          Auto Meter Split
                        </span>
                      </div>

                      {/* Total Meter vs Split Comparison */}
                      <div className="p-4 rounded-2xl bg-surface-elevated/90 border border-white/10 mb-4 text-center">
                        <p className="text-[10px] font-mono uppercase text-primary-dark mb-1">
                          Metered Auto Transit Cost
                        </p>
                        <div className="text-2xl font-black text-white font-mono line-through decoration-rose-500 text-white/40">
                          ₹110.00
                        </div>
                        <div className="text-3xl font-black text-accent-cyan font-mono my-1">
                          ₹38.00
                        </div>
                        <p className="text-[10px] text-emerald-400 font-medium">
                          You save ₹72 (65% reduction)
                        </p>
                      </div>

                      {/* Co-passengers share */}
                      <div className="space-y-2 mb-4">
                        <p className="text-[10px] font-mono uppercase tracking-wider text-primary-dark">
                          Split Distribution (3 Passengers)
                        </p>

                        <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between text-xs">
                          <span className="text-white/90">You (Full Corridor)</span>
                          <span className="font-mono font-bold text-accent-cyan">₹38</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between text-xs">
                          <span className="text-white/90">Aman K. (Intermediate)</span>
                          <span className="font-mono font-bold text-white">₹36</span>
                        </div>
                        <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between text-xs">
                          <span className="text-white/90">Priya S. (Full Corridor)</span>
                          <span className="font-mono font-bold text-white">₹38</span>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-300 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Fixed auto stand tariff. Zero surge pricing.</span>
                      </div>
                    </div>

                    <button className="w-full py-3 rounded-xl bg-white text-black font-bold text-xs uppercase tracking-wider">
                      Confirm & Reserve Seat
                    </button>
                  </div>
                )}

                {/* SCREEN 3: ACTIVE RIDE & VERIFICATION */}
                {activeScreenIndex === 2 && (
                  <div className="flex-1 flex flex-col justify-between animate-in fade-in duration-300">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          <h5 className="text-xs font-bold tracking-tight">Ride In Progress</h5>
                        </div>
                        <span className="text-[10px] font-mono text-accent-cyan">ETA: 6 mins</span>
                      </div>

                      {/* Driver & OTP Card */}
                      <div className="p-4 rounded-2xl bg-surface-elevated/90 border border-white/10 mb-4">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <span className="text-xs font-bold text-white block">Ramesh Bhai</span>
                            <span className="text-[10px] text-primary-muted font-mono">Auto #GJ-03-BW-4921</span>
                          </div>
                          <div className="text-right">
                            <span className="text-[9px] text-primary-dark uppercase block">Verification PIN</span>
                            <span className="text-sm font-mono font-bold text-accent-cyan tracking-widest">
                              8492
                            </span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <button className="flex-1 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[10px] font-medium flex items-center justify-center gap-1 text-primary-muted">
                            <Phone className="w-3 h-3 text-accent-cyan" /> Call Auto Driver
                          </button>
                          <button className="flex-1 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[10px] font-medium flex items-center justify-center gap-1 text-primary-muted">
                            <ShieldCheck className="w-3 h-3 text-emerald-400" /> Share Safety Link
                          </button>
                        </div>
                      </div>

                      {/* Live Map Preview Simulation */}
                      <div className="relative h-40 rounded-2xl bg-[#141824] border border-white/10 overflow-hidden flex flex-col justify-between p-3">
                        {/* Simulated map route line */}
                        <div className="absolute inset-0 opacity-40">
                          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <path
                              d="M 15 80 Q 40 40 85 20"
                              fill="none"
                              stroke="#00f0ff"
                              strokeWidth="3"
                              strokeDasharray="4,4"
                            />
                          </svg>
                        </div>

                        {/* Start and end pins */}
                        <div className="relative z-10 flex items-center gap-1.5 text-[9px] font-mono text-white bg-black/60 backdrop-blur-md px-2 py-1 rounded-md w-fit">
                          <MapPin className="w-3 h-3 text-accent-cyan" />
                          <span>Approaching Junction 2</span>
                        </div>

                        <div className="relative z-10 self-end text-[9px] font-mono text-emerald-400 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md">
                          Destination: Engineering Gate
                        </div>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-between text-[10px] text-primary-muted font-mono">
                      <span>Live Cloud Firestore Stream</span>
                      <span className="text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                        Connected
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Home Indicator */}
              <div className="w-28 h-1 bg-white/30 rounded-full mx-auto mt-2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

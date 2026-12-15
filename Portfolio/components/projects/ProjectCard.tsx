"use client";

import { useEffect, useRef } from "react";
import { Project } from "@/data/projects";
import { getGSAP } from "@/lib/animations";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpenCaseStudy: (project: Project) => void;
}

export default function ProjectCard({
  project,
  index,
  onOpenCaseStudy,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const { gsap, ScrollTrigger } = getGSAP();
    const card = cardRef.current;
    const visual = visualRef.current;

    if (!card) return;

    const ctx = gsap.context(() => {
      // Scroll-triggered scale & entrance
      ScrollTrigger.create({
        trigger: card,
        start: "top 85%",
        end: "top 35%",
        scrub: 0.8,
        animation: gsap.fromTo(
          card,
          { scale: 0.88, opacity: 0.5, y: 50 },
          { scale: 1, opacity: 1, y: 0, ease: "power2.out" }
        ),
      });

      if (visual) {
        // Subtle parallax on visual container
        gsap.fromTo(
          visual,
          { y: -20 },
          {
            y: 20,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
            },
          }
        );
      }
    }, cardRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={cardRef}
      className="relative w-full rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 lg:p-12 bg-surface/70 border border-white/10 backdrop-blur-2xl overflow-hidden group hover:border-white/20 transition-all duration-500 mb-12 last:mb-0 shadow-2xl shadow-black/40"
      data-cursor="open"
    >
      {/* Background ambient light customized per project accent */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[140px] opacity-15 group-hover:opacity-25 transition-opacity pointer-events-none"
        style={{ backgroundColor: project.accentColor }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        {/* Project Details (Cols 6) */}
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            {/* Category & Index Header */}
            <div className="flex items-center justify-between mb-4">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-widest uppercase text-primary-muted">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: project.accentColor }}
                />
                {project.category}
              </span>
              <span className="font-mono text-xs text-primary-dark">
                0{index + 1} // 03
              </span>
            </div>

            {/* Title & Subtitle */}
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white mb-3">
              {project.title}
            </h3>
            <p className="text-base sm:text-lg font-medium text-primary-muted mb-6 leading-snug">
              {project.subtitle}
            </p>

            {/* Description */}
            <p className="text-sm text-primary-muted font-normal leading-relaxed mb-8 text-balance">
              {project.description}
            </p>

            {/* Tech Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-surface-elevated/70 border border-white/5 text-xs font-mono text-white/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-white/5">
            <button
              onClick={() => onOpenCaseStudy(project)}
              data-cursor="view"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold text-xs tracking-wider uppercase hover:bg-accent-cyan transition-all duration-200"
            >
              <span>View Case Study</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="view"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-xs tracking-wider transition-colors"
                aria-label={`View ${project.title} on GitHub`}
              >
                <GithubIcon className="w-4 h-4" />
                <span>Code Repository</span>
              </a>
            )}
          </div>
        </div>

        {/* Visual Mockup & Interactive Preview (Cols 6) */}
        <div
          ref={visualRef}
          className="lg:col-span-6 w-full h-72 sm:h-96 rounded-2xl sm:rounded-3xl bg-surface-elevated/90 border border-white/10 p-5 sm:p-6 overflow-hidden flex flex-col justify-between relative shadow-inner group/preview"
        >
          {/* Mock Window Top Bar */}
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
            </div>
            <span className="text-[10px] font-mono text-primary-dark tracking-wider">
              {project.id}.samarth.dev
            </span>
          </div>

          {/* Graphical Representation matching Samarth's real projects */}
          <div className="flex-1 flex items-center justify-center my-4">
            {project.id === "autoshare" && (
              <div className="w-full h-full flex flex-col justify-between p-3.5 bg-black/50 rounded-xl border border-white/5 font-mono text-xs">
                <div className="flex justify-between items-center text-[10px] text-accent-cyan">
                  <span>// AUTOSHARE FLUTTER DISPATCH</span>
                  <span className="flex items-center gap-1 text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    LIVE CORRIDOR
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-accent-cyan/10 border border-accent-cyan/30 text-center">
                  <p className="text-xs font-bold text-white mb-1">
                    Rajkot Station Auto Stand ➔ University Campus
                  </p>
                  <p className="text-[10px] text-primary-muted">
                    3 Students Clustered • ₹35 / Person (Firebase Cloud Firestore)
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px] text-primary-muted">
                  <div className="p-2 rounded bg-white/5 border border-white/5">
                    <span className="text-white block font-bold">Google Maps API</span>
                    <span>Polyline Matching</span>
                  </div>
                  <div className="p-2 rounded bg-white/5 border border-white/5">
                    <span className="text-accent-cyan block font-bold">FCM Push Alerts</span>
                    <span>Instant Booking</span>
                  </div>
                </div>
              </div>
            )}

            {project.id === "samyak-hospital" && (
              <div className="w-full h-full flex flex-col justify-between p-3.5 bg-black/50 rounded-xl border border-white/5 font-mono text-xs">
                <div className="flex justify-between items-center text-[10px] text-sky-400">
                  <span>// SAMYAK HOSPITAL PORTAL</span>
                  <span className="text-emerald-400">NODE.JS + MONGODB</span>
                </div>
                <div className="space-y-2 py-1">
                  <div className="p-2 rounded bg-white/5 border border-white/5 flex items-center justify-between text-[11px]">
                    <span className="text-white">Dr. Mehta Consultation</span>
                    <span className="text-emerald-400 font-bold">Confirmed (10:30 AM)</span>
                  </div>
                  <div className="p-2 rounded bg-accent-blue/10 border border-accent-blue/30 flex items-center justify-between text-[11px]">
                    <span className="text-white">Prescription PDF Generated</span>
                    <span className="text-sky-300">Auto-Email Sent ✓</span>
                  </div>
                  <div className="p-2 rounded bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-[11px]">
                    <span className="text-amber-300">Inventory Alert</span>
                    <span className="text-amber-400 font-bold">Triphala Churna (Low Stock)</span>
                  </div>
                </div>
                <div className="flex justify-between text-[10px] text-primary-dark">
                  <span>Google Auth Integrated</span>
                  <span className="text-sky-400">Patient & Doctor Portals</span>
                </div>
              </div>
            )}

            {project.id === "pizzago" && (
              <div className="w-full h-full flex flex-col justify-between p-3.5 bg-black/50 rounded-xl border border-white/5 font-mono text-xs">
                <div className="flex justify-between items-center text-[10px] text-amber-400">
                  <span>// PIZZAGO MERN STACK</span>
                  <span className="text-amber-400">INTERACTIVE CUSTOMIZER</span>
                </div>
                <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-white">Custom Farmhouse Pizza (Large)</span>
                    <span className="text-xs font-bold text-amber-400 font-mono">₹480</span>
                  </div>
                  <p className="text-[10px] text-primary-muted">
                    Thin Crust • Basil Pesto • Jalapeños • Sun-Dried Tomatoes
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px] text-primary-muted">
                  <div className="p-2 rounded bg-white/5 border border-white/5">
                    <span className="text-white block font-bold">Admin Dispatch</span>
                    <span>Order #PZ-8201 Baking</span>
                  </div>
                  <div className="p-2 rounded bg-white/5 border border-white/5">
                    <span className="text-amber-400 block font-bold">Supply Chain</span>
                    <span>Inventory Auto-Deducted</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Card Footer Info */}
          <div className="flex items-center justify-between text-[10px] font-mono text-primary-dark border-t border-white/5 pt-2">
            <span>Engineering Architecture</span>
            <span className="text-white/60">Samarth Kalavadia</span>
          </div>
        </div>
      </div>
    </div>
  );
}

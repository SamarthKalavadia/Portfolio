"use client";

import { useEffect, useRef } from "react";
import { experienceData, certificationsData } from "@/data/experience";
import { getGSAP } from "@/lib/animations";
import { GraduationCap, Briefcase, Award, Sparkles, CheckCircle2, BookOpen } from "lucide-react";

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const { gsap, ScrollTrigger } = getGSAP();
    const section = sectionRef.current;
    const line = lineRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      const items = section.querySelectorAll(".timeline-node");

      // Scroll-triggered batch reveal
      ScrollTrigger.batch(items, {
        start: "top 85%",
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { opacity: 0, x: -25 },
            {
              opacity: 1,
              x: 0,
              stagger: 0.15,
              duration: 0.7,
              ease: "power2.out",
            }
          );
        },
        once: true,
      });

      if (line) {
        // Animate glowing connector line scale
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              end: "bottom 75%",
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full py-28 sm:py-36 px-6 sm:px-8 md:px-12 bg-background border-t border-white/5"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[11px] font-mono tracking-widest text-accent-cyan uppercase mb-4">
              <Sparkles className="w-3 h-3" />
              <span>Academics & Experience</span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-white">
              EDUCATION & CAREER
            </h2>
          </div>
          <p className="max-w-md text-primary-muted text-sm sm:text-base leading-relaxed">
            Academic standing at CSPIT CHARUSAT, professional web engineering internship, and competitive algorithmic achievements.
          </p>
        </div>

        {/* Timeline List */}
        <div className="relative pl-6 sm:pl-12 border-l border-white/10 mb-20">
          {/* Scroll-scrubbed glowing line overlay */}
          <div
            ref={lineRef}
            className="absolute left-[-1px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-accent-cyan via-accent-blue to-transparent shadow-[0_0_12px_#00f0ff]"
          />

          <div className="space-y-12 sm:space-y-16">
            {experienceData.map((item) => {
              const Icon =
                item.type === "education"
                  ? GraduationCap
                  : item.type === "achievement"
                  ? Award
                  : Briefcase;

              return (
                <div
                  key={item.id}
                  className="timeline-node relative group"
                >
                  {/* Glowing Node Dot */}
                  <div className="absolute -left-[31px] sm:-left-[55px] top-1.5 w-4 h-4 rounded-full bg-surface border-2 border-accent-cyan group-hover:bg-accent-cyan group-hover:scale-125 transition-all shadow-[0_0_10px_rgba(0,240,255,0.4)]" />

                  {/* Year Tag & Organization */}
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="px-3 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 text-xs font-mono font-semibold text-accent-cyan">
                      {item.year}
                    </span>
                    <span className="text-xs font-mono text-primary-dark">
                      {item.organization}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 flex items-center gap-2">
                    <Icon className="w-5 h-5 text-accent-blue" />
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-primary-muted leading-relaxed max-w-3xl mb-4">
                    {item.description}
                  </p>

                  {/* Highlights Bullets */}
                  <ul className="space-y-2">
                    {item.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="text-xs sm:text-sm text-primary-dark flex items-start gap-2.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-white/20 mt-1.5 shrink-0 group-hover:bg-accent-cyan transition-colors" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certifications & Technical Activities Grid */}
        <div className="rounded-3xl p-8 sm:p-10 bg-surface/50 border border-white/10 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center text-accent-cyan">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                Certifications & Technical Activities
              </h3>
              <p className="text-xs font-mono text-primary-dark">
                Verified Credentials from Premier Global Institutions & Organizations
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {certificationsData.map((cert, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-surface-elevated/70 border border-white/5 hover:border-accent-cyan/30 transition-all flex items-start gap-3 group"
              >
                <CheckCircle2 className="w-4 h-4 text-accent-cyan shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-white group-hover:text-accent-cyan transition-colors leading-snug">
                    {cert.title}
                  </h4>
                  <p className="text-[11px] font-mono text-primary-dark mt-1">
                    {cert.issuer} • <span className="text-primary-muted">{cert.platform}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

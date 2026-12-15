"use client";

import { useEffect, useRef } from "react";
import { skillsData } from "@/data/skills";
import { getGSAP } from "@/lib/animations";
import { Smartphone, Code2, Globe, Wrench, Sparkles } from "lucide-react";

const categoryIcons: Record<string, any> = {
  "Programming Languages": Code2,
  "Mobile & Backend Development": Smartphone,
  "Web Technologies": Globe,
  "Developer Tools & Advanced Tech": Wrench,
};

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const { gsap, ScrollTrigger } = getGSAP();
    const section = sectionRef.current;
    const marquee = marqueeRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      // Fade-in batch for skill category cards
      const cards = section.querySelectorAll(".skill-category-card");
      ScrollTrigger.batch(cards, {
        start: "top 85%",
        onEnter: (batch) => {
          gsap.fromTo(
            batch,
            { opacity: 0, y: 35 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.1,
              duration: 0.7,
              ease: "power2.out",
            }
          );
        },
        once: true,
      });

      // Subtle scroll-linked scrub on the horizontal marquee ticker
      if (marquee) {
        gsap.to(marquee, {
          x: -120,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.5,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full py-28 sm:py-36 px-6 sm:px-8 md:px-12 bg-background border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto mb-20">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-[11px] font-mono tracking-widest text-accent-cyan uppercase mb-4">
              <Sparkles className="w-3 h-3" />
              <span>Technical Arsenal</span>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tighter text-white">
              SKILLS & STACK
            </h2>
          </div>
          <p className="max-w-md text-primary-muted text-sm sm:text-base leading-relaxed">
            Technologies, frameworks, and engineering tools leveraged to build resilient, high-speed applications.
          </p>
        </div>

        {/* 4 Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillsData.map((cat) => {
            const Icon = categoryIcons[cat.category] || Sparkles;
            return (
              <div
                key={cat.category}
                className="skill-category-card rounded-3xl p-8 bg-surface/60 border border-white/10 backdrop-blur-xl hover:border-white/20 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-accent-cyan group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white tracking-tight">
                        {cat.category}
                      </h3>
                      <p className="text-xs text-primary-dark">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  {/* Skill Items List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-6">
                    {cat.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center justify-between p-3 rounded-xl bg-surface-elevated/70 border border-white/5 hover:border-accent-cyan/40 hover:bg-surface-elevated transition-all group/item"
                      >
                        <span className="text-xs sm:text-sm font-semibold text-white/90 group-hover/item:text-white">
                          {skill.name}
                        </span>
                        {skill.level && (
                          <span className="text-[10px] font-mono text-primary-dark group-hover/item:text-accent-cyan">
                            {skill.level}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle Scroll-Linked Horizontal Marquee Strip */}
      <div className="relative w-full overflow-hidden py-4 border-y border-white/5 bg-surface/30">
        <div
          ref={marqueeRef}
          className="flex items-center gap-8 whitespace-nowrap will-change-transform"
        >
          {[
            "FLUTTER",
            "DART",
            "FIREBASE AUTH",
            "CLOUD FIRESTORE",
            "FCM PUSH",
            "NEXT.JS 15",
            "REACT 19",
            "TYPESCRIPT",
            "TAILWIND CSS",
            "GSAP SCROLLTRIGGER",
            "THREE.JS",
            "FRAMER MOTION",
            "LENIS SMOOTH SCROLL",
            "REST APIS",
            "FIGMA",
          ]
            .concat([
              "FLUTTER",
              "DART",
              "FIREBASE AUTH",
              "CLOUD FIRESTORE",
              "FCM PUSH",
              "NEXT.JS 15",
              "REACT 19",
              "TYPESCRIPT",
            ])
            .map((item, idx) => (
              <div key={idx} className="flex items-center gap-8">
                <span className="text-xs font-mono font-bold tracking-widest text-primary-dark uppercase">
                  {item}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan/40" />
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}

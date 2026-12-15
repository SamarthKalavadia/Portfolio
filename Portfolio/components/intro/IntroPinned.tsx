"use client";

import { useEffect, useRef } from "react";
import { getGSAP } from "@/lib/animations";

const line1Words = ["I", "DON'T", "JUST", "WRITE", "CODE."];
const line2Words = ["I", "BUILD", "EXPERIENCES."];

export default function IntroPinned() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const { gsap } = getGSAP();

    const container = containerRef.current;
    const content = contentRef.current;
    const l1 = line1Ref.current;
    const l2 = line2Ref.current;

    if (!container || !content || !l1 || !l2) return;

    const ctx = gsap.context(() => {
      const l1Words = l1.querySelectorAll(".intro-word");
      const l2Words = l2.querySelectorAll(".intro-word");

      // Pin timeline with progressive word illumination
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "+=140%",
          pin: true,
          pinSpacing: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      // Animate line 1 words
      tl.to(
        l1Words,
        {
          opacity: 1,
          color: "#ffffff",
          y: 0,
          stagger: 0.15,
          ease: "power2.out",
        },
        0
      );

      // Animate line 2 words with scale and cyan gradient accent
      tl.to(
        l2Words,
        {
          opacity: 1,
          color: "#00f0ff",
          y: 0,
          scale: 1,
          stagger: 0.2,
          ease: "power2.out",
        },
        0.5
      );

      // Subtle scale depth on the entire content block
      tl.fromTo(
        content,
        { scale: 0.95 },
        { scale: 1.02, ease: "none" },
        0
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen flex items-center justify-center bg-background px-6 sm:px-10 overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[800px] h-[500px] bg-accent-cyan/[0.03] rounded-full blur-[160px] pointer-events-none" />

      <div
        ref={contentRef}
        className="max-w-6xl mx-auto flex flex-col items-center text-center select-none"
      >
        <span className="text-xs sm:text-sm font-mono tracking-widest text-primary-dark uppercase mb-8">
          // The Philosophy
        </span>

        {/* Line 1 */}
        <div
          ref={line1Ref}
          className="flex flex-wrap justify-center gap-x-3 sm:gap-x-6 gap-y-2 text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-4 sm:mb-6"
        >
          {line1Words.map((word, idx) => (
            <span
              key={idx}
              className="intro-word inline-block opacity-20 text-white/40 transition-colors"
            >
              {word}
            </span>
          ))}
        </div>

        {/* Line 2 */}
        <div
          ref={line2Ref}
          className="flex flex-wrap justify-center gap-x-3 sm:gap-x-6 gap-y-2 text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter"
        >
          {line2Words.map((word, idx) => (
            <span
              key={idx}
              className="intro-word inline-block opacity-20 text-white/40 transition-colors"
            >
              {word}
            </span>
          ))}
        </div>

        <p className="max-w-xl text-sm sm:text-base text-primary-muted font-normal mt-12 text-balance leading-relaxed">
          Bridging native mobile performance, reactive cloud systems, and cinematic design into digital software people love using.
        </p>
      </div>
    </div>
  );
}

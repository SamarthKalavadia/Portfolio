"use client";

import { personalData } from "@/data/personal";
import ContactForm from "./ContactForm";
import { Mail, Sparkles, ArrowUpRight, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

export default function Contact() {
  const socialLinks = [
    {
      label: "Email Me",
      href: personalData.socials.email,
      icon: Mail,
      accent: "#00f0ff",
    },
    {
      label: "LinkedIn",
      href: personalData.socials.linkedin,
      icon: LinkedinIcon,
      accent: "#38bdf8",
      external: true,
    },
    {
      label: "GitHub",
      href: personalData.socials.github,
      icon: GithubIcon,
      accent: "#ffffff",
      external: true,
    },
    {
      label: "Call Directly",
      href: `tel:${personalData.phone}`,
      icon: Phone,
      accent: "#34d399",
    },
  ];

  return (
    <section
      id="contact"
      className="relative w-full py-28 sm:py-36 px-6 sm:px-8 md:px-12 bg-background border-t border-white/5 overflow-hidden"
    >
      {/* Dramatic background light flare */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-accent-cyan/[0.04] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 flex flex-col items-center text-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-[11px] font-mono tracking-widest text-accent-cyan uppercase mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Get In Touch // Open For Collaborations</span>
        </div>

        {/* Dramatic Headline */}
        <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white max-w-4xl leading-[1.05] mb-6">
          LET’S BUILD <br />
          <span className="text-gradient-cyan">SOMETHING GREAT.</span>
        </h2>

        {/* Supporting text */}
        <p className="max-w-xl text-base sm:text-lg text-primary-muted font-normal leading-relaxed mb-12">
          Have an idea, project, or opportunity? Let's talk.
        </p>

        {/* Magnetic Social Buttons Grid */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          {socialLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                data-cursor="view"
                className="group relative inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-surface/70 border border-white/10 hover:border-white/30 text-white font-medium text-xs sm:text-sm tracking-tight backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-surface-elevated"
              >
                <Icon className="w-4 h-4 text-accent-cyan group-hover:scale-110 transition-transform" />
                <span>{item.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-primary-dark group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            );
          })}
        </div>

        {/* Direct Contact Form */}
        <ContactForm />
      </div>
    </section>
  );
}

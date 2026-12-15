"use client";

import { useEffect } from "react";
import { personalData } from "@/data/personal";
import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
  activeSection: string;
}

export default function MobileMenu({
  isOpen,
  onClose,
  links,
  activeSection,
}: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLinkClick = (href: string) => {
    onClose();
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <div
      className="fixed inset-0 z-40 md:hidden bg-background/95 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-8 pt-28 animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
    >
      {/* Background radial highlight */}
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-accent-cyan/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Nav Links */}
      <div className="flex flex-col gap-4 relative z-10">
        <p className="text-xs font-mono tracking-widest text-primary-dark uppercase mb-2">
          Navigation
        </p>
        {links.map((link, idx) => {
          const isActive = activeSection === link.href.substring(1);
          return (
            <button
              key={link.href}
              onClick={() => handleLinkClick(link.href)}
              className="group flex items-center justify-between py-2 text-left text-2xl sm:text-3xl font-bold tracking-tight text-white/90 hover:text-white transition-colors"
            >
              <span className="flex items-center gap-3">
                <span className="text-xs font-mono text-primary-dark group-hover:text-accent-cyan">
                  0{idx + 1}
                </span>
                <span className={isActive ? "text-accent-cyan" : ""}>
                  {link.label}
                </span>
              </span>
              <ArrowUpRight className="w-5 h-5 text-primary-dark group-hover:text-accent-cyan group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
            </button>
          );
        })}
      </div>

      {/* Bottom Footer Info */}
      <div className="border-t border-white/10 pt-6 relative z-10 flex flex-col gap-4">
        <div className="flex items-center justify-between text-xs text-primary-muted font-mono">
          <span>{personalData.fullName}</span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {personalData.location}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={personalData.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-primary-muted hover:text-white hover:border-accent-cyan transition-colors"
            aria-label="GitHub Profile"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={personalData.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-primary-muted hover:text-white hover:border-accent-cyan transition-colors"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={personalData.socials.email}
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-primary-muted hover:text-white hover:border-accent-cyan transition-colors"
            aria-label="Send Email"
          >
            <Mail className="w-4 h-4" />
          </a>

          <button
            onClick={() => handleLinkClick("#contact")}
            className="ml-auto px-5 py-2.5 rounded-full bg-accent-cyan text-black font-semibold text-xs tracking-wider uppercase hover:bg-accent-blue transition-colors"
          >
            Let's Talk
          </button>
        </div>
      </div>
    </div>
  );
}

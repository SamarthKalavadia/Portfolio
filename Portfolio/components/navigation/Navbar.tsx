"use client";

import { useState, useEffect } from "react";
import { personalData } from "@/data/personal";
import { ArrowUpRight, Menu, X } from "lucide-react";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { label: "Work", href: "#projects" },
  { label: "AutoShare", href: "#autoshare" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Simple active section detection
      const sections = navLinks.map((link) => link.href.substring(1));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-300 px-4 sm:px-6 ${
          isScrolled ? "pt-3 sm:pt-4" : "pt-6 sm:pt-8"
        }`}
      >
        <nav
          className={`flex items-center justify-between w-full max-w-6xl transition-all duration-300 rounded-full border ${
            isScrolled
              ? "py-2.5 px-5 bg-black/70 backdrop-blur-xl border-white/10 shadow-2xl shadow-black/50"
              : "py-3.5 px-6 bg-surface/40 backdrop-blur-md border-white/5"
          }`}
          aria-label="Main Navigation"
        >
          {/* Logo / Brand */}
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, "#hero")}
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded-full py-1 px-2 -ml-2"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-accent-cyan shadow-[0_0_10px_#00f0ff] group-hover:scale-125 transition-transform" />
            <span className="text-sm sm:text-base font-bold tracking-widest text-white uppercase group-hover:text-accent-cyan transition-colors">
              {personalData.name}
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  data-cursor="view"
                  className={`relative px-3.5 py-1.5 text-xs lg:text-sm font-medium transition-all rounded-full ${
                    isActive
                      ? "text-white bg-white/10 shadow-sm"
                      : "text-primary-muted hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent-cyan" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Action: Resume & CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "#contact")}
              className="group relative inline-flex items-center justify-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-white/5 hover:bg-accent-cyan/15 hover:text-accent-cyan border border-white/10 hover:border-accent-cyan/40 rounded-full transition-all duration-200"
              data-cursor="view"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-primary-muted hover:text-white rounded-full bg-white/5 border border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </header>

      {/* Fullscreen Mobile Menu Overlay */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        links={navLinks}
        activeSection={activeSection}
      />
    </>
  );
}

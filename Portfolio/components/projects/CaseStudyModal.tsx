"use client";

import { useEffect } from "react";
import { Project } from "@/data/projects";
import { X, ArrowUpRight, Cpu, AlertCircle, CheckCircle2 } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

interface CaseStudyModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function CaseStudyModal({
  project,
  isOpen,
  onClose,
}: CaseStudyModalProps) {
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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !project) return null;

  const { caseStudy } = project;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 bg-black/80 backdrop-blur-xl animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="relative w-full max-w-5xl max-h-[92vh] flex flex-col bg-surface border border-white/15 rounded-3xl overflow-hidden shadow-2xl shadow-black/80">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-white/10 bg-surface-elevated/70 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: project.accentColor }}
            />
            <span className="text-xs font-mono uppercase tracking-wider text-primary-muted">
              {project.category}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-primary-muted hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-accent-cyan"
            aria-label="Close Case Study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-12">
          {/* Hero Banner */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-accent-cyan uppercase mb-4">
              Case Study Deep Dive
            </div>
            <h2
              id="modal-title"
              className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-3"
            >
              {project.title}
            </h2>
            <p className="text-lg sm:text-xl text-primary-muted font-normal max-w-3xl">
              {project.subtitle}
            </p>

            {/* Quick Links */}
            <div className="flex flex-wrap items-center gap-4 mt-6">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs tracking-tight hover:bg-accent-cyan transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-xs tracking-tight transition-colors"
                >
                  <span>Live Preview / Release</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Tech Stack Pills */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-primary-dark mb-3">
              Technologies & Infrastructure
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-lg bg-surface-elevated border border-white/10 text-xs font-mono text-white/90"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Overview & Problem */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
              <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-accent-cyan" />
                Project Overview
              </h3>
              <p className="text-sm text-primary-muted leading-relaxed">
                {caseStudy.overview}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5">
              <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400" />
                The Problem Statement
              </h3>
              <p className="text-sm text-primary-muted leading-relaxed">
                {caseStudy.problem}
              </p>
            </div>
          </div>

          {/* Key Features Grid */}
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Core Engineering Features</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {caseStudy.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-surface-elevated/50 border border-white/10 hover:border-accent-cyan/30 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent-cyan shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-1">
                        {feat.title}
                      </h4>
                      <p className="text-xs text-primary-muted leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Approach & Architecture */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white">Architecture & Methodology</h3>
            <div className="p-6 rounded-2xl bg-surface-elevated/40 border border-white/10 space-y-4">
              <p className="text-sm text-primary-muted leading-relaxed">
                <strong className="text-white">Approach: </strong>
                {caseStudy.approach}
              </p>
              <p className="text-sm text-primary-muted leading-relaxed">
                <strong className="text-white">Development: </strong>
                {caseStudy.development}
              </p>
            </div>
          </div>

          {/* Engineering Challenges */}
          <div>
            <h3 className="text-xl font-bold text-white mb-4">Engineering Challenges & Solutions</h3>
            <ul className="space-y-3">
              {caseStudy.challenges.map((challenge, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-primary-muted bg-white/[0.02] border border-white/5 p-4 rounded-xl"
                >
                  <span className="font-mono text-accent-cyan text-xs mt-0.5">0{idx + 1}.</span>
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Outcome */}
          <div className="p-6 rounded-2xl bg-accent-cyan/5 border border-accent-cyan/20">
            <h3 className="text-lg font-bold text-white mb-2">Project Outcome</h3>
            <p className="text-sm text-primary-muted leading-relaxed">
              {caseStudy.outcome}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 sm:px-8 py-4 border-t border-white/10 bg-surface-elevated/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs tracking-wider uppercase transition-colors"
          >
            Close Deep Dive
          </button>
        </div>
      </div>
    </div>
  );
}

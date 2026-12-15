"use client";

import { useState } from "react";
import Hero from "@/components/hero/Hero";
import IntroPinned from "@/components/intro/IntroPinned";
import About from "@/components/about/About";
import Projects from "@/components/projects/Projects";
import AutoShareShowcase from "@/components/featured/AutoShareShowcase";
import Skills from "@/components/skills/Skills";
import Experience from "@/components/experience/Experience";
import Stats from "@/components/stats/Stats";
import Contact from "@/components/contact/Contact";
import CaseStudyModal from "@/components/projects/CaseStudyModal";
import { Project } from "@/data/projects";

export default function Home() {
  const [modalProject, setModalProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenCaseStudy = (project: Project) => {
    setModalProject(project);
    setIsModalOpen(true);
  };

  const handleCloseCaseStudy = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="relative w-full flex flex-col bg-background">
      {/* 1. Hero Section with 3D Canvas & Scrubbed Scroll */}
      <Hero />

      {/* 2. Pinned Cinematic Intro: "I DON'T JUST WRITE CODE. I BUILD EXPERIENCES." */}
      <IntroPinned />

      {/* 3. Editorial About Section with Engineering Pillars */}
      <About />

      {/* 4. Selected Work Showcase (Apple-style cards) */}
      <Projects />

      {/* 5. Flagship Deep Dive — AutoShare (Auto-Rickshaw Ride Sharing) */}
      <AutoShareShowcase onOpenCaseStudy={handleOpenCaseStudy} />

      {/* 6. Skills & Technology Stack */}
      <Skills />

      {/* 7. Experience & Education Timeline */}
      <Experience />

      {/* 8. Interactive Large-Number Statistics */}
      <Stats />

      {/* 9. Dramatic Final CTA & Contact Section */}
      <Contact />

      {/* Shared Case Study Modal Drawer */}
      <CaseStudyModal
        project={modalProject}
        isOpen={isModalOpen}
        onClose={handleCloseCaseStudy}
      />
    </div>
  );
}
